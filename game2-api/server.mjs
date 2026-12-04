import {createServer} from 'node:http';
import {createHmac, timingSafeEqual} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const readJson = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const allowedOrigins = new Set(['https://1bit.kr', 'https://www.1bit.kr']);
const wordPattern = /^[\p{L}\p{M}\p{N}]{1,30}$/u;

function sign(key, state) {
  return createHmac('sha256', key).update(state).digest();
}

function readAttempt(token, puzzle, key) {
  if (token == null) return [];
  if (typeof token !== 'string') return null;
  const [state, signature, extra] = token.split('.');
  if (!state || !signature || extra !== undefined) return null;
  const expected = sign(key, state);
  const actual = Buffer.from(signature, 'base64url');
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  const attempt = JSON.parse(Buffer.from(state, 'base64url').toString());
  return attempt.puzzle === puzzle && Date.now() < attempt.expires ? attempt.misses : null;
}

function temperature(a, b) {
  if (!Array.isArray(b) || a.length !== b.length || !b.every(Number.isFinite)) throw Error('Invalid model output');
  const dot = a.reduce((sum, value, i) => sum + value * b[i], 0);
  const norm = vector => Math.sqrt(vector.reduce((sum, value) => sum + value ** 2, 0));
  const cosine = dot / (norm(a) * norm(b));
  if (!Number.isFinite(cosine)) throw Error('Invalid cosine');
  // shortcut: fixed thresholds calibrated on the six launch puzzles, recalibrate when expanding the set.
  if (cosine >= 0.94) return '뜨거움';
  if (cosine >= 0.91) return '따뜻함';
  if (cosine >= 0.875) return '미지근함';
  return '차가움';
}

async function embedWord(word) {
  const auth = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', {
    headers: {'Metadata-Flavor': 'Google'}, signal: AbortSignal.timeout(2500),
  });
  if (!auth.ok) throw Error(`Service identity HTTP ${auth.status}`);
  const {access_token: token} = await auth.json();
  const url = `https://aiplatform.googleapis.com/v1/projects/${process.env.GCP_PROJECT}/locations/global/publishers/google/models/gemini-embedding-001:predict`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {Authorization: `Bearer ${token}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      instances: [{content: word, task_type: 'SEMANTIC_SIMILARITY'}],
      parameters: {outputDimensionality: 256},
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw Error(`Vertex AI HTTP ${response.status}`);
  return (await response.json()).predictions[0].embeddings.values;
}

export function createGameServer({
  key, embed = embedWord, answers = readJson('answers.json'), vectors = readJson('answer-vectors.json'),
}) {
  if (!key || key.length < 32) throw Error('Missing signing key');
  // shortcut: per-instance rate limit with one Cloud Run instance, use shared storage if scaling out.
  const modelCalls = [];
  return createServer(async (request, response) => {
    const reply = (status, data) => {
      response.writeHead(status, {'Content-Type': 'application/json', 'Cache-Control': 'no-store'});
      response.end(JSON.stringify(data));
    };
    const {origin} = request.headers;
    if (origin && !allowedOrigins.has(origin)) return reply(403, {error: 'origin'});
    if (origin) response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
    if (request.url !== '/guess') return reply(404, {error: 'route'});
    if (request.method === 'OPTIONS') {
      response.writeHead(204, {'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type'});
      return response.end();
    }
    if (request.method !== 'POST') return reply(405, {error: 'method'});
    if (request.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415, {error: 'format'});

    let payload;
    try {
      const chunks = [];
      let length = 0;
      for await (const chunk of request.iterator({destroyOnReturn: false})) {
        length += chunk.length;
        if (length > 1024) {
          request.resume();
          return reply(413, {error: 'size'});
        }
        chunks.push(chunk);
      }
      payload = JSON.parse(Buffer.concat(chunks));
    } catch {
      return reply(400, {error: 'format'});
    }

    const {puzzle, word: raw, attempt} = payload ?? {};
    const word = typeof raw === 'string' ? raw.normalize('NFC').replace(/\s+/g, '') : '';
    if (!Number.isInteger(puzzle) || !answers[puzzle] || !wordPattern.test(word)) return reply(400, {error: 'input'});
    const misses = readAttempt(attempt, puzzle, key);
    if (!misses || misses.length >= 3) return reply(409, {error: 'attempt'});
    if (misses.includes(word)) return reply(409, {error: 'duplicate'});
    const [answer] = answers[puzzle];
    if (answers[puzzle].includes(word)) return reply(200, {correct: true, answer});

    const now = Date.now();
    while (modelCalls.length && now - modelCalls[0] >= 60000) modelCalls.shift();
    if (modelCalls.length >= 30) return reply(429, {error: 'busy'});
    modelCalls.push(now);
    try {
      const heat = temperature(vectors[puzzle], await embed(word));
      misses.push(word);
      if (misses.length === 3) return reply(200, {correct: false, heat, answer});
      const state = Buffer.from(JSON.stringify({puzzle, misses, expires: now + 3600000})).toString('base64url');
      return reply(200, {correct: false, heat, attempt: `${state}.${sign(key, state).toString('base64url')}`});
    } catch (error) {
      console.error(error.message);
      return reply(503, {error: 'model'});
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createGameServer({key: process.env.ATTEMPT_KEY}).listen(Number(process.env.PORT ?? 8080), '0.0.0.0');
}

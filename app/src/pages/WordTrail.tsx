import {useRef, useState, type FormEvent, type KeyboardEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Center} from '@astryxdesign/core/Center';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';

const apiUrl = 'https://game2-api-7655680213.asia-northeast3.run.app';

function post(path: string, data: object) {
  return fetch(apiUrl + path, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(28000),
  });
}

function preventComposingSubmit(event: KeyboardEvent<HTMLFormElement>) {
  if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault();
}

type CustomRound = {round: string; hints: string[]};

function RoundForm({onStart, onCancel}: {onStart: (round: CustomRound) => void; onCancel: () => void}) {
  const [answer, setAnswer] = useState('');
  const [hints, setHints] = useState(['', '', '']);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !answer.trim() || hints.some(hint => !hint.trim())) return;
    submitting.current = true;
    setPending(true);
    try {
      const response = await post('/round', {answer, hints});
      if (response.status === 400) {
        setMessage('정답과 서로 다른 한글 명사 힌트 3개를 입력해. 힌트에 정답을 쓸 수 없어.');
      } else if (response.status === 422) {
        const {invalid} = await response.json();
        setMessage(`${invalid.join(', ')}번 힌트를 명사로 바꿔 줘.`);
      } else if (response.status === 429) {
        setMessage('요청이 몰렸어. 잠시 후 다시 시도해 줘.');
      } else {
        if (!response.ok) throw Error('출제 요청 실패');
        onStart(await response.json());
      }
    } catch {
      setMessage('힌트 검사에 실패했어. 잠시 후 다시 시도해 줘.');
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={create} onKeyDown={preventComposingSubmit}>
      <VStack gap={4}>
        <Heading level={2}>문제 출제</Heading>
        <Text color="secondary">정답을 정하고, 힌트를 공개할 순서대로 입력해. 문제를 만든 뒤 다른 사람에게 기기를 넘겨 줘.</Text>
        <TextInput label="숨길 정답" value={answer} onChange={value => setAnswer(value.slice(0, 30))} autoComplete="off" />
        {hints.map((hint, index) => (
          <TextInput key={index} label={`힌트 ${index + 1} (명사)`} value={hint} onChange={value => {
            setHints(previous => previous.map((item, slot) => slot === index ? value.slice(0, 20) : item));
          }} autoComplete="off" />
        ))}
        <Text role="status">{pending ? '힌트 확인 중…' : message}</Text>
        <HStack gap={3} wrap="wrap">
          <Button label="문제 만들기" type="submit" variant="primary" isDisabled={pending || !answer.trim() || hints.some(hint => !hint.trim())} isLoading={pending} />
          <Button label="취소" variant="secondary" isDisabled={pending} onClick={onCancel} />
        </HStack>
      </VStack>
    </form>
  );
}

const puzzles = [
  {clues: ['펼치면 머리 위에 작은 지붕이 생긴다.', '현관에 세워 두면 바닥에 물이 고인다.', '비가 그치면 버스에 두고 내리기 쉽다.']},
  {clues: ['떠난 자리를 대신 지킨다.', '다시 돌아오면 어디서 멈췄는지 알려 준다.', '책 두 쪽 사이에 끼워 둔다.']},
  {clues: ['혼자 불렀는데 대답이 돌아온다.', '내가 멈춘 뒤에도 잠깐 들린다.', '산골짜기에서 내 목소리가 되돌아오는 소리다.']},
  {clues: ['내가 돌아서도 같은 쪽을 가리킨다.', '길 표지판이 없는 곳에서 요긴하다.', '바늘 한쪽이 북쪽을 가리킨다.']},
  {clues: ['일을 많이 할수록 몸집이 작아진다.', '책상 위에 부스러기를 남긴다.', '연필로 쓴 글씨를 문질러 없앤다.']},
  {clues: ['검은 바탕에 하얀 자국을 남긴다.', '세게 쥐면 손 안에서 부러지기도 한다.', '칠판에 쓰고 나면 손에 가루가 묻는다.']},
];

export default function WordTrail() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [misses, setMisses] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);
  const [creating, setCreating] = useState(false);
  const [custom, setCustom] = useState<CustomRound | null>(null);
  const clues = custom?.hints ?? puzzles[index]?.clues;
  const ended = solved || misses.length === clues?.length;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const word = guess.normalize('NFC').replace(/\s+/g, '');
    if (!clues || ended || !word || submitting.current) return;
    if (!/^[\p{L}\p{M}\p{N}]{1,30}$/u.test(word)) {
      setMessage('글자와 숫자로 된 단어를 넣어 봐.');
      return;
    }
    if (misses.includes(word)) {
      setMessage('이미 입력한 단어야. 다른 단어를 넣어 봐.');
      return;
    }

    submitting.current = true;
    setPending(true);
    try {
      const response = await post('/guess', {puzzle: index, word, attempt, round: custom?.round});
      if (response.status === 410) {
        setMessage('출제한 문제가 만료됐어. 새 문제를 만들어 줘.');
        return;
      }
      if (response.status === 429) {
        setMessage('요청이 몰렸어. 잠시 후 다시 시도해 줘.');
        return;
      }
      if (response.status === 409) {
        setAttempt(null);
        setMisses([]);
        setMessage('이번 문제의 시도 기록이 만료됐어. 다시 입력해 줘.');
        return;
      }
      if (!response.ok) throw Error('판정 요청 실패');
      const result = await response.json();
      if (result.correct === true) {
        setSolved(true);
        if (!custom) setTotal(count => count + 1);
        setMessage(`정답! ${result.answer}`);
      } else {
        setMisses([...misses, word]);
        setAttempt(result.attempt ?? null);
        const detail = result.answer ? `정답은 ‘${result.answer}’` : '다음 단서를 열었어.';
        setMessage(`${word} · ${result.heat}. ${detail}`);
      }
      setGuess('');
    } catch {
      setMessage('판정이 잠시 지연되고 있어. 같은 단어로 다시 시도해 줘.');
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  function advance(next: number) {
    setIndex(next);
    setGuess('');
    setMisses([]);
    setAttempt(null);
    setSolved(false);
    setMessage('');
    if (next === 0) setTotal(0);
  }

  return (
    <Center axis="horizontal">
      <VStack hAlign="center" width="100%">
        <Section maxWidth={560} width="100%" padding={6} paddingBlock={10} variant="section">
          <VStack gap={6}>
            <VStack gap={2}>
              <Heading level={1} type="display-2">단어의 실마리</Heading>
              <Text color="secondary">단서가 가리키는 단어를 맞혀 봐. 오답에는 온도가 표시되고 단서가 하나 더 열려.</Text>
            </VStack>
            {creating ? (
              <RoundForm onStart={round => {
                advance(0);
                setCustom(round);
                setCreating(false);
              }} onCancel={() => setCreating(false)} />
            ) : clues ? (
              <>
                <VStack gap={3}>
                  <Text type="supporting" weight="bold" color="accent">{custom ? '직접 낸 문제' : `${index + 1} / ${puzzles.length} 문제`}</Text>
                  <Divider />
                  {clues.map((clue, clueIndex) => (
                    <VStack key={clue} gap={3}>
                      <HStack gap={3} vAlign="start">
                        <Text type="supporting" color="secondary">{clueIndex + 1}.</Text>
                        <Text color={clueIndex <= misses.length || ended ? 'primary' : 'secondary'}>
                          {clueIndex <= misses.length || ended ? clue : '아직 잠긴 단서'}
                        </Text>
                      </HStack>
                      <Divider />
                    </VStack>
                  ))}
                </VStack>
                <Text role="status" weight={ended ? 'bold' : undefined}>{pending ? '온도 판정 중…' : message}</Text>
                {ended ? (
                  !custom && <Button label={index + 1 === puzzles.length ? '결과 보기' : '다음 문제'} variant="primary" onClick={() => advance(index + 1)} />

                ) : (
                  <form onSubmit={submit} onKeyDown={preventComposingSubmit}>
                    <VStack gap={3}>
                      <TextInput label="정답" value={guess} onChange={value => setGuess(value.slice(0, 30))} autoComplete="off" enterKeyHint="go" size="lg" />
                      <Button label="확인" type="submit" size="lg" variant="primary" isDisabled={pending || !guess.trim()} isLoading={pending} />
                    </VStack>
                  </form>
                )}
              </>
            ) : (
              <VStack gap={4}>
                <Heading level={2}>{puzzles.length}문제 중 {total}문제 정답</Heading>
                <Button label="다시 풀기" variant="primary" onClick={() => advance(0)} />
              </VStack>
            )}
            {!creating && (
              <HStack gap={3} wrap="wrap">
                <Button label="직접 출제하기" variant="secondary" isDisabled={pending} onClick={() => setCreating(true)} />
                {custom && <Button label="기본 문제 풀기" variant="secondary" isDisabled={pending} onClick={() => {
                  setCustom(null);
                  advance(0);
                }} />}
              </HStack>
            )}
          </VStack>
        </Section>
      </VStack>
    </Center>
  );
}

import {useState, type FormEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Center} from '@astryxdesign/core/Center';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';

const puzzles = [
  {answers: ['우산'], clues: ['펼치면 머리 위에 작은 지붕이 생긴다.', '현관에 세워 두면 바닥에 물이 고인다.', '비가 그치면 버스에 두고 내리기 쉽다.']},
  {answers: ['책갈피'], clues: ['떠난 자리를 대신 지킨다.', '다시 돌아오면 어디서 멈췄는지 알려 준다.', '책 두 쪽 사이에 끼워 둔다.']},
  {answers: ['메아리', '반향'], clues: ['혼자 불렀는데 대답이 돌아온다.', '내가 멈춘 뒤에도 잠깐 들린다.', '산골짜기에서 내 목소리가 되돌아오는 소리다.']},
  {answers: ['나침반'], clues: ['내가 돌아서도 같은 쪽을 가리킨다.', '길 표지판이 없는 곳에서 요긴하다.', '바늘 한쪽이 북쪽을 가리킨다.']},
  {answers: ['지우개'], clues: ['일을 많이 할수록 몸집이 작아진다.', '책상 위에 부스러기를 남긴다.', '연필로 쓴 글씨를 문질러 없앤다.']},
  {answers: ['분필', '백묵'], clues: ['검은 바탕에 하얀 자국을 남긴다.', '세게 쥐면 손 안에서 부러지기도 한다.', '칠판에 쓰고 나면 손에 가루가 묻는다.']},
];

export default function WordTrail() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [misses, setMisses] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState('');
  const puzzle = puzzles[index];
  const ended = solved || misses.length === puzzle?.clues.length;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const word = guess.normalize('NFC').replace(/\s+/g, '');
    if (!puzzle || ended || !word) return;
    if (misses.includes(word)) {
      setMessage('이미 입력한 단어야. 다른 단어를 넣어 봐.');
    } else if (puzzle.answers.includes(word)) {
      setSolved(true);
      setTotal(total + 1);
      setMessage(`정답! ${puzzle.answers[0]}`);
    } else {
      const lastAttempt = misses.length + 1 === puzzle.clues.length;
      setMisses([...misses, word]);
      setMessage(lastAttempt ? `정답은 ‘${puzzle.answers[0]}’` : '다음 단서를 열었어.');
    }
    setGuess('');
  }

  function advance(next: number) {
    setIndex(next);
    setGuess('');
    setMisses([]);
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
              <Text color="secondary">단서가 가리키는 단어를 맞혀 봐. 틀릴 때마다 단서가 하나 더 열려.</Text>
            </VStack>
            {puzzle ? (
              <>
                <VStack gap={3}>
                  <Text type="supporting" weight="bold" color="accent">{index + 1} / {puzzles.length} 문제</Text>
                  <Divider />
                  {puzzle.clues.map((clue, clueIndex) => (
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
                <Text role="status" weight={ended ? 'bold' : undefined}>{message}</Text>
                {ended ? (
                  <Button label={index + 1 === puzzles.length ? '결과 보기' : '다음 문제'} variant="primary" onClick={() => advance(index + 1)} />
                ) : (
                  <form onSubmit={submit} onKeyDown={event => {
                    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault();
                  }}>
                    <VStack gap={3}>
                      <TextInput label="정답" value={guess} onChange={value => setGuess(value.slice(0, 30))} autoComplete="off" enterKeyHint="go" size="lg" />
                      <Button label="확인" type="submit" size="lg" variant="primary" isDisabled={!guess.trim()} />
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
          </VStack>
        </Section>
      </VStack>
    </Center>
  );
}

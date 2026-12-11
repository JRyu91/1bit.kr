import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {useClipboard, useMediaQuery} from '@astryxdesign/core/hooks';
import {VStack, HStack, Layout, LayoutContent, StackItem} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Card} from '@astryxdesign/core/Card';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {InfoTip} from '@astryxdesign/core/InfoTip';
import {projects} from '../data/projects';
import {career, courseLabel, credentials, EMAIL, intro as introText, results, roles, shortName, skillLine, skills} from '../data/profile';
import {img, page} from '../paths';
import {actionText, keepDots} from '../text';
import {SiteFooter} from '../SiteFooter';

// 캐릭터 이미지는 투명 여백을 잘라 둔 102×221. 높이만 정하면 폭은 비율로 따라온다.
const character: CSSProperties = {display: 'block', width: 'auto', imageRendering: 'pixelated'};

const thumbnail: CSSProperties = {
  display: 'block',
  width: '100%',
  aspectRatio: '4 / 3',
  objectFit: 'contain',
  backgroundColor: 'white',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-sm, 6px)',
};

// 썸네일은 160px로만 보여서 원본 도면(1,400px대, 50~70KB) 대신 320px 사본(5~8KB)을 쓴다.
const thumbs: Record<string, string> = {final: img('final-architecture-320.webp'), personal: img('personal-architecture-320.webp')};

const byId = (id: string) => projects.find(project => project.id === id)!;
const final = byId('final');
const personal = byId('personal');

// 대표 프로젝트 두 개는 같은 틀로 쓴다: 구분·성과·인원 → 제목 → 구조 한 줄(~하는 구조입니다) → 내 담당 → 결과 수치 3개.
// 팀 수치와 내 담당(role)을 같이 둬서 소유가 섞이지 않게 하고, 수치마다 근거(발표자료 쪽)를 InfoTip으로 단다.
const featured = [
  {
    project: final,
    context: '최종 프로젝트 1위 · 6인 팀',
    work: 'AWS 도쿄 EKS와 KT Cloud DB를 IPsec VPN으로 잇고, 도쿄 장애 시 서울로 전환하는 구조입니다.',
    caption: '팀 검증 결과',
    stats: [
      {value: '2분 17초', label: '리전 전환', note: `${final.results![0]} · 발표자료 11쪽`},
      {value: '3.3초', label: '데이터 손실', note: `${final.results![1]} · 발표자료 11쪽`},
      {value: '99.97%', label: '7일 가용성', note: `${final.results![3]} · 발표자료 19쪽`},
    ],
  },
  {
    project: personal,
    context: '개인 프로젝트 우수 사례 · 1인',
    work: '홈 채널은 On-Demand, 확장 채널은 Spot 노드에 두고, 접속 인원에 따라 채널 수를 자동 조절하는 구조입니다.',
    caption: '구현 결과',
    stats: [
      {value: '1~4개', label: '확장 채널 자동 조절', note: 'KEDA가 15초마다 전체 접속 인원을 보고 확장 채널 수를 1~4개 사이에서 조절 · 발표자료 9쪽'},
      {value: 'push 1회', label: '빌드~GKE 배포', note: '게임 코드·k8s 매니페스트·워크플로가 바뀌면 GitHub Actions가 빌드부터 GKE 배포까지 자동 수행 · 발표자료 5쪽'},
      {value: '운영 중', label: '1bit.kr/game', note: '교육과정 개인 프로젝트 우수 사례 선정·발표, 지금도 서비스 중'},
    ],
  },
];
const others = ['hackathon', 'endive', 'bluebell'].map(byId);
// 과정 프로젝트를 진행 순서(1차 → 최종)로. 짧은 이름은 기술 근거 표기(1·2차, 개인, 최종)와 맞춘다.
const course = [...projects].reverse();

export default function Home() {
  const narrow = useMediaQuery('(max-width: 600px)');
  const {copy, isCopied} = useClipboard({announce: '이메일 주소를 복사했습니다.'});
  // 캐릭터 높이를 이름~소개문 묶음 높이에 맞춘다(좁은 화면에서는 이름·직함 높이).
  const textRef = useRef<HTMLElement>(null);
  const [textHeight, setTextHeight] = useState(0);
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setTextHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const intro = (
    <VStack maxWidth="56ch" gap={2}>
      {introText.map(line => (
        <Text key={line} as="p" type="large" weight="normal" textWrap="pretty">
          {line}
        </Text>
      ))}
    </VStack>
  );

  return (
    <Layout
      height="auto"
      contentWidth={1100}
      footer={<SiteFooter />}
      content={
        <LayoutContent padding={6} isScrollable={false}>
          <VStack gap={narrow ? 8 : 10}>
            <VStack gap={4} maxWidth={760} paddingBlock={narrow ? 3 : 8}>
              <HStack gap={narrow ? 4 : 8} vAlign="start">
                <StackItem size="fill">
                  <VStack ref={textRef} gap={4}>
                    <VStack gap={2}>
                      <Heading level={1} type="display-2">유준형</Heading>
                      {/* 좁은 화면에서는 '|'가 줄 끝에 매달리지 않게 직함을 두 줄로 쌓는다. */}
                      {narrow ? (
                        <VStack gap={0}>
                          {roles.map(role => (
                            <Text key={role} weight="bold" color="accent">{role}</Text>
                          ))}
                        </VStack>
                      ) : (
                        <Text weight="bold" color="accent">{roles.join(' | ')}</Text>
                      )}
                    </VStack>
                    {!narrow && intro}
                  </VStack>
                </StackItem>
                {textHeight > 0 && (
                  <picture>
                    <source srcSet="/assets/bow-tight.gif" type="image/gif" media="(prefers-reduced-motion: no-preference)" />
                    <img style={{...character, height: textHeight}} src="/assets/bow-tight.png" width={102} height={221} alt="인사하는 유준형 픽셀 캐릭터" />
                  </picture>
                )}
              </HStack>
              {narrow && intro}
              <HStack gap={4} vAlign="center" wrap="wrap">
                <Button label="Profile" variant="secondary" href={page('profile')} />
                <Link href={page('contact')} style={actionText}>Contact</Link>
              </HStack>
            </VStack>

            {/* 경력 요약: 통신 장비 검증 9년과 클라우드 과정을 나란히 둬서 전환 흐름이 한눈에 보이게 */}
            <VStack gap={4}>
              <Heading level={2}>경력</Heading>
              <Grid columns={{minWidth: 300, max: 2}} gap={4}>
                <Card>
                  <VStack gap={3}>
                    <VStack gap={1}>
                      <Text type="supporting" color="secondary">{`${career.period} · ${career.length}`}</Text>
                      <Heading level={3}>통신 장비 검증·기술지원</Heading>
                      <Text>{`${career.company} ${career.title}`}</Text>
                    </VStack>
                    <VStack gap={1}>
                      <Text type="supporting" color="secondary">BMT 기술 검증 담당</Text>
                      <MetadataList label={{position: 'start', width: 56}}>
                        {results.map(([year, text]) => (
                          <MetadataListItem key={year} label={year}>
                            <Text>{text}</Text>
                          </MetadataListItem>
                        ))}
                      </MetadataList>
                    </VStack>
                  </VStack>
                </Card>
                <Card>
                  <VStack gap={3}>
                    <VStack gap={1}>
                      <Text type="supporting" color="secondary">2026.05~2026.12</Text>
                      <Heading level={3}>클라우드 인프라</Heading>
                      <Text>KT Cloud Infra 과정 (국비 직업훈련) 수료</Text>
                    </VStack>
                    <VStack gap={1}>
                      <Text type="supporting" color="secondary">과정 프로젝트 5개 · 진행 순</Text>
                      <MetadataList label={{position: 'start', width: 56}}>
                        {course.map(project => (
                          <MetadataListItem key={project.id} label={shortName[project.id]}>
                            <Link href={`${page('portfolio')}#${project.id}`}>{project.title}</Link>
                          </MetadataListItem>
                        ))}
                      </MetadataList>
                    </VStack>
                  </VStack>
                </Card>
              </Grid>
              <MetadataList label={{position: narrow ? 'top' : 'start', width: narrow ? undefined : 168}}>
                {credentials.map(([label, value]) => (
                  <MetadataListItem key={label} label={label}>
                    <Text>{value}</Text>
                  </MetadataListItem>
                ))}
              </MetadataList>
            </VStack>

            <VStack gap={3}>
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                <Heading level={2}>대표 프로젝트</Heading>
                <Link href={page('portfolio')} style={actionText}>Projects</Link>
              </HStack>
              {featured.map(({project, context, work, caption, stats}) => (
                <VStack key={project.id} gap={3}>
                  <Divider />
                  <HStack gap={narrow ? 3 : 6} vAlign="start">
                    <StackItem size="fill">
                      <VStack gap={1}>
                        <Text type="supporting" color="accent">{keepDots(context)}</Text>
                        <Heading level={3}>
                          <Link href={`${page('portfolio')}#${project.id}`} type="inherit">{project.title}</Link>
                        </Heading>
                        <Text as="p" textWrap="pretty">{keepDots(work)}</Text>
                        <Text type="supporting">
                          <Text type="supporting" weight="bold">내 담당</Text> {keepDots(project.role)}
                        </Text>
                      </VStack>
                      <VStack gap={1} paddingBlock={2}>
                        <Text type="supporting" weight="bold">{caption}</Text>
                        <HStack gap={narrow ? 3 : 8} wrap="wrap">
                          {stats.map(stat => (
                            <VStack key={stat.label} gap={0}>
                              <HStack gap={1} vAlign="center">
                                <Text type="supporting" color="secondary">{keepDots(stat.label)}</Text>
                                <InfoTip size="xsm" label={`${stat.label} 근거`} content={keepDots(stat.note)} />
                              </HStack>
                              <Text type="large" weight="semibold" hasTabularNumbers>{stat.value}</Text>
                            </VStack>
                          ))}
                        </HStack>
                      </VStack>
                    </StackItem>
                    <VStack width={narrow ? 88 : 160} style={{flexShrink: 0}}>
                      <img style={thumbnail} src={thumbs[project.id] ?? project.image} alt="" loading="lazy" />
                    </VStack>
                  </HStack>
                </VStack>
              ))}
              <Divider />
              <List hasDividers edge="flush" density="compact">
                {others.map(project => (
                  <ListItem
                    key={project.id}
                    href={`${page('portfolio')}#${project.id}`}
                    label={<Text weight="bold">{project.title}</Text>}
                    description={<Text type="supporting">{keepDots(`${courseLabel(project.id)}${project.badge ? ` ${project.badge}` : ''} · ${project.period} · ${project.team} · ${project.role}`)}</Text>}
                  />
                ))}
              </List>
            </VStack>

            <VStack gap={4}>
              <Heading level={2}>기술</Heading>
              <MetadataList label={{position: narrow ? 'top' : 'start', width: narrow ? undefined : 168}}>
                {skills.map(({area, items}) => (
                  <MetadataListItem key={area} label={keepDots(area)}>
                    <Text>{skillLine(items)}</Text>
                  </MetadataListItem>
                ))}
              </MetadataList>
            </VStack>

            <VStack gap={3} paddingBlock={4}>
              <Heading level={2}>연락</Heading>
              <Text as="p" color="secondary">채용 관련 연락은 이메일로 받습니다.</Text>
              <HStack gap={3} vAlign="center" wrap="wrap">
                <Text weight="bold" wordBreak="break-all">{EMAIL}</Text>
                <Button label={isCopied ? '복사했습니다' : '이메일 복사'} size="sm" clickAction={async () => void (await copy(EMAIL))} />
                <Link href={page('contact')} style={actionText}>Contact</Link>
              </HStack>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}

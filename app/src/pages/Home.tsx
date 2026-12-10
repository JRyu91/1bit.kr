import type {CSSProperties} from 'react';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {VStack, HStack, Layout, LayoutContent, StackItem} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {projects} from '../data/projects';
import {actionText, keepDots} from '../text';

const character: CSSProperties = {
  display: 'block',
  width: '100%',
  height: 'auto',
  imageRendering: 'pixelated',
};

const thumbnail: CSSProperties = {
  display: 'block',
  width: '100%',
  aspectRatio: '4 / 3',
  objectFit: 'contain',
  backgroundColor: 'white',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-sm, 6px)',
};

const featured = [
  {
    project: projects.find(project => project.id === 'final')!,
    title: 'Team Eclipse 멀티클라우드 인프라',
    context: '팀 프로젝트 1위',
    work: '팀장을 맡아 AWS와 KT Cloud를 연결하고, Terraform으로 운영·복구 환경을 구성했습니다. 도쿄 장애 시 서울 전환까지 2분 17초를 관측했습니다.',
  },
  {
    project: projects.find(project => project.id === 'personal')!,
    title: '시간 낭비의 숲',
    context: '개인 프로젝트 우수 사례',
    work: '직접 만든 웹게임을 GKE에 배포하고, 게임 채널을 상시 운영용과 확장용으로 나눴습니다.',
  },
];

export default function Home() {
  const narrow = useMediaQuery('(max-width: 600px)');
  return (
    <Layout height="auto" contentWidth={864} content={
      <LayoutContent padding={6} isScrollable={false}>
        <VStack gap={narrow ? 8 : 10}>
          <VStack gap={4} maxWidth={680} paddingBlock={narrow ? 3 : 8}>
            <HStack gap={4} vAlign="center">
              <StackItem size="fill">
                <VStack gap={2}>
                  <Heading level={1} type="display-1">유준형</Heading>
                  <Text weight="bold" color="accent">클라우드 인프라</Text>
                </VStack>
              </StackItem>
              <VStack width={narrow ? 86 : 128}>
                <picture>
                  <source srcSet="/assets/bow.gif" type="image/gif" media="(prefers-reduced-motion: no-preference)" />
                  <img style={character} src="/assets/bow.png" width={256} height={256} alt="인사하는 유준형 픽셀 캐릭터" />
                </picture>
              </VStack>
            </HStack>
            <VStack maxWidth="56ch" gap={2}>
              <Text as="p" type="large" weight="normal" textWrap="pretty">
                광통신 장비 검증과 현장 장애 대응을 9년간 맡았습니다.
              </Text>
              <Text as="p" type="large" weight="normal" textWrap="pretty">
                {keepDots('KT Cloud Infra 과정에서 AWS·GCP·KT Cloud 인프라를 설계하고 구축했습니다. 최종 프로젝트와 해커톤에서 팀장을 맡아 두 번 모두 1위를 했습니다.')}
              </Text>
            </VStack>
            <HStack gap={4} vAlign="center" wrap="wrap">
              <Button label="경력 보기" variant="secondary" href="/profile/" />
              <Link href="/contact/" style={actionText}>연락처</Link>
            </HStack>
          </VStack>
          <VStack gap={3}>
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <Heading level={2}>대표 프로젝트</Heading>
              <Link href="/portfolio/" style={actionText}>전체 프로젝트</Link>
            </HStack>
            {featured.map(({project, title, context, work}) => (
              <VStack key={project.id} gap={3}>
                <Divider />
                <HStack gap={narrow ? 3 : 6} vAlign="start">
                  <StackItem size="fill">
                    <VStack gap={1}>
                      <Text type="supporting" color="accent">{context}</Text>
                      <Heading level={3}>
                        <Link href={`/portfolio/#${project.id}`} type="inherit">{title}</Link>
                      </Heading>
                      <Text as="p" type="supporting" textWrap="pretty">{work}</Text>
                    </VStack>
                  </StackItem>
                  <VStack width={narrow ? 88 : 160} style={{flexShrink: 0}}>
                    <img style={thumbnail} src={project.image} alt={project.alt} loading="lazy" />
                  </VStack>
                </HStack>
              </VStack>
            ))}
            <Divider />
          </VStack>
        </VStack>
      </LayoutContent>
    } />
  );
}

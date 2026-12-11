import {useEffect, useState, type CSSProperties} from 'react';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Lightbox} from '@astryxdesign/core/Lightbox';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {ArrowDownIcon} from '@heroicons/react/24/outline';
import {projects, type Project} from '../data/projects';
import {courseLabel} from '../data/profile';
import {actionText, keepDots} from '../text';
import {SiteFooter} from '../SiteFooter';
import {img} from '../paths';

// 도면은 흰 바탕 그림이라 다크 모드에서도 흰 판 위에 올린다.
const cover: CSSProperties = {width: '100%', height: '100%', objectFit: 'contain', backgroundColor: 'var(--color-on-dark)'};
const frame: CSSProperties = {width: '100%', height: '72dvh', border: 0, display: 'block'};
// 해시로 들어올 때 sticky 상단 바에 제목이 가리지 않게 한다.
// --_app-shell-header-height 는 AppShell 이 상단 바를 재서 넣는 내부 변수라 Astryx 올릴 때 이름이 그대로인지 확인할 것.
const stickyFigure: CSSProperties = {position: 'sticky', top: 'calc(var(--_app-shell-header-height, 0px) + var(--spacing-4))', alignSelf: 'start'};
// 시연 영상은 30~50MB라 모바일 데이터 안내용으로 용량을 같이 적는다(projects.ts는 그대로 둔다). PDF 표기와 같은 십진 MB.
const videoSize: Record<string, string> = {
  '/projects/eclipse/terraform.mp4': '44MB',
  '/projects/eclipse/network-dr.mp4': '44MB',
  '/projects/eclipse/gitops.mp4': '46MB',
  '/projects/eclipse/service-ai.mp4': '39MB',
  '/projects/eclipse/backend-api.mp4': '33MB',
  '/projects/eclipse/observability.mp4': '49MB',
};
const anchor: CSSProperties = {scrollMarginTop: 'calc(var(--_app-shell-header-height, 0px) + var(--spacing-4))'};


// 팀 검증 결과마다 근거가 실린 발표자료 쪽(results 순서). 수치를 본 사람이 원문을 바로 열어 볼 수 있게 한다.
const resultSlides: Record<string, number[]> = {final: [11, 11, 11, 19, 19]};

function Note({title, children}: {title: string; children: string}) {
  return (
    <VStack gap={1}>
      <Heading level={3}>{title}</Heading>
      <Text as="p" type="supporting" textWrap="pretty">
        {children}
      </Text>
    </VStack>
  );
}

function Details({project}: {project: Project}) {
  return (
    <VStack gap={4}>
      <MetadataList>
        <MetadataListItem label="기간">
          <Text>{project.period}</Text>
        </MetadataListItem>
        <MetadataListItem label="인원">
          <Text>{project.team}</Text>
        </MetadataListItem>
        <MetadataListItem label="기여도">
          <Text>{project.contribution}</Text>
        </MetadataListItem>
      </MetadataList>
      <Text as="p" textWrap="pretty">
        {project.summary}
      </Text>
      {project.why && <Note title="시작한 이유">{project.why}</Note>}
      <VStack gap={1}>
        <Heading level={3}>담당 업무</Heading>
        <List listStyle="disc" density="compact">
          {project.duties.map(duty => (
            <ListItem key={duty} label={<Text>{duty}</Text>} />
          ))}
        </List>
      </VStack>
      {project.results && (
        <VStack gap={1}>
          <Heading level={3}>팀 검증 결과</Heading>
          <List listStyle="disc" density="compact">
            {project.results.map((result, index) => {
              const slide = resultSlides[project.id]?.[index];
              return (
                <ListItem
                  key={result}
                  label={
                    <Text>
                      {result}
                      {slide && project.pdf && (
                        <>
                          {' '}
                          <Link href={`${project.pdf}#page=${slide}`} target="_blank" rel="noopener">{`발표자료 ${slide}쪽`}</Link>
                        </>
                      )}
                    </Text>
                  }
                />
              );
            })}
          </List>
        </VStack>
      )}
      {/* 팀 검증 수치가 없는 프로젝트도 같은 자리에 결과를 둔다(원문 achievements 그대로). 프로젝트마다 개요 → 담당 → 결과 순서가 같게. */}
      {!project.results && project.achievements && (
        <VStack gap={1}>
          <Heading level={3}>결과</Heading>
          <List listStyle="disc" density="compact">
            {project.achievements.map(text => (
              <ListItem key={text} label={<Text>{text}</Text>} />
            ))}
          </List>
        </VStack>
      )}
      {project.troubleshooting && (
        <VStack gap={1}>
          <Heading level={3}>트러블슈팅</Heading>
          {project.troubleshooting.map(item => (
            // 운영 중 장애 대응이 가장 강한 근거라 펼쳐 둔다.
            <Collapsible key={item.title} defaultIsOpen trigger={<Text weight="bold">{item.title}</Text>}>
              <Text as="p" type="supporting" textWrap="pretty">
                {item.text}
              </Text>
            </Collapsible>
          ))}
        </VStack>
      )}
      {project.lessons && (
        <Collapsible defaultIsOpen={false} trigger={<Text weight="bold">작업 회고</Text>}>
          <Text as="p" type="supporting" textWrap="pretty">
            {project.lessons}
          </Text>
        </Collapsible>
      )}
      <VStack gap={1}>
        <Heading level={3}>{project.techNote ? '팀 기술 스택' : '기술 스택'}</Heading>
        <Text as="p" type="supporting" textWrap="pretty">{project.tech.join(', ')}</Text>
      </VStack>
      {project.demos && (
        <VStack gap={2}>
          <Heading level={3}>시연 영상</Heading>
          <HStack gap={3} wrap="wrap">
            {project.demos.map(demo => (
              <Link key={demo.href} href={demo.href} target="_blank" rel="noopener">{videoSize[demo.href] ? `${demo.label} (${videoSize[demo.href]})` : demo.label}</Link>
            ))}
          </HStack>
        </VStack>
      )}
    </VStack>
  );
}

function ProjectArticle({project, onZoom, onSlides}: {project: Project; onZoom: () => void; onSlides: () => void}) {
  // 도면|본문 2열일 때만 도면을 고정한다. 한 열로 쌓이면 고정된 도면이 글을 덮는다(격자 최소 폭 320×2 + 간격).
  const isTwoColumn = useMediaQuery('(min-width: 720px)');
  // 안드로이드 Chrome은 iframe 안 PDF를 못 띄우고 iOS는 첫 장만 보여서, 터치·좁은 화면에서는 새 탭으로 연다.
  const opensInTab = useMediaQuery('(pointer: coarse), (max-width: 768px)');
  const details = <Details project={project} />;
  const label = courseLabel(project.id);
  const achievements = project.achievements ?? [];
  // 성과 문구에 호칭이 이미 들어 있으면(최종 프로젝트 1위 등) 다시 붙이지 않는다.
  const eyebrow = achievements.some(text => text.includes(label)) ? achievements : [label, ...achievements];
  return (
    <VStack id={project.id} as="article" gap={4} style={anchor}>
      <VStack gap={1}>
        <Text type="supporting" color="accent">
          {eyebrow.join(' · ')}
        </Text>
        <Heading level={2}>{project.title}</Heading>
        <Text as="p" color="secondary">
          <Text weight="bold" color="secondary">내 담당</Text> {project.role}
        </Text>
      </VStack>
      <VStack gap={2}>
        <HStack gap={3} wrap="wrap" vAlign="center">
          {project.pdf &&
            (opensInTab ? (
              <Button label={`${project.title} 발표자료 보기`} variant="primary" href={project.pdf} target="_blank">발표자료 보기</Button>
            ) : (
              <Button label={`${project.title} 발표자료 보기`} variant="primary" onClick={onSlides}>발표자료 보기</Button>
            ))}
          <Button label={`${project.title} 아키텍처 확대`} variant="secondary" onClick={onZoom}>아키텍처 확대</Button>
        </HStack>
        <HStack gap={3} wrap="wrap" vAlign="center">
          {project.pdf && <Link href={project.pdf} download style={actionText}>PDF 받기 ({project.size})</Link>}
          {project.pptx && <Link href={project.pptx} download style={actionText}>PPTX 받기</Link>}
          {project.service && <Link href={project.service.href} style={actionText}>{`${project.service.label} (가입 후 플레이)`}</Link>}
        </HStack>
      </VStack>
      <Grid columns={{minWidth: 320, max: 2}} gap={6}>
        {/* 격자 칸 높이만큼 늘어나지 않게 감싸고, 긴 본문을 읽는 동안 도면이 따라오게 sticky로 둔다. */}
        <VStack style={isTwoColumn ? stickyFigure : undefined}>
          <ClickableCard label={`${project.title} 아키텍처 확대`} padding={0} onClick={onZoom}>
            <AspectRatio ratio={3 / 2}>
              {/* 첫 프로젝트 도면은 데스크톱 첫 화면의 가장 큰 요소(LCP)라 바로 받는다. */}
              <img style={cover} src={project.image} srcSet={`${img(`${project.id}-architecture-720.webp`)} 720w, ${project.image} 1440w`} sizes="(min-width: 720px) 520px, 100vw" alt={project.alt} {...(project.id === projects[0].id ? {fetchPriority: 'high' as const} : {loading: 'lazy' as const})} />
            </AspectRatio>
          </ClickableCard>
        </VStack>
        {details}
      </Grid>
    </VStack>
  );
}

export default function Portfolio() {
  const [zoom, setZoom] = useState<Project | null>(null);
  const [slides, setSlides] = useState<Project | null>(null);
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Layout
        height="auto"
        contentWidth={1100}
        footer={<SiteFooter />}
        content={
          // 도면 sticky가 페이지 스크롤을 따라가도록 본문 영역 자체 스크롤을 끈다.
          <LayoutContent padding={6} isScrollable={false}>
            <VStack gap={8}>
              <VStack gap={2} paddingBlock={4}>
                <Heading level={1} type="display-2">Projects</Heading>
                <Text as="p" color="secondary">KT Cloud Infra 과정에서 진행한 팀 프로젝트 4개와 개인 프로젝트 1개입니다. 프로젝트마다 담당 업무와 팀 검증 결과를 나눠 적었습니다.</Text>
              </VStack>
              {/* 목차: 다섯 프로젝트의 기간·인원·기여도·역할을 먼저 훑고 원하는 것으로 내려간다. */}
              <List hasDividers edge="flush" aria-label="프로젝트 목차">
                {projects.map(project => (
                  <ListItem
                    key={project.id}
                    href={`#${project.id}`}
                    label={<Text weight="bold">{project.title}</Text>}
                    description={<Text type="supporting">{keepDots(`${courseLabel(project.id)}${project.badge ? ` ${project.badge}` : ''} · ${project.period} · ${project.team} · 기여도 ${project.contribution} · ${project.role}`)}</Text>}
                    endContent={<Icon icon={ArrowDownIcon} size="sm" color="secondary" />}
                  />
                ))}
              </List>
              <VStack gap={8}>
                {projects.map((project, index) => (
                  <VStack key={project.id} gap={8}>
                    {index > 0 && <Divider />}
                    <ProjectArticle project={project} onZoom={() => setZoom(project)} onSlides={() => setSlides(project)} />
                  </VStack>
                ))}
              </VStack>
            </VStack>
          </LayoutContent>
        }
      />

      {zoom && (
        <Lightbox
          isOpen
          onOpenChange={isOpen => !isOpen && setZoom(null)}
          hasZoom
          media={{src: zoom.imageFull ?? zoom.image, alt: zoom.alt, caption: zoom.title}}
        />
      )}

      <Dialog isOpen={slides !== null} onOpenChange={isOpen => !isOpen && setSlides(null)} width={1100} maxHeight="94dvh" aria-label={slides ? `${slides.title} 발표자료` : undefined}>
        {slides?.pdf && (
          <Layout
            header={
              <DialogHeader
                title={slides.title}
                subtitle={slides.demos ? "시연 페이지의 썸네일을 누르면 영상이 열립니다." : "자료가 보이지 않으면 새 탭에서 열어 주세요."}
                onOpenChange={() => setSlides(null)}
                endContent={<Button label="새 탭에서 열기" size="sm" href={slides.pdf} target="_blank" />}
              />
            }
            content={
              <LayoutContent padding={0} isScrollable={false}>
                <iframe style={frame} src={slides.pdf} title={`${slides.title} 발표자료`} />
              </LayoutContent>
            }
          />
        )}
      </Dialog>
    </>
  );
}

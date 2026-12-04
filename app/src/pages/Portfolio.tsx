// 틀: Astryx `classic-gallery` 페이지 템플릿(가운데 소개) + 프로젝트별 한 열 상세(헤더 → 도면|본문).
import {useEffect, useState, type CSSProperties} from 'react';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Token} from '@astryxdesign/core/Token';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Lightbox} from '@astryxdesign/core/Lightbox';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {projects, type Project} from '../data/projects';

// 도면은 흰 바탕 그림이라 다크 모드에서도 흰 판 위에 올린다.
const cover: CSSProperties = {width: '100%', height: '100%', objectFit: 'contain', backgroundColor: 'var(--color-on-dark)'};
const frame: CSSProperties = {width: '100%', height: '72dvh', border: 0, display: 'block'};
// 해시로 들어올 때 sticky 상단 바에 제목이 가리지 않게 한다.
// --_app-shell-header-height 는 AppShell 이 상단 바를 재서 넣는 내부 변수라 Astryx 올릴 때 이름이 그대로인지 확인할 것.
const stickyFigure: CSSProperties = {position: 'sticky', top: 'calc(var(--_app-shell-header-height, 0px) + var(--spacing-4))', alignSelf: 'start'};
const anchor: CSSProperties = {scrollMarginTop: 'calc(var(--_app-shell-header-height, 0px) + var(--spacing-4))'};

function Note({title, children}: {title: string; children: string}) {
  return (
    <VStack gap={1}>
      <Heading level={4}>{title}</Heading>
      <Text as="p" type="supporting" textWrap="pretty">
        {children}
      </Text>
    </VStack>
  );
}

function Details({project, onZoom, onSlides}: {project: Project; onZoom: () => void; onSlides: () => void}) {
  return (
    <VStack gap={4}>
      <MetadataList>
        <MetadataListItem label="Period">
          <Text>{project.period}</Text>
        </MetadataListItem>
        <MetadataListItem label="Team">
          <Text>{project.team}</Text>
        </MetadataListItem>
        <MetadataListItem label="Role">
          <Text>{project.role}</Text>
        </MetadataListItem>
        <MetadataListItem label="Contribution">
          <Text>{project.contribution}</Text>
        </MetadataListItem>
      </MetadataList>
      <Text as="p" textWrap="pretty">
        {project.summary}
      </Text>
      <VStack gap={1}>
        <Heading level={4}>Key work</Heading>
        <List listStyle="disc" density="compact">
          {project.duties.map(duty => (
            <ListItem key={duty} label={<Text>{duty}</Text>} />
          ))}
        </List>
      </VStack>
      {project.why && <Note title="Why">{project.why}</Note>}
      {project.troubleshooting?.map(item => (
        <Collapsible key={item.title} defaultIsOpen={false} trigger={<Text weight="bold">{`Troubleshooting · ${item.title}`}</Text>}>
          <Text as="p" type="supporting" textWrap="pretty">
            {item.text}
          </Text>
        </Collapsible>
      ))}
      {project.lessons && (
        <Collapsible defaultIsOpen={false} trigger={<Text weight="bold">Lessons</Text>}>
          <Text as="p" type="supporting" textWrap="pretty">
            {project.lessons}
          </Text>
        </Collapsible>
      )}
      <HStack gap={2} wrap="wrap" vAlign="center">
        {project.techNote && <Text type="supporting">{project.techNote}</Text>}
        {project.tech.map(tech => (
          <Token key={tech} label={tech} size="sm" />
        ))}
      </HStack>
      <HStack gap={4} wrap="wrap" vAlign="center">
        {project.pdf ? (
          <Button label="View slides" variant="secondary" onClick={onSlides} />
        ) : null}
        {(!project.pdf || project.compact || project.pptx) && <Button label="View architecture" variant="secondary" onClick={onZoom} />}
        {project.pdf && (
          <Link href={project.pdf} download>
            Slides PDF {project.size}
          </Link>
        )}
        {project.pptx && <Link href={project.pptx} download>Slides PPTX</Link>}
        {project.service && <Link href={project.service.href}>{project.service.label}</Link>}
      </HStack>
      {project.demos && (
        <VStack gap={2}>
          <Heading level={4}>시연 영상</Heading>
          <HStack gap={3} wrap="wrap">
            {project.demos.map(demo => (
              <Link key={demo.href} href={demo.href} target="_blank" rel="noopener">{demo.label}</Link>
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
  const details = <Details project={project} onZoom={onZoom} onSlides={onSlides} />;
  return (
    <VStack id={project.id} as="article" gap={4} style={anchor}>
      <VStack gap={1}>
        <HStack gap={2} vAlign="center" wrap="wrap">
          <Text type="label" color="accent">
            {project.tag}
          </Text>
          {project.inProgress && (
            <Text type="supporting">
              · In progress
            </Text>
          )}
        </HStack>
        <Heading level={2}>{project.title}</Heading>
        {project.achievements && (
          <Text type="supporting" color="primary" weight="bold">
            {project.achievements.join(' · ')}
          </Text>
        )}
      </VStack>
      {/* 1차처럼 짧게 보여줄 프로젝트는 큰 도면 대신 View architecture 버튼만 둔다. */}
      {project.compact ? (
        <VStack maxWidth={720}>{details}</VStack>
      ) : (
        <Grid columns={{minWidth: 320, max: 2}} gap={6}>
          {/* 격자 칸 높이만큼 늘어나지 않게 감싸고, 긴 본문을 읽는 동안 도면이 따라오게 sticky로 둔다. */}
          <VStack style={isTwoColumn ? stickyFigure : undefined}>
            <ClickableCard label={`${project.title} 아키텍처 확대`} padding={0} onClick={onZoom}>
              <AspectRatio ratio={3 / 2}>
                <img style={cover} src={project.image} alt={project.alt} loading="lazy" />
              </AspectRatio>
            </ClickableCard>
          </VStack>
          {details}
        </Grid>
      )}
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
        content={
          // 도면 sticky가 페이지 스크롤을 따라가도록 본문 영역 자체 스크롤을 끈다.
          <LayoutContent padding={6} isScrollable={false}>
            <VStack gap={8}>
              <VStack hAlign="center">
                <VStack gap={2} hAlign="center" maxWidth={680} width="100%">
                  <Heading level={1} justify="center">
                    Portfolio
                  </Heading>
                  <Text type="large" justify="center" textWrap="balance">
                    기술을 검증하던 경험에서, 시스템을 운영하는 역량으로
                  </Text>
                  <Text type="supporting" justify="center" textWrap="pretty">
                    프로젝트별 담당 업무와 아키텍처를 정리했습니다. 도면을 누르면 확대할 수 있고, 최종 프로젝트 발표자료에서 시연 영상을 열 수 있습니다.
                  </Text>
                </VStack>
              </VStack>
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

      <Dialog isOpen={slides !== null} onOpenChange={isOpen => !isOpen && setSlides(null)} width={1100} maxHeight="94dvh">
        {slides?.pdf && (
          <Layout
            header={
              <DialogHeader
                title={slides.title}
                subtitle={slides.demos ? "시연 페이지의 썸네일을 누르면 영상이 열립니다." : "자료가 보이지 않으면 Open original을 눌러 주세요."}
                onOpenChange={() => setSlides(null)}
                endContent={<Button label="Open original" size="sm" href={slides.pdf} target="_blank" />}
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

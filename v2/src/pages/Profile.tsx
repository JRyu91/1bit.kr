// 틀: Astryx `detail-page` 페이지 템플릿(요약 헤더 + 본문 섹션). 옆 패널 없이 한 열로 읽힌다.
// 인쇄하면 이력서 한 부로 나오게 메뉴·버튼을 숨긴다(print.css).
import {useState, type CSSProperties} from 'react';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Layout, LayoutHeader, LayoutContent, VStack, HStack, StackItem, Section} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Icon} from '@astryxdesign/core/Icon';
import {Lightbox} from '@astryxdesign/core/Lightbox';
import {Link} from '@astryxdesign/core/Link';
import {ArrowUpRightIcon, PrinterIcon} from '@heroicons/react/24/outline';
import {projects} from '../data/projects';
import {awardGroups, career, certs, credentials, results, shortName, skillLine, skills, work, type Cert} from '../data/profile';
import {img, page} from '../paths';
import {keepDots} from '../text';
import {SiteFooter} from '../SiteFooter';

// 라벨 칸 폭을 섹션마다 같게 둬서 값 시작선을 맞춘다.
const LABEL_WIDTH = 168;
// 증명사진은 원본 비율(413×531) 그대로 둔다. Avatar는 정사각으로 잘라서 안 쓴다.
// 96px로 보이는 증명사진은 원본(413×531, 121KB)과 같은 7:9 비율의 294×378 사본(9KB). 인쇄해도 3배 해상도라 선명하다.
const portrait: CSSProperties = {display: 'block', width: 96, height: 'auto', borderRadius: 'var(--radius-md, 8px)'};

function PageHeader() {
  const isNarrow = useMediaQuery('(max-width: 768px)');
  const actions = (
    <HStack gap={2} vAlign="center" wrap="wrap" data-print="hide">
      <Button label="Contact" variant="primary" href={page('contact')} />
      <Button label="PDF로 저장" variant="secondary" icon={<Icon icon={PrinterIcon} size="sm" />} onClick={() => print()} />
    </HStack>
  );
  return (
    <LayoutHeader hasDivider padding={6}>
      <VStack gap={3}>
        <HStack gap={4} vAlign="center" wrap="wrap">
          <img style={portrait} src={img('portrait-294.webp')} width={96} height={123} alt="유준형 증명사진" />
          <StackItem size="fill">
            <VStack gap={1}>
              <Heading level={1}>유준형</Heading>
              <Text type="body">Cloud Infra Engineer | System Engineer</Text>
              <Text type="supporting">{keepDots(`통신 장비 검증·기술지원 ${career.length}`)}</Text>
              {isNarrow && actions}
            </VStack>
          </StackItem>
          {!isNarrow && actions}
        </HStack>
        <VStack gap={1}>
          <Text as="p" color="secondary" textWrap="pretty">
            광통신 장비 검증과 현장 장애 대응을 9년간 맡았습니다.
          </Text>
          <Text as="p" color="secondary" textWrap="pretty">
            {keepDots('KT Cloud Infra 과정에서 AWS·GCP·KT Cloud 인프라를 설계하고 구축했습니다. 최종 프로젝트와 해커톤에서 팀장을 맡아 두 번 모두 1위를 했습니다.')}
          </Text>
        </VStack>
      </VStack>
    </LayoutHeader>
  );
}

function InfoSection({title, items, isNarrow}: {title: string; items: string[][]; isNarrow: boolean}) {
  return (
    <Section paddingBlock={5} paddingInline={6}>
      <VStack gap={4}>
        <Heading level={2}>{title}</Heading>
        <MetadataList label={{position: isNarrow ? 'top' : 'start', width: isNarrow ? undefined : LABEL_WIDTH}}>
          {items.map(([label, value]) => (
            <MetadataListItem key={value} label={label}>
              <Text>{value}</Text>
            </MetadataListItem>
          ))}
        </MetadataList>
      </VStack>
    </Section>
  );
}

export default function Profile() {
  const isNarrow = useMediaQuery('(max-width: 768px)');
  const [cert, setCert] = useState<Cert | null>(null);
  return (
    <>
      <Layout
        height="auto"
        contentWidth={864}
        footer={<SiteFooter />}
        defaultHasDividers
        header={<PageHeader />}
        content={
          <LayoutContent padding={6}>
            <VStack gap={4}>
              <Section paddingBlock={5} paddingInline={6}>
                <VStack gap={4}>
                  <Heading level={2}>경력</Heading>
                  <VStack gap={1}>
                    <Heading level={3}>{career.company}</Heading>
                    <Text type="supporting">{keepDots(`${career.title} · ${career.period} (${career.length})`)}</Text>
                  </VStack>
                  <VStack gap={2}>
                    <HStack gap={2} vAlign="center" wrap="wrap">
                      <Heading level={4}>검증 성과</Heading>
                      <Text type="supporting">BMT 기술 검증 담당</Text>
                    </HStack>
                    <MetadataList label={{position: 'start', width: isNarrow ? 64 : LABEL_WIDTH}}>
                      {results.map(([label, value]) => (
                        <MetadataListItem key={label} label={label}>
                          <Text>{value}</Text>
                        </MetadataListItem>
                      ))}
                    </MetadataList>
                  </VStack>
                  <VStack gap={2}>
                    <Heading level={4}>담당 업무</Heading>
                    <MetadataList label={{position: isNarrow ? 'top' : 'start', width: isNarrow ? undefined : LABEL_WIDTH}}>
                      {work.map(([label, value]) => (
                        <MetadataListItem key={label} label={label}>
                          <Text>{value}</Text>
                        </MetadataListItem>
                      ))}
                    </MetadataList>
                  </VStack>
                </VStack>
              </Section>
              <Section paddingBlock={5} paddingInline={6}>
                <VStack gap={4}>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Heading level={2}>클라우드 프로젝트</Heading>
                    <Text type="supporting">{projects.length}개</Text>
                  </HStack>
                  <List hasDividers edge="flush">
                    {projects.map(project => (
                      <ListItem
                        key={project.id}
                        href={`${page('portfolio')}#${project.id}`}
                        label={
                          // 짧은 이름은 제목 위 한 줄로 둔다. 같은 줄에 두면 폭에 따라 줄이 갈려 항목마다 모양이 달라진다.
                          <VStack gap={0.5}>
                            <Text type="supporting" weight="bold">{shortName[project.id]}</Text>
                            <HStack gap={2} vAlign="center" wrap="wrap">
                              <Text weight="bold">{project.title}</Text>
                              <Text type="supporting">{project.period}</Text>
                            </HStack>
                          </VStack>
                        }
                        description={<Text type="supporting">{keepDots(`${project.role} · ${project.team} · 기여도 ${project.contribution}`)}</Text>}
                        endContent={<Icon icon={ArrowUpRightIcon} size="sm" color="secondary" />}
                      />
                    ))}
                  </List>
                </VStack>
              </Section>
              <InfoSection title="사용 기술" items={skills.map(({area, items}) => [keepDots(area), skillLine(items)])} isNarrow={isNarrow} />
              <Section paddingBlock={5} paddingInline={6}>
                <VStack gap={4}>
                  <Heading level={2}>수상·교육</Heading>
                  {awardGroups.map(({title, items}) => (
                    <VStack key={title} gap={2}>
                      <Heading level={3}>{title}</Heading>
                      <List hasDividers edge="flush">
                        {items.map(([label, value]) => (
                          <ListItem
                            key={label}
                            label={<Text weight="bold">{label}</Text>}
                            description={<Text type="supporting">{value}</Text>}
                            endContent={
                              certs[label] && (
                                <HStack data-print="hide">
                                  <Button label={certs[label].button} variant="primary" size="sm" onClick={() => setCert(certs[label])} />
                                </HStack>
                              )
                            }
                          />
                        ))}
                      </List>
                    </VStack>
                  ))}
                </VStack>
              </Section>
              <InfoSection title="학력·자격" items={credentials} isNarrow={isNarrow} />
            </VStack>
          </LayoutContent>
        }
      />
      {cert && (
        <Lightbox
          isOpen
          onOpenChange={isOpen => !isOpen && setCert(null)}
          hasZoom
          media={{src: cert.image, alt: cert.button, caption: <Link href={cert.pdf} target="_blank" rel="noopener">{cert.button} PDF 원본</Link>}}
        />
      )}
    </>
  );
}

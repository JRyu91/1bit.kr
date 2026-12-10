// 틀: Astryx `detail-page` 페이지 템플릿(요약 헤더 + 본문 섹션). 옆 패널 없이 한 열로 읽힌다.
import { useState } from "react";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import {
  Layout,
  LayoutHeader,
  LayoutContent,
  VStack,
  HStack,
  StackItem,
  Section,
} from "@astryxdesign/core/Layout";
import { Text, Heading } from "@astryxdesign/core/Text";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { List, ListItem } from "@astryxdesign/core/List";
import {
  MetadataList,
  MetadataListItem,
} from "@astryxdesign/core/MetadataList";
import { Icon } from "@astryxdesign/core/Icon";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import { Link } from "@astryxdesign/core/Link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { projects } from "../data/projects";
import { keepDots } from "../text";

// 라벨 칸 폭을 섹션마다 같게 둬서 값 시작선을 맞춘다.
const LABEL_WIDTH = 168;
const rows = (items: string[][]) => items.map((row) => row.map(keepDots));

// 경력기술서 4분류를 한 줄씩. 성과는 담당(기술 검증)과 사업 결과(채택)를 나눠 Key Results 소제목에 담당을 한 번만 적는다.
const work = rows([
  [
    "BMT·기술 검증",
    "KT·SKB 등 고객사 RFP·요구사항 분석, 광모듈·DWDM 전송 시스템 시험환경 구성과 기술 검증",
  ],
  [
    "제품 검증·품질 개선",
    "양산 전 전기·광학·신뢰성 검증(IEEE·MSA 규격), RMA 원인 분석과 8D Report로 고객 대응·공정 개선",
  ],
  [
    "기술 지원·유지보수",
    "EMS 알람·장비 로그로 현장 장애 원인 분석, 고객사·내부 부서 간 기술 이슈 조율",
  ],
  [
    "기술 문서·품질 관리",
    "ISO 9001·14001·45001·TL9000 심사 대응, 기술 문서·재고·기술 지원 이력 관리",
  ],
]);
const results = rows([
  ["2019", "KT 5G Front Haul 광모듈 최종 채택"],
  ["2020", "KT 100G 광모듈 최종 채택"],
  ["2024", "KT 100G 80km 광모듈 최종 채택"],
  ["2025", "SKB 10G·100G 통합광모듈 사급화 사업 기술 검증"],
]);
const skills = rows([
  ["Cloud", "AWS (1·2차, 최종), GCP (개인·해커톤), OpenStack (2차)"],
  [
    "Container",
    "Docker·Docker Swarm (1차), Kubernetes (kubeadm 구축 2차, GKE 운영 개인, EKS 설계 최종)",
  ],
  ["IaC·Automation", "Terraform (개인·최종), Ansible (1·2차)"],
  ["CI/CD", "GitHub Actions·WIF (개인), Argo CD (2차)"],
  ["Monitoring", "Prometheus, Grafana, Alerting (1차)"],
  [
    "OS·Network",
    "Linux (Ubuntu, Rocky), TCP/IP, L2/L3 스위칭, 라우팅, VLAN, 광전송(DWDM)",
  ],
  ["Collaboration·AI", "GitHub, Jira, Confluence, Claude Code, Codex"],
]);
// 수상·교육은 키-값이 아니라 목록이라 List로 보여준다.
const awards = rows([
  ["KT Cloud Infra 과정 최종 프로젝트 1위", "Team Eclipse · 6인 팀 팀장·PM"],
  ["KT Cloud Infra 과정 해커톤 1위", "Partnerhub Cloud · 7인 팀 팀장·PM"],
  [
    "개인 프로젝트 우수 사례 선정·발표",
    "KT Cloud Infra 과정 · 시간 낭비의 숲 웹게임 운영 인프라",
  ],
  [
    "KT Cloud Infra 과정 (국비 직업훈련)",
    "2026.05.12~2026.12.03 수료 · 우수 훈련생 선정",
  ],
  ["ISO 45001 내부심사원 교육", "2022.09 · 한국경영기술센터"],
]);
// 증서가 있는 항목만 버튼을 단다. 팝업은 이미지(안드로이드 Chrome은 iframe PDF를 못 띄움), 원본 PDF는 캡션 링크로.
type Cert = { button: string; image: string; pdf: string };
const certs: Record<string, Cert> = {
  [awards[0][0]]: {
    button: "상장",
    image: "/profile/certs/final-award.webp",
    pdf: "/profile/certs/final-award.pdf",
  },
  [awards[3][0]]: {
    button: "우수 훈련생 수료증",
    image: "/profile/certs/excellence.webp",
    pdf: "/profile/certs/excellence.pdf",
  },
};
const credentials = rows([
  ["한성대학교 컴퓨터공학과", "2009~2026 · 학사과정 · 2026.08 졸업"],
  ["정보처리기사", "2026.06 취득"],
  ["AWS SAA-C03", "준비 중"],
]);

function PageHeader() {
  const isNarrow = useMediaQuery("(max-width: 768px)");
  const contact = <Button label="연락처" variant="primary" href="/contact/" />;
  return (
    <LayoutHeader hasDivider padding={6}>
      <VStack gap={3}>
        <HStack gap={4} vAlign="center" wrap="wrap">
          <Avatar
            src="/profile/portrait-square.jpeg"
            name="유준형"
            size={96}
            shape="rounded"
            tooltip={false}
          />
          <StackItem size="fill">
            <VStack gap={1}>
              <Heading level={1}>유준형</Heading>
              <Text type="body">클라우드 인프라</Text>
              <Text type="supporting">
                {keepDots("통신 장비 검증·기술지원 약 9년")}
              </Text>
              {isNarrow && <HStack>{contact}</HStack>}
            </VStack>
          </StackItem>
          {!isNarrow && contact}
        </HStack>
        <Text as="p" color="secondary" textWrap="pretty">
          광모듈과 전송 장비를 검증하고, 현장에서 장애 원인을 분석했습니다. KT
          Cloud Infra 과정에서는 AWS·GCP에 서비스를 배포하고 장애 복구와 운영
          자동화를 실습했습니다.
        </Text>
      </VStack>
    </LayoutHeader>
  );
}

function InfoSection({
  title,
  items,
  isNarrow,
}: {
  title: string;
  items: string[][];
  isNarrow: boolean;
}) {
  return (
    <Section paddingBlock={5} paddingInline={6}>
      <VStack gap={4}>
        <Heading level={2}>{title}</Heading>
        <MetadataList
          label={{
            position: isNarrow ? "top" : "start",
            width: isNarrow ? undefined : LABEL_WIDTH,
          }}
        >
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
  const isNarrow = useMediaQuery("(max-width: 768px)");
  const [cert, setCert] = useState<Cert | null>(null);
  return (
    <>
      <Layout
        height="auto"
        contentWidth={864}
        defaultHasDividers
        header={<PageHeader />}
        content={
          <LayoutContent padding={6}>
            <VStack gap={4}>
              <Section paddingBlock={5} paddingInline={6}>
                <VStack gap={4}>
                  <Heading level={2}>경력</Heading>
                  <VStack gap={1}>
                    <Heading level={3}>(주)자람테크놀로지</Heading>
                    <Text type="supporting">
                      {keepDots(
                        "사업부 품질기술팀 과장 · 2017.02~2026.04 (9년 2개월)",
                      )}
                    </Text>
                  </VStack>
                  <VStack gap={2}>
                    <HStack gap={2} vAlign="center" wrap="wrap">
                      <Heading level={4}>검증 성과</Heading>
                      <Text type="supporting">BMT 기술 검증 담당</Text>
                    </HStack>
                    <MetadataList
                      label={{
                        position: "start",
                        width: isNarrow ? 64 : LABEL_WIDTH,
                      }}
                    >
                      {results.map(([label, value]) => (
                        <MetadataListItem key={label} label={label}>
                          <Text>{value}</Text>
                        </MetadataListItem>
                      ))}
                    </MetadataList>
                  </VStack>
                  <VStack gap={2}>
                    <Heading level={4}>담당 업무</Heading>
                    <MetadataList
                      label={{
                        position: isNarrow ? "top" : "start",
                        width: isNarrow ? undefined : LABEL_WIDTH,
                      }}
                    >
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
                  <VStack gap={1}>
                    <Heading level={2}>클라우드 프로젝트</Heading>
                  </VStack>
                  <List hasDividers edge="flush">
                    {projects.map((project) => (
                      <ListItem
                        key={project.id}
                        href={`/portfolio/#${project.id}`}
                        label={
                          <HStack gap={2} vAlign="center" wrap="wrap">
                            <Text weight="bold">{project.title}</Text>
                            <Text type="supporting">{project.period}</Text>
                          </HStack>
                        }
                        description={
                          <Text type="supporting">{project.role}</Text>
                        }
                        endContent={
                          <Icon
                            icon={ArrowUpRightIcon}
                            size="sm"
                            color="secondary"
                          />
                        }
                      />
                    ))}
                  </List>
                </VStack>
              </Section>
              <InfoSection
                title="사용 기술"
                items={skills}
                isNarrow={isNarrow}
              />
              <Section paddingBlock={5} paddingInline={6}>
                <VStack gap={4}>
                  <VStack gap={1}>
                    <Heading level={2}>수상·교육</Heading>
                  </VStack>
                  <List hasDividers edge="flush">
                    {awards.map(([label, value]) => (
                      <ListItem
                        key={label}
                        label={<Text weight="bold">{label}</Text>}
                        description={<Text type="supporting">{value}</Text>}
                        endContent={
                          certs[label] && (
                            <Button
                              label={certs[label].button}
                              variant="primary"
                              size="sm"
                              onClick={() => setCert(certs[label])}
                            />
                          )
                        }
                      />
                    ))}
                  </List>
                </VStack>
              </Section>
              <InfoSection
                title="학력·자격"
                items={credentials}
                isNarrow={isNarrow}
              />
            </VStack>
          </LayoutContent>
        }
      />
      {cert && (
        <Lightbox
          isOpen
          onOpenChange={(isOpen) => !isOpen && setCert(null)}
          hasZoom
          media={{
            src: cert.image,
            alt: cert.button,
            caption: (
              <Link href={cert.pdf} target="_blank" rel="noopener">
                {cert.button} PDF 원본
              </Link>
            ),
          }}
        />
      )}
    </>
  );
}

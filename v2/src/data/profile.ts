import {keepDots} from '../text';

// Home·Profile·Contact 가 같이 쓰는 경력 데이터. 문구는 v1.0 Profile 원문 그대로다.
export const EMAIL = 'ujun5190@gmail.com';

export const career = {
  company: '(주)자람테크놀로지',
  title: '사업부 품질기술팀 과장',
  period: '2017.02~2026.04',
  length: '9년 2개월',
};

const rows = (items: string[][]) => items.map(row => row.map(keepDots));

// 경력기술서 4분류. 성과는 담당(기술 검증)과 사업 결과(채택)를 나눠, 담당은 소제목에 한 번만 적는다.
export const work = rows([
  ['BMT·기술 검증', 'KT·SKB 등 고객사 RFP·요구사항 분석, 광모듈·DWDM 전송 시스템 시험환경 구성과 기술 검증'],
  ['제품 검증·품질 개선', '양산 전 전기·광학·신뢰성 검증(IEEE·MSA 규격), RMA 원인 분석과 8D Report로 고객 대응·공정 개선'],
  ['기술 지원·유지보수', 'EMS 알람·장비 로그로 현장 장애 원인 분석, 고객사·내부 부서 간 기술 이슈 조율'],
  ['기술 문서·품질 관리', 'ISO 9001·14001·45001·TL9000 심사 대응, 기술 문서·재고·기술 지원 이력 관리'],
]);
export const results = rows([
  ['2019', 'KT 5G Front Haul 광모듈 최종 채택'],
  ['2020', 'KT 100G 광모듈 최종 채택'],
  ['2024', 'KT 100G 80km 광모듈 최종 채택'],
  ['2025', 'SKB 10G·100G 통합광모듈 사급화 사업 기술 검증'],
]);

// 기술마다 어느 프로젝트에서 썼는지(근거)를 같이 둔다. Profile은 한 줄로 이어 붙여 보여 준다.
export type Skill = {name: string; where?: string};
export const skills: {area: string; items: Skill[]}[] = [
  {
    area: 'Cloud',
    items: [{name: 'AWS', where: '1·2차, 최종'}, {name: 'GCP', where: '개인·해커톤'}, {name: 'KT Cloud', where: '최종'}, {name: 'OpenStack', where: '2차'}],
  },
  {
    area: 'Container',
    items: [{name: 'Docker·Docker Swarm', where: '1차'}, {name: 'Kubernetes', where: 'kubeadm 구축 2차, GKE 운영 개인, EKS 설계 최종'}],
  },
  {area: 'IaC·Automation', items: [{name: 'Terraform', where: '개인·최종'}, {name: 'Ansible', where: '1·2차'}]},
  {area: 'CI/CD', items: [{name: 'GitHub Actions·WIF', where: '개인'}, {name: 'Argo CD', where: '2차'}]},
  {area: 'Monitoring', items: [{name: 'Prometheus'}, {name: 'Grafana'}, {name: 'Alerting', where: '1차'}]},
  {
    area: 'OS·Network',
    items: [{name: 'Linux', where: 'Ubuntu, Rocky'}, {name: 'TCP/IP'}, {name: 'L2/L3 스위칭'}, {name: '라우팅'}, {name: 'VLAN'}, {name: '광전송(DWDM)'}],
  },
  {area: 'Collaboration·AI', items: [{name: 'GitHub'}, {name: 'Jira'}, {name: 'Confluence'}, {name: 'Claude Code'}, {name: 'Codex'}]},
];
export const skillLine = (items: Skill[]) => keepDots(items.map(skill => (skill.where ? `${skill.name} (${skill.where})` : skill.name)).join(', '));

// 수상·교육은 키-값이 아니라 목록이라 List로 보여 준다. 수상과 교육·수료를 소그룹으로 나눈다.
const prizes = rows([
  ['KT Cloud Infra 과정 최종 프로젝트 1위', 'Team Eclipse · 6인 팀 팀장·PM'],
  ['KT Cloud Infra 과정 해커톤 1위', 'Partnerhub Cloud · 7인 팀 팀장·PM'],
  ['개인 프로젝트 우수 사례 선정·발표', 'KT Cloud Infra 과정 · 시간 낭비의 숲 웹게임 운영 인프라'],
]);
const training = rows([
  ['KT Cloud Infra 과정 (국비 직업훈련)', '2026.05.12~2026.12.03 수료 · 우수 훈련생 선정'],
  ['ISO 45001 내부심사원 교육', '2022.09 · 한국경영기술센터'],
]);
export const awardGroups = [
  {title: '수상', items: prizes},
  {title: '교육·수료', items: training},
];

// 증서가 있는 항목만 버튼을 단다. 팝업은 이미지(안드로이드 Chrome은 iframe PDF를 못 띄움), 원본 PDF는 캡션 링크로.
export type Cert = {button: string; alt: string; image: string; pdf: string};
export const certs: Record<string, Cert> = {
  [prizes[0][0]]: {button: '상장', alt: 'KT Cloud Infra 과정 실무 통합 프로젝트 최우수팀 상장', image: '/profile/certs/final-award.webp', pdf: '/profile/certs/final-award.pdf'},
  [training[0][0]]: {button: '우수 훈련생 수료증', alt: 'KT Cloud Infra 과정 우수 훈련생 수료증', image: '/profile/certs/excellence.webp', pdf: '/profile/certs/excellence.pdf'},
};

// 라벨 칸은 좁아서 시험 코드만 두고 정식 명칭은 값 쪽에 쓴다(검색 키워드는 둘 다 남는다).
// 시험 코드가 하이픈에서 줄이 갈리지 않게 하이픈 뒤에 WORD JOINER(U+2060)를 둔다.
export const credentials = rows([
  ['한성대학교 컴퓨터공학과', '2009~2026 · 학사 · 2026.08 졸업'],
  ['정보처리기사', '2026.06 취득'],
  ['AWS SAA-\u2060C03', 'Solutions Architect – Associate · 준비 중'],
]);

// 과정 프로젝트의 짧은 이름. 위 '사용 기술'의 근거 표기(1·2차, 개인, 최종 등)와 같은 말을 쓴다.
export const shortName: Record<string, string> = {bluebell: '1차', endive: '2차', hackathon: '해커톤', personal: '개인', final: '최종'};
// 목록 첫머리 호칭(1차 프로젝트·해커톤 …). Home·Projects 목록이 같은 말을 쓴다.
export const courseLabel = (id: string) => (id === 'hackathon' ? '해커톤' : `${shortName[id]} 프로젝트`);

// 홈·Profile 공통 직함과 소개문(v1에서 형이 정한 문안 그대로). 'KT Cloud'·'두 번'이 줄 끝에서 갈리지 않게 붙임 공백(U+00A0).
export const roles = ['Cloud Infra Engineer', 'System Engineer'];
export const intro = [
  '광통신 장비 검증과 현장 장애 대응을 9년간 맡았습니다.',
  keepDots('KT\u00A0Cloud Infra 과정에서 AWS·GCP·KT\u00A0Cloud 인프라를 설계하고 구축했습니다. 최종 프로젝트와 해커톤에서 팀장을 맡아 두\u00A0번 모두 1위를 했습니다.'),
];

# 1bit.kr v2.0 작업 기록

- v1.0: 2026-12-10까지 만든 현재 사이트(루트 `1bit.kr/`, 소스 `app/`). 이번 작업에서 건드리지 않는다.
- v2.0: 자동 고도화본(미리보기 `1bit.kr/v20/`, 소스 `v2/`). 검색 노출 막음(noindex). 루트 교체는 형 확인 후.

## 바꾸지 않는 것
- 글씨체(Noto Sans KR), 증명사진 원본 비율(자르지 않음), 프로젝트 내용(설명 문구·PDF·도면·영상)
- 저장소별 GitHub 링크 미추가, 광고 없음 (STATUS 규칙)

## 레퍼런스 조사 (메인 에이전트)
대부분 포트폴리오 서비스 업체 블로그라 수치보다 구조 참고용으로만 썼다.

| 출처 | 내용 | v2 반영 |
|---|---|---|
| TheLadders 시선 추적 연구 2018 ([HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/), [원문 PDF](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf)) | 이력서 첫 검토 평균 약 7.4초(2012년 약 6초). 굵은 직함·소제목을 훑고, 빽빽한 배치·긴 문장은 불리. 업체 자체 연구라 표본·직무가 공개되지 않았다는 비판([ERE](https://www.ere.net/articles/is-the-6-second-resume-scan-a-myth))도 있음 | 첫 화면에 이름·직무·경력 한 줄·과정 한 줄. 섹션 제목을 짧게 |
| [DevOpsBoys 가이드](https://devopsboys.com/blog/devops-engineer-portfolio-website-guide-2026) | 홈(이름·직무·2줄 소개) → 케이스 스터디 3~5개(문제 → 접근 → 결과 → 스택 → 링크) → 연락 | Projects 상세를 시작한 이유 → 담당 업무 → 팀 검증 결과 → 트러블슈팅 → 기술 스택 순으로 |
| [Slategit 직무별 예시](https://slategit.com/blog/portfolio-website-examples-by-tech-role-2026) | 프로젝트 3~5개, 시연을 설명보다 먼저, 연락 수단 하나를 분명히. 경력 전환자는 이전 경력을 자산으로 | 대표 2건 + 나머지 3건 목록, 전 페이지 푸터에 이메일 |
| [Slategit SRE 사후 분석](https://slategit.com/blog/site-reliability-engineer-portfolio-incident-postmortems) | 가용성 %에는 측정 기간·기준을 같이. 수치는 근거와 연결 | 홈 수치마다 측정 조건 InfoTip, "팀 검증 결과" 라벨 |
| [링커리어 멘토 Q&A](https://community.linkareer.com/mentor-qna/6810870) | 면접관이 가장 많이 보는 곳은 트러블슈팅(증상 → 신호 → 원인 → 재확인). 전체 도면에 내 담당 표시 | 개인 프로젝트 트러블슈팅을 펼쳐 두고, 홈 카드에 "운영 중 해결한 문제" |
| [클라우드·네트워크 포트폴리오 예](https://pradipshrees.github.io/), [네트워크 랩 예](https://kingpin-v1.github.io/network-portfolio) | 기술을 프로젝트에 연결, 자격은 상태(취득·준비 중)와 함께, 이메일 복사 버튼 | 기술 줄마다 쓴 프로젝트(1차·2차·해커톤·개인·최종), 자격 상태 표기, 이메일 복사 |

## 진행 기록
### 2026-12-11 01:18 · 스캐폴드 (691c403)
- `app/`을 `v2/`로 복제(퀴즈 제외), base `/v20/`, 페이지 링크는 `src/paths.ts`의 `page()`로 base를 붙임
- 공용 자원(/projects, /assets, /profile)은 루트 v1.0 배포본을 그대로 참조
- Pages 워크플로에서 v2를 같이 빌드해 `/v20/`에 얹음

### 2026-12-11 01:25 · 1라운드 (dc33cf4, 홈·Profile·Projects 구조)
- 홈: 히어로(v1 승인안 유지) 아래에 경력 요약 카드 2개(통신 장비 검증 9년 2개월 ↔ 클라우드 과정 프로젝트 5개 진행 순), 학력·자격, 대표 프로젝트 + 나머지 3개 목록, 기술(어느 프로젝트에서 썼는지), 연락(이메일 복사)
- Profile: 직함·소개문을 홈과 통일, "PDF로 저장"(인쇄용 A4 스타일, 메뉴·버튼 숨김), 프로젝트 목록에 인원·기여도 추가
- Projects: 상단 목차(기간·인원·기여도·역할), 터치·좁은 화면에서 발표자료를 새 탭으로 열기
- 공용 데이터 `src/data/profile.ts` 분리, 상단에 v1.0 비교 배너

### 2026-12-11 01:26~01:32 · 2라운드 (ccd8e62·20ec0d9·819d10c)
- 1200×630 공유 이미지(og.png), 페이지별 title·description, Person JSON-LD
- 홈 대표 수치를 stat tile로, 수치마다 측정 조건 InfoTip(문구는 프로젝트 원문)
- Projects 상세 순서: 개요 → 시작한 이유 → 담당 업무 → 팀 검증 결과 → 트러블슈팅. 좁은 화면에서도 도면이 본문 앞

### 2026-12-11 01:48 · 푸터 (c6f21f3)
- 전 페이지 공통 푸터(이메일·GitHub·최종 수정). 페이지 Layout이 min-height 100%라 Layout 밖에 붙이면 잘려서 각 페이지 Layout의 footer 슬롯에 넣음
- 시연 영상 링크에 용량 표기(31~47MB)

### 2026-12-11 01:57 · 3라운드 (리크루터 리뷰 반영)
- 홈 대표 카드: 팀 수치 옆에 "내 담당"(프로젝트 원문 role)을 같이 둠. 개인 프로젝트는 도구 이름(Spot·KEDA·WIF) 칸 대신 "운영 중 해결한 문제" 2건
- 홈 수치 InfoTip에 근거 쪽(발표자료 11·19쪽). Projects "팀 검증 결과" 줄마다 발표자료 해당 쪽을 바로 여는 링크
- 과정 안 호칭(1차·2차·해커톤·개인·최종)을 Projects 목차·제목 위·Profile 프로젝트 목록에 표시. "사용 기술"의 (1·2차, 최종) 같은 근거 표기를 찾아볼 수 있게 함
- Projects: 개인 프로젝트 트러블슈팅 펼침, Game 링크에 "(가입 후 플레이)", 소개문에 읽는 법(담당 업무와 팀 검증 결과를 나눠 적음)
- Profile(에이전트): 수상과 교육·수료 분리, 클라우드 프로젝트 개수, 사용 기술 Cloud에 KT Cloud (최종) 추가
- 학력·자격: "학사과정" → "학사"(졸업), AWS 자격은 라벨 "AWS SAA-C03" + 값 "Solutions Architect – Associate · 준비 중"
- Contact: 안내 한 줄, GitHub 설명 "프로필", 말투 통일("복사했습니다")
- 공통 푸터를 `SiteFooter.tsx`로 분리. Shell에 두면 Profile·Contact 의존성이 첫 로드 묶음으로 끌려와 main.js가 607KB까지 커졌음(분리 후 469KB)

### 2026-12-11 01:59 · Profile PDF 저장 점검
- 헤드리스 인쇄로 확인: 본문 영역이 화면용 스크롤 컨테이너라 쪽나눔으로 늘어난 끝부분(교육 일부·학력·자격)이 잘리는 문제 → 인쇄 때만 레이아웃 컨테이너 overflow를 풂
- 제목만 쪽 끝에 남지 않게, 목록은 한 덩어리로. 결과 3쪽(경력 / 프로젝트·기술 / 수상·교육·학력·자격)

### 2026-12-11 02:06 · 4라운드 (QA 기준선 반영: 로딩·접근성)
- QA 에이전트 기준선 보고서(v1 실측) TOP 10 중 코드로 고칠 수 있는 것부터
- 폰트: 글씨체는 그대로(Noto Sans KR), CSS `@import` 체인 대신 각 HTML head에 preconnect + 비차단 link. 폰트 CDN이 느려도 첫 화면이 막히지 않음
- 페이지 진입: main.js가 경로를 보고 페이지 코드를 늦게 받던 구조 → HTML마다 자기 페이지를 바로 import(Vite modulepreload). 첫 로드 JS 요청 26~36개 → 9~13개
- 내장 라벨 한국어(본문으로 건너뛰기·닫기·확대/축소 등, Astryx ko-KR 카탈로그)
- 접근성 이름: 발표자료 대화상자에 프로젝트명, "발표자료 보기"·"아키텍처 확대" 버튼마다 프로젝트명
- Projects 첫 도면은 바로 받음(fetchpriority high), 나머지는 lazy
- 용량 표기 단위 통일(십진 MB): 영상 33~49MB, 최종 발표자료 5.2MB → 5.3MB(실제 5,326,248B)
- 워크플로: Pages 업로드·배포를 build/deploy 두 잡으로 분리(한 잡일 때 아티팩트를 못 찾는 실패가 7번 중 3번)

### 2026-12-11 02:15 · 5라운드 (이미지 크기)
- 홈 대표 카드 썸네일: 160px로만 보이는데 원본 도면(1,416~1,440px, 49~72KB)을 받던 것 → 320px 사본(5~8KB)
- Profile 증명사진: 96px로 보이는데 원본(413×531, 121KB)을 받던 것 → 원본과 똑같은 7:9 비율의 294×378 사본(9KB). 원본 파일은 그대로(JSON-LD 등에서 사용)
- 사본은 `v2/public/img/`(base를 따라가므로 루트 승격 때 경로 수정 불필요)
- 4라운드 배포(e556d83)는 deploy 잡이 GitHub 쪽에서 8분 넘게 waiting이라 취소하고 이번 커밋으로 같이 배포

### 2026-12-11 22:23 · 6라운드 (마지막 배포: 글자 배율·문안 한 곳·도면 사본)
- 글씨체 확인: 네 페이지 모두 Noto Sans KR이 실제 로드·렌더됨(헤드리스 `document.fonts` loaded, body font-family 1순위)
- 글자 배율: 테마 배율 1.2 → 1.15. 단계가 13/16/19/23/28/40px → 14/16/18/21/24/28/32px. 데스크톱에서 날짜·부가 설명(13px)이 작고 제목이 급하게 커지던 것 정리
- 페이지 제목 통일: Home·Projects 40px, Profile·Contact 28px로 제각각 → 네 페이지 모두 32px(display-2)
- 테마 재빌드 후 `onebit.fonts.css`는 비차단 로딩판으로 되돌림(재빌드가 @import를 다시 넣음)
- 직함·소개문을 `data/profile.ts` 한 곳에서 Home·Profile이 같이 씀. 좁은 화면에서 직함 두 줄
- Projects 도면: 720px 사본 srcSet(26~33KB) + 원본 1440w, 상장·수료증 이미지 대체텍스트 구체화
- 남은 것(형 결정 필요): 루트를 v2로 교체, 수상명 기준, 경력기술서 PDF 공개, Game 메뉴 유지, 팀원 실명, 기여도 산정 기준
- 남은 것(QA): 본문 사전 렌더(H-2), 모바일 PDF(H-5), 터치 영역(M-6), GIF 정지(M-7), www 인증서(H-3, 운영)

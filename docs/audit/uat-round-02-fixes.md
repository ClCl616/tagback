# TagBack UAT Round 02 수정·검증 보고서 — 2026-12-10

## 결과와 적용 범위

**UAT 2차 로컬 구현과 재검증을 완료했다. 15항목 FIXED, 실제 OAuth 완료가 필요한 2항목 PARTIAL이며 운영 배포 준비 상태는 PARTIAL이다.** PC 콜백 환경변수/카카오 콘솔 및 실제 계정 인증 완료, 실휴대폰과 실물 NFC는 별도 검증이 필요하다. 운영 서버/DB/설치된 키오스크/원격 브랜치를 변경하지 않았다.

- 작업 폴더: `C:/Projects/tagback`, 브랜치 `codex/refined-eco-v1.3`.
- 시작 커밋: `a1c7827ac13361b15a41c992b5711a01fcafc3d4`. 이전 안정화 기준 `75eb7e7` 및 UAT 1차 `0dbdeb8` 이후의 모바일 도메인 활성화 이력도 확인했다.
- 시작 시 추적 파일 변경 없음, 기존 미추적 `docs/design/` 보존. 결과는 로컬 커밋에 포함하며 커밋 ID는 `git log -1`로 확인한다. 원격 push/병합/배포 없음.
- 기준: 루트/전달 패키지 AGENTS, CONTRIBUTING, current-development-policy, 화면 명세·디자인 시스템·토큰, 승인 시안, 기존 감사·수정·안정화·UAT 1차 보고서. 이번 승인 변경은 [UAT 2차 명세](../uat-round-02-spec.md)에 기록했다. 원본 시안과 기존 감사 상태를 소급 수정하지 않았다.

FIXED는 명시한 **로컬 재현·자동화·렌더 범위**에서 수정 및 검증 완료를 뜻한다. 실제 운영 인증/장치 완료를 의미하지 않는다. PARTIAL/BLOCKED를 PASS로 계산하지 않는다.

## UAT2-01~17 추적 결과

| ID | 결과 | 기존 문제·원인 | 변경과 검증 근거 |
|---|---|---|---|
| UAT2-01 | FIXED | PC 안내 버튼 등 secondary 규칙이 영역별 기본 스타일에 의존 | 사용자 secondary 배경·테두리·높이·포커스·disabled를 토큰에 연결. 관리자/키오스크 기존 공통 버튼·카드 보존. 웹/관리자 대표 화면, 27개 키오스크 host 테스트 및 native 렌더 확인 |
| UAT2-02 | FIXED | 상세 이미지 프레임의 가로 margin이 중앙 정렬을 보장하지 않음 | 상단 프레임 `margin-inline:auto`, contain 유지. PC1440/모바일390에서 240×90, 90×240, 180×180 투명 SVG fixture의 실제 이미지 로드·중심 오차<1px·contain 검증 |
| UAT2-03 | FIXED | 수동 load의 data 제거, 상세 effect의 item 제거로 갱신마다 상세 DOM/초안 수명 단절; 불안정 report 함수가 조회 effect를 재실행 | 마지막 검증 데이터와 상세를 유지, report/deny 안정화, 중복 갱신 방지. 기존 커밋에서 15초 후 DOM 교체 재현, 수정본 동일 테스트 통과. 미저장 이미지·수동/자동 갱신·검색·권한 회귀 확인. 전체 document reload는 재현하지 못했으므로 해결 주장 범위에서 제외 |
| UAT2-04 | FIXED | 상세 정보 계층과 긴 제목의 가독성이 부족 | 제목20px, 값15px/강조, 구분선·간격·긴 텍스트 줄바꿈. PC/모바일 상세 캡처와 오버플로 회귀 |
| UAT2-05 | FIXED | 이미지 기능이 상세 하단 별도 카드로 분산 | 상단 이미지와 ‘이미지 관리’ 제어로 통합. 개별/종류 입력·미리보기·취소·명시 저장·제거·fallback·중복 방지 유지. 기존 F04/F05/F09와 초안 유지 테스트 |
| UAT2-06 | FIXED | TAG_PENDING 표시에 ‘태그 등록 대기’ 사용 | 목록/상세/필터 등 ‘태그 미등록’으로 변경. 실제 소스 검색으로 이전 문구 잔존 없음. 상태/API/DB 값 유지 |
| UAT2-07 | FIXED | 빈 상태가 grid/table 콘텐츠 폭을 채우지 않아 치우침 | 공통 aw-empty 폭·grid span·정렬 수정. 물품/대여/이력/회원 0건 PC/모바일 캡처와 중심 오차<1px 검증. 오류/검색 없음은 기존 구분 유지 |
| UAT2-08 | FIXED | TAG_PENDING class 불일치, 상태 그래프/배지 색상 별도 정의 | 공통 semantic alias로 물품 상태 배지·요약·도넛·사용자 상태·키오스크 feedback 정합성 확보. 역할/대여/시스템 상태 체계는 통합하지 않음 |
| UAT2-09 | FIXED | 도넛의 단일 계열 색상, 작은 화면에서 그래프 숨김 | 실제 5상태 semantic 구간과 같은 범례 배지, 전체 수량 유지. 실제 computed color 일치 검사, 0건 및 각 상태 fixture, PC/모바일 렌더 |
| UAT2-10 | FIXED | 메뉴 진입용 quick-links가 사이드바와 중복 | quick-links만 제거. 운영 지표/최근 대여/상태 분포/물품 정보 유지. 모바일 긴 이름 행 겹침도 수정·재렌더 |
| UAT2-11 | FIXED | 사용자 삭제 API/정책 없음 | 사용자 승인 ‘논리 삭제·동일 카카오 신규 가입’ 구현. 대표 WEB만 허용, 보호 역할/미반납 차단, 감사·세션 차단·이력 보존·새 ID 가입. 격리 DB 권한/재시도/동시성 및 UI 취소/중복방지/목록갱신 검증. 운영 회원 미삭제 |
| UAT2-12 | FIXED | 사용자 역할을 ‘권한’ 항목으로 표시 | 목록/상세/필터/aria-label 및 공통 기록 UI를 ‘역할’로 통일. 권한 거부 오류 메시지와 서버 role 필드는 유지 |
| UAT2-13 | FIXED | PC 안내에 모바일 URL 직접 노출, 기존 문구가 PC 로그인 승인과 충돌 | ‘모바일에서 TagBack 홈페이지에 접속해 주세요.’ 및 코드 모바일 전용 안내. QR/7일/닫기/재열기/포커스 회귀 유지 |
| UAT2-14 | PARTIAL | PC 조회 전용 정책 및 모바일 단일 콜백과 충돌 | PC 로그인 진입 Modal, 가입 호환, PC 콜백 선택/시도별 binding 구현. 쿠키 공유 없이 명시 Origin 선택 및 token exchange URI 통합 테스트. 실제 카카오 PC 로그인 완료는 BLOCKED |
| UAT2-15 | PARTIAL | 인증 필요 탭에서 별도 페이지로 이동 | 현재 목록 위 Bottom Sheet, 직접 경로 호환, Safe Area/애니메이션/포커스/닫기/재시도. 기존 인증 E2E와 로그인 후 물품 조회 회귀. 실제 모바일 카카오 완료는 BLOCKED |
| UAT2-16 | FIXED | 요약 카드 미반납 문구 | ‘대여 중’으로 변경. 기존 count 그대로, 연체도 포함함을 명세에 기록. fixture 총2/연체1 및 네 자리 수량 회귀 |
| UAT2-17 | FIXED | 요약 카드 높이124px로 목록 공간 부족 | 84px 기본 높이, padding10/gap4/count24. 기존 2행 중앙/아이콘 gap8 유지. 320/390/768 및 네 자리 수량 검증 |

## 갱신 문제 재현과 범위

1. 작업 시작 HEAD의 AdminWeb/ImageEditor를 임시 복원한 검증 실행에서 `/admin/items?selected=101`의 이미지 DOM에 표식을 남겼다.
2. 16.5초 대기 뒤 표식이 사라져 동일 상세가 새 DOM으로 교체됨을 확인했다. [수정 전 재현 로그](../../frontend/test-results/uat2-refresh-before.log).
3. 작업 중 소스는 try/finally로 복원했다. 수정본은 같은 16.5초 검사, 이미지 선택 후 수동 새로고침에서도 DOM 표식과 blob 미리보기를 유지한다.
4. 불안정한 effect 의존성, 갱신 중 data/item 초기화를 수정했다. 자동 갱신 자체를 제거하지 않았다. S01의 전체 페이지 무결성 검사/캐시/검색 기능을 유지한다.
5. 인증 만료/권한 거부/관리자 세션 교체 시 이전 데이터와 초안 제거는 의도된 보안 동작이다. 네트워크 오류에서는 마지막 검증 데이터를 남긴다. 전체 document reload, 운영 브라우저 특유의 증상은 이번에 재현하지 못했다.

## 사용자 삭제와 데이터 무결성

- 신규 `UserDeletionController/Service`, V24: deleted_at/활성 Kakao ID unique index/삭제 감사. 새 API는 기존 관리자 인증 interceptor와 Origin guard를 사용한다.
- WEB 대표번호000만 허용. 일반 관리자 API 직접 호출, KIOSK 토큰, 비인증, users.ADMIN 보호를 검증했다. 관리자 identity와 일반 users는 별도 모델이므로 이 API가 administrators를 삭제하지 않는다.
- 미반납/연체는 `returned_at is null`로 차단. 반납 이력이 있는 일반 사용자는 삭제 후 이력 행과 참조가 유지된다. 반복 요청의 감사 행은 1개다.
- 기존 로그인·브라우저 등록 폐기, 삭제 사용자 코드 발급/검증/grant 사용 차단. 새로 시작한 같은 Kakao 가입은 새 ID이며 이전 계정/이력을 복구하지 않는다. 삭제 전 OAuth 완료 재시도는 실패한다.
- 삭제와 대여 확정 동시 요청은 둘 중 하나만 성공한다. 대여가 먼저면 삭제409, 삭제가 먼저면 대여4xx·대여 기록0. 코드 갱신과 대여 확정은 사용자→코드 잠금 순서로 성공/원자성을 보존한다.
- 모든 데이터 테스트는 자동 생성·삭제되는 로컬 PostgreSQL DB에서 수행했다. 운영 사용자/물품/분류/이미지/태그 변경 없음.

## 추가로 발견한 결함

| ID | 원인 | 수정/검증 |
|---|---|---|
| UAT2-N01 | 모바일 대시보드의 flex 테이블 셀에 PC 고정 height52px가 남아 긴 물품명이 다음 행과 겹침 | 해당 overview 모바일 셀만 auto/min-height44로 변경, 긴 이름 줄바꿈. 목록 F07 기존 규칙 유지. before dashboard-390과 after 비교 |
| UAT2-N02 | 직접 로그인/비로그인 보호 경로의 배경 CatalogPage가 원래 URL의 CSS class를 사용해 목록 내부 스크롤 구조를 잃음 | 비로그인 인증 경로의 배경에 items 레이아웃 적용. 375×667부터 작은 가로 화면까지 기존 viewport 회귀 재통과 |
| UAT2-N03 | PC 가입 호환 경로에서 모바일 CodeProvider가 활성화될 가능성 | 실제 기기 정책을 CodeProvider 조건에 추가, PC에서는 코드 요청 안 함. PC 신규 가입 fixture에서 코드0건·물품 조회 이동 검증 |

추가 UAT2-N04: 로그인 내부 오류 dialog의 Escape cancel 이벤트가 부모 로그인 dialog로 전파되는 현상을 재현했다. 부모는 자신을 대상으로 한 cancel만 처리하도록 수정했으며, 오류 창 닫기 후 로그인 재시도와 최종 닫기/포커스 복귀가 통과했다.

## 화면 및 시각 증거

스크린샷/로그는 기존 프로젝트 방식대로 **로컬 Git 제외 산출물**이다. 사용자 자료 `docs/design/`를 추가/삭제하지 않았다. 캡처에는 fixture 계정만 사용했다. 독립 시안이 없는 새 Modal/Sheet는 승인된 변경 명세와 기존 토큰으로 검수했다. 승인 에셋 자체를 변경하지 않았으며 픽셀 일치율을 주장하지 않는다.

| 화면 | 수정 전 | 수정 후 |
|---|---|---|
| 관리자 대시보드1440×900 | [before](../../frontend/test-results/uat-round-02/before/dashboard-1440.png) | [after](../../frontend/test-results/uat-round-02/after/dashboard-1440.png) |
| 관리자 대시보드390×844 | [before](../../frontend/test-results/uat-round-02/before/dashboard-390.png) | [after](../../frontend/test-results/uat-round-02/after/dashboard-390.png) |
| 물품 상세PC | [before](../../frontend/test-results/uat-round-02/before/detail-1440.png) | [after](../../frontend/test-results/uat-round-02/after/detail-1440.png) |
| 물품 상세모바일 | [before](../../frontend/test-results/uat-round-02/before/detail-390.png) | [after](../../frontend/test-results/uat-round-02/after/detail-390.png) |
| 내 대여390×844 | [before](../../frontend/test-results/uat-round-02/before/rentals.png) | [after](../../frontend/test-results/uat-round-02/after/rentals.png) |
| 사용자 관리PC | [before](../../frontend/test-results/uat-round-02/before/users-1440.png) | [after](../../frontend/test-results/uat-round-02/after/users-1440.png) |
| 신규 로그인 UI | 새 승인 UI, 동일 형태 before 없음 | [PC Modal](../../frontend/test-results/uat-round-02/after/pc-login.png), [모바일 Sheet](../../frontend/test-results/uat-round-02/after/mobile-login.png) |
| 삭제 확인 | 기존 기능 없음 | [확인](../../frontend/test-results/uat-round-02/after/user-delete.png) |
| 빈 상태 | 기존 baseline 표 참고 | [회원390](../../frontend/test-results/uat-round-02/after/empty-users-390.png), [대여1440](../../frontend/test-results/uat-round-02/after/empty-rentals-1440.png) |
| 이미지 비율·투명 여백 | 기존 baseline 상세 참고 | [가로PC](../../frontend/test-results/uat-round-02/after/image-1440-240x90.png), [세로모바일](../../frontend/test-results/uat-round-02/after/image-390-90x240.png), [정사각모바일](../../frontend/test-results/uat-round-02/after/image-390-180x180.png) |
| Windows native | 이전 UAT1 보고서 | [새 로컬 패키지 실행2880×1800](../../kiosk/windows/out/smoke/windows-kiosk.png) |

승인 이미지 `references/current/AD-02-PC.png`, `AD-mobile-flow.png`와 실제 관리자 결과를 직접 대조했다. 새 승인으로 중복 메뉴와 이미지 관리 위치를 변경했으며 기존 배경·카드 표면·로고를 유지했다. 사용자/키오스크는 UAT1 승인 구현과 비교하여 기존 에셋·조작 구조를 보존했다. 키오스크1920×1080 및1280×720/1366×768/800×1280는 host fixture, native 캡처는 실제 PC 배율의2880×1800으로 구분한다.

## 테스트 결과

최종 집계는 실행 로그와 함께 문서 끝의 실행 집계 절에 기록했다. 초기 실패한 테스트는 새 로그인/이미지 관리 진입 구조에 맞게 기대값을 갱신했으며, 변경된 UI를 숨겨 통과시키지 않았다. 갱신 유지·정렬·권한·동시성 검사는 새로 추가했다. 최초 실행의 실패 로그도 로컬에 보존했다.

## 변경 파일

- 프론트엔드: `frontend/src/admin/{AdminWeb,AdminRecords,AdminActions,ImageEditor,DeleteUser}.tsx`, `frontend/src/mobile/{UserWeb,AuthFlow,MobileGuide}.tsx`, `refined-eco.css`, `refined-eco-tokens.css`.
- 백엔드: KakaoProperties/Client/OAuthService/Controller, User/UserRepository, AdminQueryService, UserDeletionController/Service, SessionService, RentalCodeService/CheckoutService/OperationService/AuthorizationStore, AuthErrorCode, migrations V24/V25.
- 테스트: 신규 uat-round-02/uat-round-02-details Playwright, 기존 admin/user/compliance/stabilization/UAT1 기대값, KakaoOAuth/SharedAdmin/RentalApiPostgres 등 단위·DB 테스트.
- 설정 예시: `compose.yaml`, `deploy/compose/.env.example`에 선택 PC 콜백 전달. 실제 `.env`나 운영 Compose는 변경하지 않음.
- 문서: `docs/uat-round-02-spec.md`, 본 보고서, CONTRIBUTING/current-development-policy/frontend-redesign-design/ui-quality-checklist/kakao-oauth의 후속 승인 링크.

## 잔여 검증과 다음 사용자 검수

| 대상 | 상태 | 절차/완료 조건 |
|---|---|---|
| 실제 PC Kakao OAuth | BLOCKED | [콜백 설정 절차](../uat-round-02-spec.md) 후 PC Modal→인증→apex 콜백→물품 조회. 신규/기존 계정·취소·오류·재로그인, 개인 코드 발급 없음 확인 |
| 실제 모바일 Kakao/브라우저 | BLOCKED | 실휴대폰에서 현재 화면 위 Sheet, 키보드/Safe Area/회전/닫기, 실제 로그인·가입 후 물품 조회, 네 탭·프로필·코드 갱신 확인 |
| 운영 마이그레이션/삭제 정책 | BLOCKED | 승인된 별도 배포 및 백업 후 테스트 전용 계정으로 일반관리자 거부, 미반납 거부, 반납 후 삭제, 이력 보존, 동일 Kakao 새 ID 가입 확인. 실제 운영 회원 삭제 금지 |
| 물리 NFC/장치 장애 복구 | BLOCKED | 기존 수동 검수 절차로 리더기/태그/실물 대여·반납/서버 저장 후 완료 및 중복방지 확인. fixture/native 미연결 테스트가 실물 검증을 대체하지 않음 |
| 설치/재부팅/자동실행 | BLOCKED | 최신 로컬 패키지 smoke는 PASS이나 설치된 앱 교체·재부팅은 이번 범위 밖. 별도 승인 후 설치 검수 |
| 운영 새로고침 원현상 | PARTIAL | 상세 DOM 교체 재현/수정 완료. 동일 작업을 운영 브라우저에서 검색/스크롤/편집/미리보기 유지한 채 30초 이상 관찰. 별도 전체 리로드가 있으면 시각·URL·콘솔/네트워크 기록 수집 |

운영 모바일 도메인은 최신 `mobile-domain-rollout-20261210.md`의 **13:40 후속 활성화**를 기준으로 이해했다. 과거 NXDOMAIN/TLS BLOCKED를 현재 장애라고 재사용하지 않는다. 이번 작업에서는 외부 설정을 변경하거나 운영 인증 성공을 새로 검증하지 않았다. 미해결 정책 결정은 없으며 남은 것은 위 외부 적용·실기기 검증이다.

## 실행 집계와 재현 명령

| 검사 | 결과 | 근거 |
|---|---|---|
| TypeScript + 사용자/관리자 Vite build | PASS | `pnpm --dir frontend build`, `frontend/test-results/uat2-build.log` |
| 프론트엔드 단위 | PASS — 53/53 | `pnpm --dir frontend test`, `uat2-unit-final.log` |
| PostgreSQL + backend 전체 | PASS — 291/291, skip0 | `./backend/scripts/test-oauth-postgres.ps1`, `uat2-backend-verified.log`, backend/build/test-results/test/*.xml. V24/V25 실제 적용, 권한/동시성/회귀 포함 |
| HTTP 브라우저 회귀 | PASS — 68개, opt-in 성능 벤치마크1개 SKIP | `pnpm --dir frontend exec playwright test -c playwright.http.config.ts`, `uat2-http-complete.log` |
| 도메인 정책 격리 E2E | PASS — 3/3 | `playwright.domain.config.ts`, `uat2-domain.log`. 두 운영 이름의 요청을 로컬 빌드로 가로채며 운영 접속 아님 |
| 키오스크 build + host fixture | PASS — 27/27 | `playwright.kiosk-host.config.ts`, `uat2-kiosk.log`. 무스크롤/많은 목록/반납상태/응답 유실/권한 경계 |
| Windows 호스트 단위 | PASS — 22/22 | `npm --prefix kiosk/windows test`, `uat2-windows-unit.log` |
| Windows 로컬 패키지 및 실제 실행 | PASS — package + smoke | `npm --prefix kiosk/windows run package` 및 `run test:smoke`, `uat2-native-package.log`, `uat2-native-smoke.log`. 격리 프로필/시험 비밀값, native IPC 종료·보안 격리·미설정 상태 |

로컬 로그 이름은 모두 `frontend/test-results/` 아래다. 정상 Vite 개발 안내, NODE의 NO_COLOR/FORCE_COLOR 환경 경고, Java deprecated/unchecked 빌드 경고는 존재한다. 이를 기능 오류로 숨기거나 ‘모든 콘솔 경고 없음’이라고 주장하지 않는다. CI용 대규모 벤치마크 opt-in 항목은 이번 실행에서 별도 제외될 수 있으며, 이전 S01 성능 수치를 새 측정값으로 재사용하지 않는다.

후속 배포 시 V24/V25와 API/웹을 함께 적용해야 한다. 논리 삭제/재가입 데이터가 생성된 뒤에는 삭제 필터가 없는 이전 API로 단순 롤백하지 않는다. 삭제/이력 데이터를 제거하거나 UNIQUE를 되돌리는 임의 down migration 없이, 쓰기 중지와 전진 수정 또는 사전 검증한 복구 계획을 사용한다.

## 서버 적용 후속 — 2026-12-10

후속 사용자 승인으로 API·웹 및 V24/V25를 서버에 적용했다. 실제 양쪽 도메인 카카오 진입/콜백 선택은 PASS, 실제 계정 인증 완료는 여전히 미검증이다. [서버 적용 기록](uat-round-02-deployment-20261210.md)을 참조한다. 위 본문은 로컬 구현 완료 시점의 이력이다.

# TagBack UAT Round 01 수정 및 검증

2026-12-07 (Asia/Seoul). 작업 폴더 `C:/Projects/tagback`, 브랜치 `codex/refined-eco-v1.3`. 시작 HEAD `4e03f81c8678dfa8a96e9635fd70dbd57cdbf8f7`; 안정화 기준 `75eb7e7`은 이 HEAD의 조상이다. 이번 보고서와 소스는 함께 로컬 커밋한다. 원격 병합/푸시/운영 배포/설치 앱 교체는 수행하지 않았다. 미추적 `docs/design/`과 기존 감사 이력은 보존했다.

## 결과와 상태

로컬 UI·기능 수정은 검증했으며 **운영 적용 준비 상태는 PARTIAL**이다. 모바일 도메인의 DNS가 없고 카카오 콘솔/운영 Origin·callback 전환을 아직 수행하지 않았다. 실제 카카오 인증, 실휴대폰, 물리 NFC 거래, UAT 버전 설치/재부팅은 완료로 처리하지 않는다.

FIXED/PASS는 아래 명시한 로컬 렌더·fixture/격리 API 범위의 결과다. 외부 실환경 결과와 혼동하지 않는다.

| ID | 상태 | 변경·검증 결과 |
|---|---|---|
| UAT-01 | FIXED (로컬), PARTIAL (실기기 인수) | 화면 높이 기반 실제 레이아웃. 시작/코드/인식/상태/확정/완료/오류/취소 및 관리자 인증·시스템·리더 테스트·태그/재인증 dialog 검사. 1920×1080,1366×768,1280×720,800×1280. 목록 20개·100자 이름·2/4개 페이지. 내부 overflow와 버튼 경계 검사. Windows 격리 패키지 실행도 확인 |
| UAT-02 | FIXED, 실카카오 BLOCKED | 로그인 시작 next·신규 등록/기존 계정 완료를 물품 조회로 통일. 취소/실패·응답 유실 재확인 보존 |
| UAT-03 | FIXED | 내 대여의 이력 바로가기 제거, 하단 이용 이력 유지 |
| UAT-04 | FIXED | 2행 요약, 아이콘/명칭 gap8px, 같은 크기·중앙 정렬·브랜드/위험 토큰. 320/390/430/844 폭 렌더·좌표 및1000건 네 자리 수량 검증 |
| UAT-05 | FIXED (검수 범위) | 역할별 카드 보존, 표면·테두리·라운드 정리. 추가 발견한 이미지64px/그리드40px 충돌을 1023px 이하에서 수정. 상세·이력·코드·계정·빈/오류 회귀 확인 |
| UAT-06 | FIXED | 물품 조회/내 대여/이용 이력/이용 코드 4탭, 상단 내 계정 유지. 목록 상단 중복 코드 버튼 제거. 상세의 문맥상 코드 접근은 유지하며 동일 통합 코드로 연결 |
| UAT-07 | PARTIAL | m 도메인 코드/QR/빌드 옵션 준비. 실제 DNS NXDOMAIN, HTTPS 활성화 미수행 |
| UAT-08 | PARTIAL | 기기 기반 대상 선정, 경로 보존/루프 방지/기존 세션 예외/새 OAuth 호스트 일치 구현. 활성화 옵션은 기본 disabled. 외부 전환은 별도 절차 |
| UAT-09 | PASS | PC 공개 조회·검색·필터·상세만 유지. 폭을 줄여도 개인 API/탭을 열지 않음 |
| UAT-10 | FIXED, 실제 QR 접속 BLOCKED | PC 자동 팝업·재열기, 실제 m URL QR. 렌더된 QR을 해독해 주소 일치 확인. 기존 배너 제거; DNS 준비 전 QR의 실제 접속은 불가 |
| UAT-11 | FIXED | 체크 시각+7일 저장, 일반 닫기 방문 중 재노출 억제, 만료/재열기/Tab 순환/Escape/포커스 복귀/스크롤 잠금 검사 |
| UAT-12 | PASS (격리 DB 등록), 공개 표시 N/A | 20종×1개 공식 POST 등록, 재실행 루프 후20개 유지, 모두 TAG_PENDING/이미지없음/NFC0. 관리자20개·플레이스홀더 확인. 공개 API는 기존 정책대로0개. 운영 DB 등록은 하지 않음 |

## 원인과 수정 범위

- 키오스크: Refined Eco의 큰 고정 높이 규칙이 설치형 레이아웃을 덮어썼다. 테마 뒤에 viewport 규칙을 적용해 실제 헤더·본문·카드·이미지·간격을 배분했다. 낮은 가로 화면에서는 코드 입력과 키패드를 좌우로 배치해 **키패드64px 터치 높이**를 보존한다. 콘텐츠를 숨겨 무스크롤로 보이게 하지 않았다. 기존 로고의 투명 여백 크롭/스크린리더 전용 제목만 overflow 검사에서 제외한다.
- 태그: 한 번에100개를 표시하던 목록을 서버 페이지로 제한했다. 긴 이름을 잘라내지 않고 줄바꿈한다. 선택 후 목록을 물품 확인 단계로 전환해 두 영역이 서로 폭을 줄이지 않도록 했다. ‘목록으로’는 검색/페이지 상태를 유지한다. 재인증·응답 유실 잠금·동일 요청 재사용은 그대로다.
- 모바일: 공통 대여/이력 카드의 64px 이미지에 이전40px 열이 남아 텍스트와 겹쳤다. 같은 원인의 두 화면을 공통 규칙으로 수정했다. 집계/상태 모델은 바꾸지 않았다. 844px 회전에서도 별도로 검증했다.
- PC: 일반 안내 배너를 native dialog로 바꾸되 명시적인 Tab 순환도 추가했다. sessionStorage만으로7일 만료를 영구 억제하지 않도록 만료 기록을 제거한다. QR은 정적 SVG로 생성해 런타임 의존성을 추가하지 않았다.
- 도메인: __Host 쿠키의 호스트 경계를 유지한다. 유효한 apex 세션은 강제 이동하지 않고, 새 로그인 시 m으로 이동한다. Origin/권한/TLS를 약화하는 우회는 없다. 구체적인 전환 예외·설정값은 [도메인 절차](uat-round-01-domain-setup.md)에 있다.

[승인 변경 명세](../uat-round-01-spec.md)가 이번에 바뀐 화면 규격을 정의한다. 전달 패키지의 이전 탭·상단 코드 버튼·수동 PC 안내 규칙은 이 범위에서만 대체된다. 그 외 승인 이미지·에셋·기능 범위는 보존한다.

## 수정 전후 및 실제 렌더 근거

스크린샷은 로컬 `frontend/test-results/uat-round-01/`에 보존한다. before는 이번 코드 변경 전 보존한 안정화/설치 실행의 실제 캡처다. 모든 before를 이번 작업에서 새로 재현한 것은 아니다. fixture 이미지에 보이는 이름/날짜/수량은 테스트 데이터다.

| 화면 | 수정 전 | 수정 후 | 확인 |
|---|---|---|---|
| 키오스크 시작1920 | [before](../../frontend/test-results/uat-round-01/before/KS-01.png) | [after](../../frontend/test-results/uat-round-01/after/KS-01.png) | 에셋/색 유지, 하단 조작 영역 표시 |
| 설치 Windows 시작 | [before](../../frontend/test-results/uat-round-01/before/kiosk-installed-start.png) | [after](../../frontend/test-results/uat-round-01/after/windows-native.png) | 실제 Electron 캡처2880×1800, 격리 프로필·미설정 상태 |
| 내 대여390 | [before](../../frontend/test-results/uat-round-01/before/UM-06.png) | [after](../../frontend/test-results/uat-round-01/after/UM-rentals-390.png) | 요약2행/이미지·문구 겹침 해소 |
| 이용 이력390 | [before](../../frontend/test-results/uat-round-01/before/UM-08.png) | [after](../../frontend/test-results/uat-round-01/after/UM-history.png) | 공통 이미지 열 정합성 |
| 코드/계정390 | [before 코드](../../frontend/test-results/uat-round-01/before/UM-05.png) | [코드](../../frontend/test-results/uat-round-01/after/UM-code.png), [계정](../../frontend/test-results/uat-round-01/after/UM-account.png) | 역할별 카드/새 탐색 유지 |
| PC 안내1440 | [before](../../frontend/test-results/uat-round-01/before/UP-03.png) | [after](../../frontend/test-results/uat-round-01/after/UP-guide.png) | URL·QR·숨김·닫기·재열기 |
| 관리자 태그 확인 | [before](../../frontend/test-results/uat-round-01/before/KA-05.png) | [확인](../../frontend/test-results/uat-round-01/after/KA-many-1920.png), [응답 유실1280](../../frontend/test-results/uat-round-01/after/KA-pending-1280.png) | 많은 목록/저장 유실·재인증 버튼 보존 |
| 실제 API20개 | 신규 테스트 | [관리자](../../frontend/test-results/uat-round-01/after/live-20-admin.png), [공개 제외](../../frontend/test-results/uat-round-01/after/live-20-mobile.png) | 가짜 태그·AVAILABLE 조작 없음 |

KS-01~KS-15, KA-01~KA-08 중 테스트가 생성한 대표 상태 파일은 after 디렉터리에 있다. 기존60개 설계 단위의 회귀 렌더는 `frontend/test-results/stabilization/after/`와 기존 [매핑](stabilization-screen-matrix.md)을 참조한다. 이전 매핑을 UAT 전수 실기기 PASS로 덮어쓰지 않는다. 독립 시안이 없는 카드/상태는 화면 명세와 디자인 토큰을 기준으로 검수했다. 픽셀 일치율을 주장하지 않는다.

## 테스트 결과

| 검사 | 결과 | 범위/한계 |
|---|---|---|
| 웹 TypeScript/Vite build | PASS | 현재 소스, 배포는 별도 |
| 프론트 단위 | 53 PASS | 호스트/HTTP/NFC/관리자 조회 및 기기/도메인 정책 |
| HTTP E2E 전체 | 59 PASS,1 SKIP | 사용자/관리자, F01~F09, S03, 이미지2 MB, 응답 유실/회전. SKIP은 명시 실행형 S01 성능 벤치마크 |
| UAT 전용 웹 추가 재검수 | 3 PASS | 팝업/카드 좌표/최종 캡처 재검증2개 + 신규1000건 수량 검증1개 |
| 설치형 호스트 E2E | 27 PASS | 네 해상도, 거래/태그 fixture. 모든 실물 장치 조합을 의미하지 않음 |
| 브라우저 NFC 브리지 E2E | 17 PASS | 실제 NFC 하드웨어 아님 |
| 도메인 브라우저 E2E | 3 PASS | 두 호스트 요청을 로컬 빌드로 가로채는 격리 검증, 외부 DNS/쿠키 종단 시험 아님 |
| 백엔드 격리 PostgreSQL 전체 | 284 PASS,0 SKIP | OAuth·권한·이미지·NFC·대여/반납 데이터 무결성 회귀 |
| 실제 API 테스트 물품 | 1 PASS | 독립 PostgreSQL, 공식 등록, 2회 중복 방지 확인 |
| Windows 단위 | 22 PASS | 네이티브 권한 경계/암호화/저널/재시도 |
| Windows 패키징/실행 smoke | PASS | 새 패키지 디렉터리 실행, 설치 운영 프로필 변경 없음 |
| Windows upgrade/recovery smoke | PASS | fixture HTTPS, 격리 프로필, 재시작·동일 요청 복구. 실제 설치 업그레이드 아님 |

재검증 중 발견해 수정한 사항: 오래된 로그인 목적지/바로가기 기대값, dialog Tab 포커스 이탈, 작은 화면의 태그 재인증 dialog 높이, 긴 목록과 상세를 동시에 배치한 넘침, 회전폭844px의 이미지 열 불일치. 테스트 실패를 숨기거나 요구사항을 낮춰 통과시키지 않았다. 임시 테스트 동시 빌드 중 Vite 파일 감시 EBUSY는 격리 순차 재실행으로 검증했다.

## 테스트 물품 재현·정리

총20개: 보조배터리, HDMI 케이블, USB-C 케이블, 멀티탭, 발표 리모컨, 우산, 웹캠, 삼각대, 노트북 거치대, USB 허브, 마우스, 키보드, 충전기, 랜 케이블, 계산기, 줄자, 손전등, 스테이플러, 헤드셋, DP 케이블. 각각1개이며 이름은 `[UAT01] NN 종류명`이다. 등록 결과 ID/상태는 [로컬 manifest](../../frontend/test-results/uat-round-01/test-items.json)에 기록했다.

```powershell
Set-Location C:/Projects/tagback
pwsh -NoProfile -File backend/scripts/test-uat-round-01.ps1
```

Docker/Java21/pnpm 및 설치된 프로젝트 의존성이 필요하다. 전용 포트55447(DB),18087(API),5187(HTTPS웹)가 사용 중이면 중단한다. 매번 임의 이름 `tagback-uat-round-01-*` 컨테이너/빈 DB를 생성한다. 분류 등록 API가 없으므로 **이 빈 시험 DB에만** 이름20종 taxonomy fixture를 넣고, 개별 물품은 관리자 로그인 후 공식 POST API로 등록한다. DB 이름/컨테이너 접두어를 검증하며 외부 운영 주소 입력 옵션은 제공하지 않는다.

같은 DB에서 등록 루프를 두 번 실행해 기존 이름은 재사용한다. 공식 등록 API 자체에 없는 멱등성을 있다고 주장하지 않는다. 한 시험자가 순차 실행하는 스크립트이며 동시에 두 개를 실행하지 않는다. 운영에 실행하거나 이름만으로 운영 물품을 정리하지 않는다.

기본 실행은 검증 후 API 프로세스와 **해당 시험 컨테이너만** 종료하며 DB가 자동 제거된다. 현재 운영 목록에20개가 남아 있다는 의미가 아니다. 사용자 직접 확인에는 `-KeepRunning`을 붙여 실행한다. 테스트가 성공하면 API/DB가 대기 상태로 남는다. 다른 PowerShell에서 다음을 실행한다.

```powershell
Set-Location C:/Projects/tagback/frontend
$env:TAGBACK_API_TARGET='http://127.0.0.1:18087'
$env:TAGBACK_HTTPS_KEY='C:/Projects/tagback/frontend/test-results/uat-round-01/localhost-key.pem'
$env:TAGBACK_HTTPS_CERT='C:/Projects/tagback/frontend/test-results/uat-round-01/localhost-cert.pem'
pnpm dev --port 5187 --strictPort
```

`https://localhost:5187/admin/login`에 시험 관리자000 / `Stabilization-only-2026!`로 로그인한다. 이 암호는 일회성 격리 DB 전용이고 운영 암호가 아니다. 로컬 자체서명 인증서는 해당 시험 브라우저에서만 확인하며 OS 전역 신뢰를 변경할 필요는 없다. 태그 대기20개·이미지 플레이스홀더를 관리자에서 확인한다. 공개 사용자 목록0개는 정상 정책이다.

종료 시 프런트 터미널 Ctrl+C, 최초 실행 터미널에서 Enter를 눌러 API/시험 DB를 제거한다. 문제 발생 시 첫 터미널이 출력한 **정확한 시험 컨테이너 이름**으로 `docker stop 이름`을 사용한다. 다른 컨테이너/볼륨이나 운영 데이터는 정리하지 않는다. 시험 로그는 `frontend/test-results/uat-round-01/live-backend*.log`다.

## 잔여 검증 및 다음 사용자 검수

1. [도메인 설정표](uat-round-01-domain-setup.md)를 담당자가 완료하고 m의 DNS/TLS/카카오 동일 호스트 인증을 실휴대폰으로 확인한다. 그 전에는 routing enabled 빌드의 운영 배포를 하지 않는다.
2. PC에서 팝업 확인/닫기/Escape/7일 숨김/재열기, 모바일에서4탭·상단 계정·회전·긴 이름을 확인한다. 실제 Safari/Chrome/iPad 특수 UA는 BLOCKED로 남는다.
3. 테스트 환경의 Windows 앱에서 실제 리더기·시험 태그로 대여/정상 및 손상반납/등록·응답 유실 복구를 수행한다. 현재 자동화는 실물 UID를 등록하지 않았다.
4. 배포 승인 후 별도 버전/설치 패키지를 확정하고 실제 설치·업그레이드·재부팅·자동 실행을 [수동 인수표](manual-acceptance-checklist.md)로 검증한다. 현재0.1.6 시험 패키지의 디렉터리 빌드는 배포용 새 버전/서명된 설치 파일이 아니다.
5. 운영에 테스트20개를 추가하려면 대상 환경/목록을 별도 승인받는다. 현재는 운영 DB·NFC·이미지·계정 데이터 변경 없음.

## 변경 파일

아래 목록은 이번 수정·검증·문서 파일이며 미추적 디자인 전달 자료는 포함하지 않는다.

- [backend/scripts/test-uat-round-01.ps1](../../backend/scripts/test-uat-round-01.ps1)
- [deploy/compose/web.Dockerfile](../../deploy/compose/web.Dockerfile)
- [docs/audit/uat-round-01-domain-setup.md](../../docs/audit/uat-round-01-domain-setup.md)
- [docs/audit/uat-round-01-fixes.md](../../docs/audit/uat-round-01-fixes.md)
- [docs/current-development-policy.md](../../docs/current-development-policy.md)
- [docs/frontend-redesign-design.md](../../docs/frontend-redesign-design.md)
- [docs/uat-round-01-spec.md](../../docs/uat-round-01-spec.md)
- [docs/ui-quality-checklist.md](../../docs/ui-quality-checklist.md)
- [frontend/playwright.domain.config.ts](../../frontend/playwright.domain.config.ts)
- [frontend/playwright.uat-round-01-live.config.ts](../../frontend/playwright.uat-round-01-live.config.ts)
- [frontend/src/assets/refined-eco/mobile-access-qr.svg](../../frontend/src/assets/refined-eco/mobile-access-qr.svg)
- [frontend/src/kiosk-main.tsx](../../frontend/src/kiosk-main.tsx)
- [frontend/src/kiosk/KioskTags.tsx](../../frontend/src/kiosk/KioskTags.tsx)
- [frontend/src/kiosk/viewport.css](../../frontend/src/kiosk/viewport.css)
- [frontend/src/main.tsx](../../frontend/src/main.tsx)
- [frontend/src/mobile/AuthFlow.tsx](../../frontend/src/mobile/AuthFlow.tsx)
- [frontend/src/mobile/MobileGuide.tsx](../../frontend/src/mobile/MobileGuide.tsx)
- [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx)
- [frontend/src/mobile/devicePolicy.ts](../../frontend/src/mobile/devicePolicy.ts)
- [frontend/src/mobile/useMobileExperience.ts](../../frontend/src/mobile/useMobileExperience.ts)
- [frontend/src/refined-eco.css](../../frontend/src/refined-eco.css)
- [frontend/tests/devicePolicy.test.ts](../../frontend/tests/devicePolicy.test.ts)
- [frontend/tests/domain-e2e/routing.spec.ts](../../frontend/tests/domain-e2e/routing.spec.ts)
- [frontend/tests/http-e2e/auth.spec.ts](../../frontend/tests/http-e2e/auth.spec.ts)
- [frontend/tests/http-e2e/refined-eco.spec.ts](../../frontend/tests/http-e2e/refined-eco.spec.ts)
- [frontend/tests/http-e2e/session-recovery.spec.ts](../../frontend/tests/http-e2e/session-recovery.spec.ts)
- [frontend/tests/http-e2e/uat-round-01.spec.ts](../../frontend/tests/http-e2e/uat-round-01.spec.ts)
- [frontend/tests/http-e2e/user-web-fixture.ts](../../frontend/tests/http-e2e/user-web-fixture.ts)
- [frontend/tests/http-e2e/user-web.spec.ts](../../frontend/tests/http-e2e/user-web.spec.ts)
- [frontend/tests/kiosk-host-e2e/admin-tags.spec.ts](../../frontend/tests/kiosk-host-e2e/admin-tags.spec.ts)
- [frontend/tests/kiosk-host-e2e/installed.spec.ts](../../frontend/tests/kiosk-host-e2e/installed.spec.ts)
- [frontend/tests/kiosk-host-e2e/stabilization.spec.ts](../../frontend/tests/kiosk-host-e2e/stabilization.spec.ts)
- [frontend/tests/kiosk-host-e2e/viewport-check.ts](../../frontend/tests/kiosk-host-e2e/viewport-check.ts)
- [frontend/tests/live-e2e/uat-round-01.spec.ts](../../frontend/tests/live-e2e/uat-round-01.spec.ts)

최종 Windows 시험 패키지 UI build hash: `c6fc4dc863e9bfc858e331ff149672ddde00bcc2a1c17a1c6c97187ecc024078`. 디렉터리 `kiosk/windows/out/TagBackKiosk-win32-x64/`, host protocol2, Java21, unsigned trial. 최종 소스로 다시 패키징한 뒤 smoke와 upgrade/recovery smoke를 재실행했다.

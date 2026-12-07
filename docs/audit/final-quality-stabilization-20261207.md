# TagBack 잔여 감사 항목 해결 및 최종 품질 안정화

작성: 2026-12-07 (Asia/Seoul). 대상 폴더 `C:/Projects/tagback`, 브랜치 `codex/refined-eco-v1.3`, 시작 커밋 `f07f175646b9e367de32b9a3ab21db41e1cd7060` + 이 보고서와 함께 기록한 후속 변경. 기존 [감사](implementation-compliance-audit.md), [F01~F09 수정](implementation-compliance-fixes.md), [요구사항 추적](requirement-traceability.md)은 역사 기록으로 보존한다.

## 결론과 적용 범위

C01~C03 정책 충돌을 최신 사용자 승인으로 해결했다. 키오스크를 장치·태그 관리 전용으로 제한했고, 이미지 입력은 정확히 2,000,000바이트로 검증한다. 관리자 중복 조회를 줄이고 반납 당시 상태를 표시했다. 실제 렌더에서 추가로 확인한 이미지 넘침, 긴 물품명 잘림, 키오스크 확인 버튼 잘림 등을 수정했다. 기존 디자인·에셋·거래 절차는 유지한다.

**로컬 수정·자동 회귀는 검증됨. 운영 배포 준비는 PARTIAL이며 출시는 아직 승인하지 않는다.** 실카카오·실물 NFC·새 Windows 패키지 설치/업그레이드·실휴대폰·브라우저별 접근성 확인은 남아 있다. 60개 설계 단위의 대표 화면을 모두 렌더·열람했지만 모든 화면 × 모든 예외 상태 조합을 검증한 것은 아니다.

상태 의미: FIXED=수정과 명시한 범위 재검증 완료, PASS=명시한 검사 통과, PARTIAL=일부 검증만 완료, OPEN=미해결, BLOCKED=환경/자료가 필요, N/A=비적용. 사용자 보류 승인이 없는 항목을 DEFERRED로 바꾸지 않았다.

## 기준 및 충돌 해결

현재 규칙은 [현재 개발·서비스 정책](../current-development-policy.md)에 통합했다. 루트/전달 패키지 AGENTS, CONTRIBUTING, README, 설계·품질·승인 이력, 로컬 결정 이력, 감사/수정 보고서, v1.3의 screen-index/screen-specs/design-system/function-scope, 실제 토큰·라우트·공통 컴포넌트·서버/호스트 계약을 대조했다.

| ID | 상태 | 결정·구현·검증 | 영향과 남은 한계 |
|---|---|---|---|
| C01 | FIXED | 최신 사용자 승인과 Refined Eco v1.3을 현행 기준으로 명시. 루트 AGENTS 및 공식 진입 문서 상단에 적용 순서 추가. 과거 Forest/Mint/PIN/SMS 규칙은 이력으로 분리. AGENTS Git 제외 확인 | 보안·데이터·NFC·협업·로컬 커밋 규칙 유지. 전달 패키지 원본과 기존 감사 판단을 소급 수정하지 않음 |
| C02 | FIXED | `KioskTags` 전용 검색/선택/현재 태그/등록 화면. 일반 관리자 웹 내장을 제거. Windows `admin-api`와 서버 KIOSK 세션 모두 조회·인증·태그에 필요한 경로만 허용. WEB 세션 CRUD 유지. 호스트 E2E, 서버 401/403·채널 분리·WEB 성공·태그 재시도 검증 | 실제 설치·실물 태그 B03/B04는 별도. 강제 비밀번호 변경은 기존 인증에 필수여서 유지. 배포 시 UI/호스트/서버 버전 조합 확인 필요 |
| C03 | FIXED | 문서·안내를 **2 MB (2,000,000바이트)**로 통일. 클라이언트 기존 제한 유지, 서버 디코딩 후 실제 크기 검사 추가. 입력 1,999,999/2,000,000 허용, 2,000,001 거부 확인 | PNG/JPEG, 2048×2048, PNG 재인코딩 및 출력 4,000,000바이트 제한 유지. API 형식·DB 스키마 변경 없음 |

정정: 기존 감사에서 서버 제한은 base64 문자열 길이 2,800,000으로만 확인되었다. 이는 디코딩 파일의 정확한 2 MB 제한과 같지 않다. 이번 N01에서 명시적 검사를 추가했다. 이전 승인 기록의 MiB 표기는 역사 문구이며 최신 정책이 우선한다.

## 개선 사항

| ID | 상태 | 분석 및 수정 | 검증·남은 범위 |
|---|---|---|---|
| S01 | FIXED (확인된 중복 조회) | 관리자 기본 물품/재고 화면이 이미 전체 물품을 조회한 뒤 `/admin/items`로 같은 집합을 재조회. 검색·필터가 없는 경우 기존 catalog를 사용. 검색/필터/태그 화면은 서버 조회 유지 | 100/1,000/5,000건 fixture 전후 측정, 페이지 후반 검색·필터·오류·세션 만료 회귀. 전체 페이지 수집·15초 갱신은 정확한 전역 집계와 기존 최신성 보존을 위해 유지. 운영 지연·동시 사용자 부하는 미측정 |
| S02 | FIXED (확인된 불필요 규칙) | 제거된 키오스크 관리자 웹 내장을 위한 전용 헤더/푸터/브랜드 CSS 5개 규칙을 제거. 태그 전용 화면의 종료 버튼만 현재 구조에 맞게 별도 적용. N03~N05의 충돌 규칙도 필요한 범위에서 해결 | 기본 CSS·과거 이름의 변수 중 실제로 사용되는 구조는 유지. 전체 CSS 삭제·이름 변경·의존성 교체 없음. 키오스크/웹 전후 캡처·회귀 통과. 미사용 여부를 입증하지 못한 레거시 규칙의 일괄 삭제는 하지 않음 |
| S03 | FIXED | `returnCondition`을 기존 관리자 응답에서 보존. 반납 완료 상세에 NORMAL=정상, DAMAGED=손상, null/누락=기록 없음 표시. 새로운 상태나 추정값 없음 | PC/모바일 각 3상태 실제 렌더·assert. 현재 물품 상태와 반납 당시 상태를 구분. API/DB 변경 없음 |

### S01 측정

로컬 Chromium, 메모리 HTTP fixture, 물품/회원/대여 각각 N건, 서버 페이지 크기100. 기본 물품 화면 진입부터 첫20행 렌더까지 측정하고 16초 대기 후 요청 누계를 기록했다. 각 조건 1회이므로 시간 차이를 일반적인 속도 개선률로 주장하지 않는다. 요청 수는 아래 4개 collection 경로만 집계하며 인증·종류·에셋 요청은 포함하지 않는다.

| 각 집합 N | 최초 요청 전→후 | 16초 누계 전→후 | 최초 렌더 ms 전→후 |
|---:|---:|---:|---:|
| 100 | 4 → 3 | 8 → 6 | 1609 → 1401 |
| 1,000 | 40 → 30 | 80 → 60 | 752 → 375 |
| 5,000 | 200 → 150 | 400 → 300 | 1179 → 578 |

집계 경로: `/api/v1/items`, `/api/v1/admin/items`, `/api/v1/admin/users`, `/api/v1/admin/rentals`. 확인된 요청 감소는 **25%**. [전 측정](../../frontend/test-results/stabilization/performance-before.json), [후 측정](../../frontend/test-results/stabilization/performance-after.json), [재현 테스트](../../frontend/tests/http-e2e/admin-performance.spec.ts). `TAGBACK_PERF_PHASE=before/after`를 설정해 실행한다. 정상 회귀에서는 이 장시간 측정 1건을 의도적으로 skip한다.

잔여 성능 판단: 전역 집계 때문에 모든 집합을 수집하는 구조와 10,000건 상한은 그대로다. 상한 이상, 느린 네트워크, 실제 서버 CPU·쿼리·동시 운영자 수에 대한 개선 필요성은 **OPEN / SUGGESTION**이다. 이번 fixture 시간으로 서버 성능이나 p95를 추정하지 않는다. 서버 집계 API 신설은 이번 승인 범위를 넘으므로 수행하지 않았다.

## 새롭게 확인한 결함 및 수정

모든 행은 수정 후 명시한 범위에서 **FIXED**. 실제 운영 또는 실물 검증까지 완료했다는 뜻은 아니다.

| ID·심각도·분류 | 대상 / 실제 → 기대 / 원인 | 수정 소스·영향 | 재현·근거·재검증 조건 |
|---|---|---|---|
| N01 HIGH · 정책 검증 | 관리자 이미지. base64 길이 검사만으로 2,000,001바이트 입력이 통과할 수 있음 → 정확한 2 MB 제한. 디코딩 크기 검사 누락 | `backend/.../controller/ItemMediaController.java`. 개별/종류 이미지 공용 경로 | 유효 PNG 뒤에 padding을 붙여 세 경계 크기를 전송. `SharedAdminIntegrationTest.imageUploadEnforcesDecimalTwoMegabyteBoundary`: 양쪽 PUT 모두 경계 이하200/초과400. C03 클라이언트 시험도 통과 |
| N02 MEDIUM · 입력 보존 | 관리자 이미지 선택 후 focus를 옮기고 15초 갱신 → 저장 전 파일 선택이 유실될 수 있음. 갱신 보호가 focus/dialog만 확인 | `AdminWeb.tsx`, `ImageSelection.tsx`. 편집 페이지 또는 dirty 이미지가 있으면 자동 갱신 보류. 수동 저장·인증 검증 유지 | 파일 선택→제목 클릭→clock16초 진행→dirty와 저장 가능 상태 유지. `stabilization.spec.ts` N02, [캡처](../../frontend/test-results/stabilization/after/N02-draft.png) |
| N03 MEDIUM · 이미지/레이아웃 | UM-02 직접 URL에서 이미지가 프레임 아래 정보와 겹침 → 모든 상세 진입에서 4:3 contain. 모바일 과거2.15비율·padding·자식 높이 조합 | `refined-eco.css`의 공통 사용자 상세 이미지 규칙. PC/모바일 상세 모두 | `/mobile/items/1`,390×844. [전](../../frontend/test-results/stabilization/before/UM-02.png) / [후](../../frontend/test-results/stabilization/after/UM-02.png). 프레임4:3, 이미지 bottom≤프레임 bottom, 실제 열람. 목록 진입/직접 URL·F05 회귀 |
| N04 MEDIUM · 긴 텍스트 | AD-03/12 모바일 긴 물품명이 다음 영역에 잘림 → 행이 내용을 수용. table용 td 높이52px가 모바일 block/grid에도 남음 | `refined-eco.css` 모바일 물품 목록 td height:auto. 물품/태그/재고 공통 목록 | 390×844 긴 이름 fixture. [전](../../frontend/test-results/stabilization/before/AD-03-M.png) / [후](../../frontend/test-results/stabilization/after/AD-03-M.png). 버튼 bottom≤셀 bottom, 전체 이름 표시·상세 접근 |
| N05 MEDIUM · 조작부 잘림 | KS-02/03,1920×1080 확인 버튼 하단이 잘림 → 버튼 전체가 화면 내 위치. 설치 CSS의 footer64px에 버튼64px+padding이 들어감 | `kiosk/installed.css` footer height:auto. 작은 창 최소64px 유지 | [전](../../frontend/test-results/stabilization/before/N05-code-footer.png) / [후](../../frontend/test-results/stabilization/after/KS-02.png). 기존 부모 경계 검사에 실제 자식 버튼 경계 검사를 추가. 1280×720/1366×768/1920×1080 전체 여정 통과 |
| N06 LOW · 입력 정렬 | KA-01 관리자 번호·비밀번호 입력 폭이 다름 → 같은 폼 내 동일 폭. 과거 password 선택자와 cascade 충돌 | `refined-eco.css` 현재 ka-auth input width100%. 인증 로직 영향 없음 | [전](../../frontend/test-results/stabilization/before/KA01-inputs.png) / [후](../../frontend/test-results/stabilization/after/KA-01.png). 양 입력 bounding width 차이≤1px, 실제 native 인증 폼도 열람 |

N03/N04/N05는 스크린샷과 추가 기하 검사로 확인했다. 브라우저 전체 `scrollWidth` 또는 부모 영역만 보는 기존 검사가 놓칠 수 있어, 내용/이미지/버튼 자체의 경계를 추가로 검사했다. 주관적인 배경 크롭·카드 분위기·문구 취향 변경은 하지 않았다.

## 화면·시각 검수

[60개 설계 단위 추적표](stabilization-screen-matrix.md)에 ID별 실제 경로/상태, 승인 자료, 크기, 캡처, 확인 범위와 남은 사항을 기록했다. 설계 단위는 새 라우트 수가 아니다. KS-05/06은 한 확인 화면의 물품/확정 동작, KS-09/10은 물품/상태 선택, KA-02/03/04는 시스템 화면과 카드 동작으로 매핑한다.

- 기준 크기: 사용자 PC1440×900, 모바일390×844, 관리자 PC1440×900/모바일390×844, 키오스크1920×1080.
- 회귀에서 320/360/390/768/1023/1024/1440 등 웹 폭, 휴대폰844×390 회전, 키오스크1280×720/1366×768/800×1280도 검사. 모든60단위를 모든 크기에서 검사한 것은 아니다.
- 제공 승인 이미지와 렌더를 직접 열람했다. 개별 이미지 없는 화면은 screen-specs와 디자인 시스템을 기준으로 검토. 승인 시안의 예시 수량·물품 사진·QR/알림·상태 개수는 실제 API나 명세를 대체하지 않는다. 픽셀 일치율은 산출하지 않았다.
- 독립 상세·모달·선택/비활성·오류·읽기 전용 안내·계정·상태 변경·메뉴는 추가 캡처와 기존 회귀로 검증. 캡처가 viewport만 담는 내부 스크롤 화면은 아래 내용이 존재하지 않는다는 뜻이 아니다. 전체 내용 접근/스크롤은 기능 회귀에서 따로 확인했다.
- 모든 색조합 AA, 모든 긴 문구/대량 데이터/오류 조합, 모든 browser zoom/스크린리더는 미검증. B05/B06을 PASS로 바꾸지 않는다.

비교 자료: [C02 변경 전](../../frontend/test-results/stabilization/before/C02-kiosk.png) / [태그 전용 후](../../frontend/test-results/stabilization/after/KA-05.png), [C03 전](../../frontend/test-results/stabilization/before/C03-upload.png) / [후](../../frontend/test-results/stabilization/after/AD-04-PC.png), [S03 전](../../frontend/test-results/stabilization/before/S03-history.png) / [손상 상태 후](../../frontend/test-results/stabilization/after/S03-DAMAGED-PC.png).

변경 전 C02/C03/S03은 Vite의 읽기 전용 load override로 **f07f175 소스**를 렌더했다. 현재 작업 트리 파일을 되돌리지 않았고 fixture 데이터만 사용했다. 전후 데이터가 다른 S03 비교는 행의 추가를 보여주며 픽셀 diff가 아니다. N03~N06은 실제 결함 발견 시점의 캡처를 수정 전으로 보존했다. 증거 이미지는 로컬 Git 제외 `frontend/test-results/stabilization/`에 있으며 원격 저장소만 복제하면 별도 전달이 필요하다.

## 검증 결과

| 검사 | 결과 / 근거 | 검증 경계 |
|---|---|---|
| 웹 production build + TypeScript | PASS, `pnpm build` | 마지막 공용 UI 변경까지 빌드. 키오스크 최종 build도 TS 전체 검사 수행 |
| frontend 단위 | 40 PASS | HTTP/auth/code/호스트/proof/전체 페이지 오류 |
| HTTP E2E 전체 | 55 PASS, 성능1 skip + 후속 stabilization9 PASS | 후속9건 중 기존7 재검증 및 신규2. 총 고유 기능57건. F01~F09 관련 기존 검사 포함 |
| kiosk host E2E | 22 PASS | Windows/Android host fixture, standalone 번들, 재전송·잠금·NFC 등록·크기·footer 자식 경계 |
| NFC bridge 브라우저 | 17 PASS | mock bridge 통신, 중복/실패/뒤로/취소/시간초과 |
| Windows Node 단위 | 22 PASS | allowlist, HTTPS, DPAPI 새 프로세스 복호화, journal·재시작·정확한 replay |
| backend 전체 격리 PostgreSQL | 284 PASS, failures/errors/skipped0 | UUID 전용 컨테이너3개. C02 권한·WEB 유지·C03 양 이미지 경계 포함. 기존 대여/반납 원자성 테스트 유지 |
| Java reader bridge | 17 PASS, failures/errors/skipped0 | 실물 reader 접촉 없음 |
| 실 API + browser + 격리 DB | 1 PASS | [실행 스크립트](../../backend/scripts/test-stabilization-live.ps1), [E2E](../../frontend/tests/live-e2e/stabilization.spec.ts). 관리자 로그인/생성·이미지·수정·삭제, KIOSK403·조회200, 시험 세션 모바일 코드 발급/재조회. OAuth는 미검증 |
| 실제 Windows Electron 실행 | PASS (좁은 범위) | 설치0.1.5 **복사본**+현재UI, 빈 시험 profile,1920×1080. offline 시작·관리자 trigger·인증 폼. [정보](../../frontend/test-results/stabilization/after/native-result.json), [실제 캡처](../../frontend/test-results/stabilization/after/native-admin-auth.png) |
| 기준 커밋 비교 캡처 | 2 PASS | C02/C03/S03 변경 전 재현, 작업 소스 무변경 |

로그: [HTTP](../../frontend/test-results/stabilization/http-all.log), [추가 화면](../../frontend/test-results/stabilization/web-visual.log), [host](../../frontend/test-results/stabilization/kiosk-host.log), [bridge](../../frontend/test-results/stabilization/bridge.log), [Windows](../../frontend/test-results/stabilization/windows-unit.log), [backend](../../frontend/test-results/stabilization/backend-tests.log), [reader](../../frontend/test-results/stabilization/reader-unit.log), [실 API](../../frontend/test-results/stabilization/live-run.log), [native](../../frontend/test-results/stabilization/native.log).

검증 중 처음에는 Docker 엔진 중지로 시작 실패했으나 로컬 Docker를 실행한 후 격리 테스트가 통과했다. 캡처 하네스의 잘못된 selector/동시 포트 사용, 시험 서버 hash-key 누락을 보정해 재실행했다. N05는 새 자식 경계 검사에서 실제 실패를 확인한 뒤 CSS를 수정했다. 최종 결과와 초기 실패를 혼동하지 않는다. Java deprecated/unchecked/JVM CDS, Node 색 출력 환경 경고는 있었으며 빌드 실패로 분류하지 않았다.

### F01~F09 유지 확인

| 항목 | 최신 상태·회귀 |
|---|---|
| F01 | FIXED 유지. 모바일 회전에서도 개인 경로·코드 발급 수 유지 |
| F02/F03 | FIXED 유지. 빈/필터 없음/서버 오류 구분, 직접 상세·닫기·목록 복귀 |
| F04 | FIXED 유지. 생성/수정 이미지 미리보기·저장, 실패 시 이미지 단독 재시도·중복 생성 방지. 실 API 생성+이미지 추가 검증 |
| F05 | FIXED 유지. 관리자 상세4:3/radius12/contain. 사용자 직접 URL의 별도 결함 N03도 해결 |
| F06 | FIXED 유지. 모바일 메뉴 focus/Tab/Escape/복귀 |
| F07 | FIXED 유지. 시스템 카드1920/1366/1280/800 읽기·배치 |
| F08 | FIXED 유지. 관리자 PC/모바일 profile 및 제목 크기 |
| F09 | FIXED 유지. 개별/종류 이미지 삭제 확인·각각의 API·fallback·중복 요청 방지 |

## B01~B06 재평가 및 수동 확인

| ID | 현재 상태 | 이번 확보 / 아직 필요한 확인 |
|---|---|---|
| B01 | BLOCKED | OAuth fixture·backend 계약은 회귀. 실제 카카오 계정 동의/취소/신규·기존 사용자 왕복, 실제 redirect/cookie 필요 |
| B02 | PARTIAL | 실 API/HTTPS/browser/DB의 관리자 CRUD·이미지·키오스크 권한·시험 세션 이용 코드 확보. 운영 API 및 실제 OAuth부터 대여/반납까지의 종단 여정 미검증 |
| B03 | BLOCKED | 서명/proof·재전송·상태·단절 fixture/격리DB 검증. 실물 reader/태그 등록·교체·반납은 미수행 |
| B04 | PARTIAL | 실제0.1.5 복사본+현재UI 실행. 저장소0.1.6 호스트를 포함한 새 패키지 설치·업그레이드·자동 실행 미검증. 설치 원본은 변경하지 않음 |
| B05 | PARTIAL | 반응형·키보드·기존 확대 글자/CSS 확대·일부 대비 회귀. 실휴대폰 키보드/안전영역, 실제 브라우저 메뉴 zoom, Safari/Firefox, 스크린리더·전체AA 미검증 |
| B06 | PARTIAL | 60/60 대표 렌더 캡처·열람·명세 매핑 완료. 모든 화면의 모든 예외/기기/데이터 조합 수동 비교는 미완료 |

다음은 **미완료 체크리스트**다. 시험용 계정·물품·태그와 담당자를 지정하고 결과/기기/시간/증거를 남긴 후 상태를 바꾼다.

- [ ] 카카오: 동의/취소/실패/재시도/신규 프로필/기존 가입자/다른 계정/세션 만료. PC 개인 기능 미노출과 모바일 원래 목적지 복귀 확인.
- [ ] 운영과 분리된 실제 API 환경: 사진2 MB 이하/정확히/초과, 이미지 삭제fallback, 관리자 검색 후반 페이지·권한/만료, 거래 후 코드 갱신·대여/반납 내역 일치. 서버 로그/DB 결과로 교차 확인.
- [ ] 실물 NFC: 리더기 분리/재연결/오인식/미등록·중복 태그, 등록/교체/이미 연결된 UID, 대여 중 교체 거부, NORMAL/DAMAGED 반납. 실제 시험 태그 변경은 담당 승인 후 수행.
- [ ] 불확실 거래: 저장 직후 통신 단절/앱 재시작/재인증→동일 operation/proof 재확인, 중복행 없음, 미확인 상태에서 종료·새 거래 불가.
- [ ] Windows: 현재 호스트+UI의 패키징 해시/프로토콜, 설치/업그레이드/재부팅/자동 실행, 기존 암호화 journal·설정 보존, 잘못된 TLS/서버 주소 거부, 복구/rollback. 이번에는 설치 실행하지 않음.
- [ ] iOS Safari/Android Chrome 실휴대폰: 카카오 외부 왕복, 소프트 키보드, 회전/뒤로가기, 이미지 선택, 하단 메뉴/안전영역. PC Chrome/Edge/Firefox 실제 100/125/150/200% 메뉴 zoom 및 키보드·스크린리더 확인.
- [ ] 모든 상태 조합: 데이터없음/검색없음/로딩/오류/장문/이미지 실패/비활성/요청 중/만료/권한, 각 화면의 아직 캡처하지 않은 조합. 전체 대비 측정.
- [ ] 실제 규모: 예상 데이터량·동시 관리자 수·네트워크 지연에서 15초 갱신 요청 수/쿼리 시간/p95·오류율 측정. 집계 API 또는 pagination 구조 변경 필요성 별도 결정.

## 변경 파일 및 전달

| 파일군 | 변경 근거 |
|---|---|
| `docs/current-development-policy.md`, CONTRIBUTING, README, 설계/품질/승인/구현 진입 문서, 로컬 AGENTS | C01~C03 최신 적용 기준. 과거 이력 유지 |
| `backend/.../SessionAuthenticationInterceptor.java`, `kiosk/windows/src/transport.cjs` | C02 서버·호스트 KIOSK 권한 범위 |
| `frontend/src/kiosk/KioskAdminShell.tsx`, `KioskTags.tsx` | C02 태그 전용 화면, 기존 trigger/auth/미확인 잠금 유지 |
| `backend/.../ItemMediaController.java`, `frontend/src/admin/ImageSelection.tsx` | C03/N01 크기 검증·2 MB 안내, N02 dirty 표시 |
| `frontend/src/admin/AdminWeb.tsx`, `adminQueries.ts` | S01 기본 목록 중복 요청 제거·N02 갱신 보호·S03 반납 상태 |
| `frontend/src/refined-eco.css`, `frontend/src/kiosk/installed.css` | S02·N03~N06의 제한된 규칙 조정, 태그 화면 기기별 크기 |
| `SharedAdminIntegrationTest.java`, Windows admin/transport tests | 정책 경계·권한·WEB 유지·파일 경계 검증 |
| HTTP admin-search/admin-performance/stabilization, kiosk-host admin-tags/installed/stabilization tests | 성능 측정, 실제 캡처, 신규 결함/기존 흐름 회귀. 기본 목록 중복 요청 제거에 맞춰 search 오류 시험은 실제 검색을 수행 |
| live config/test 및 `backend/scripts/test-stabilization-live.ps1` | 재실행 가능한 격리 HTTPS+실 API 시험 |
| 이 보고서·60화면 표, 기존 보고서 상단 후속 링크 | 이력 보존·새 결과 분리 |

시작부터 존재한 미추적 `docs/design/`은 사용자 전달 자료로 보존하며 이번 커밋에 임의 포함하지 않는다. AGENTS·비밀 설정·테스트 증거·아카이브의 Git 제외를 유지한다. DB 스키마, 운영 데이터, 실제 태그, 설치 원본, 원격 브랜치·배포는 변경하지 않았다.

권장 후속 순서: B01/B03 실제 여정 → B04 패키지/재시작 복구 → B05 실기기·접근성 → 규모 측정 및 B06 남은 상태 조합. 이 결과를 검토하고 배포 대상 버전과 수동 검증 담당을 확정한 뒤 배포 여부를 결정한다.

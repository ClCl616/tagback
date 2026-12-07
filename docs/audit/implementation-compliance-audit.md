> 2026-12-07 후속: [잔여 항목 해결·최종 안정화 보고서](final-quality-stabilization-20261207.md). 아래 감사·F01~F09 수정 이력은 보존합니다.

# TagBack Refined Eco v1.3 구현 정밀 감사

> **2026-12-04 수정 후 갱신:** F01~F09는 **FIXED**, C01~C03 및 S01~S03는 **OPEN**, B01~B06은 **BLOCKED**. [수정·재검증 보고서](implementation-compliance-fixes.md)에 변경 파일·재현 조건·전후 캡처·회귀 결과를 기록했다. 아래 최초 감사 결과는 43aa21c 시점의 이력이며 현재 미해결 결함 목록과 구분한다. DEFERRED로 임의 전환한 항목은 없다.


감사일: **2026-12-04 (Asia/Seoul)**. 대상: `C:/Projects/tagback`, `codex/refined-eco-v1.3`, **43aa21cfca45a3d493475e5912d383b5805b6e48**. 시작 시 추적 소스 변경 없음, 사용자 제공 `docs/design/`만 미추적. 단일 worktree를 확인했으며 비활성 아카이브는 개발·검증 대상으로 사용하지 않았다.

## 판정과 검토 순서

**전면 재디자인은 필요하지 않다. 다만 전체 준수 PASS를 부여할 수 없다.** 정상 거래·권한 회귀는 통과했지만 모바일 회전, 필터와 상세 상태의 조합, 이미지 작업에서 명세 미충족을 확인했다. 본 감사는 구현을 수정하지 않았다.

| 구분 | 결과 |
|---|---|
| 확인된 결함 | HIGH 2건, MEDIUM 6건, LOW 1건 — F01~F09 |
| 명세 충돌/정책 결정 | C01~C03. 충돌을 기능 삭제·API 변경의 승인으로 해석하지 않음 |
| 추가 제안 | S01~S03. 명세 위반 결함과 별도 |
| CRITICAL | 확인한 범위에서 발견하지 않음. 모든 환경의 보안 무결함 보증은 아님 |
| 검증 결과 | 웹/전용 키오스크 빌드, frontend 단위 40, 웹 fixture 38, bridge fixture 17, host fixture 18, Windows 단위 21, 격리 DB backend 282 통과 |
| 추가 감사 재현 | 10개 검사 통과. **결함이 재현됨을 확인하는 assertion도 포함하므로 제품 품질 PASS 10건이 아님** |
| 네이티브 | 설치된 0.1.5 호스트의 임시 복사본 + 현재 UI + 빈 시험 프로필, Electron 실제 실행. 시작/장애·관리자 인증 폼만 확인 |
| 남은 검증 | 실제 카카오 제공자 왕복, 브라우저↔실제 API 종단 흐름, 실제 NFC·키오스크 정상 거래, 현재 0.1.6 전체 설치 패키지, 실휴대폰·스크린리더·모든 상태의 수동 시각 확인 |

수정 권장 순서: **F01/F03 → C02 기능 범위 결정 → F04/F05/F09 → F06/F07 → F02/F08 → S 항목**. 각 수정은 별도 범위를 승인받은 뒤 진행한다. 거래·권한 계약 변경은 이 보고서로 승인되지 않는다.

관련 산출물:

- [화면 요구사항 및 공통 계약 추적표](requirement-traceability.md): 60개 설계 단위의 원문 요구사항, 상태와 근거.
- [화면·상태 커버리지](state-coverage.md): 정상·예외·비적용·미검증 구분.
- [문서와 증거 인덱스](evidence-index.md): 적용 문서의 Git 시점, 캡처·메트릭·테스트 목록과 해시.

## 기준과 충돌 관리

현재 사용자 요청 및 `CONTRIBUTING.md` 최상단의 2026-12-03 전환 선언을 적용한다. v1.3 패키지 README의 순서는 **승인된 기능·보안·기존 동작 → v1.3 명세/토큰 → 최신 시안 → 과거 시안**이다. 시안의 샘플 인물·수량·사진·알림·QR을 구현 요구로 취급하지 않는다.

| 자료 | 적용 범위·최신성 판단 |
|---|---|
| 루트 AGENTS.md | 로컬 제외. 단일 폴더·보안·증거 규칙 적용. Forest Gallery 최우선 시각 규칙은 C01 |
| CONTRIBUTING.md, frontend README, 현 설계/체크리스트/승인 이력 | 2026-12-03 v1.3 전환 선언이 이전 시각 규칙을 명시적으로 대체 |
| docs/design/tagback-refined-eco-v1.3 | 2026-12-03 승인 전달본. 미추적 원본 보존. 하위 AGENTS, function-scope, screen-specs/index, design-system, tokens, current 이미지, checklist/verification-gaps 적용 |
| docs/refined-eco-implementation.md | 구현자의 결과·예외 기록. 준수 증명으로 그대로 수용하지 않고 재검증 |
| docs/kakao-oauth.md | 카카오 가입/세션 계약 적용. 공통 관리자 설명은 이후 개인 관리자 결정으로 대체 |
| docs/approved-ui-20261127.md | 자동 코드·개인 관리자·이미지·권한의 후속 결정 적용. 과거 민트/Forest 시각 규칙 및 코드 우선 반납은 폐기 |
| item-api, checkout, return, rental-status, search-filter, host/reader 계약 | API·상태·원자성·재시도 적용. 문서 내 과거 SMS 프로필/미연동 설명은 최신 소스와 후속 결정 대조 |
| shared-admin-kiosk-tags, pin-auth, admin-nfc, decisions, 과거 통합 결과 | 역사/변경 원인 추적용. 공통 비밀번호·SMS/PIN·과거 mock 상태를 현행 요구로 적용하지 않음 |
| docs/frontend-redesign.local.md | 통합 전 폴더·당시 미커밋은 역사. 현재 Git 상태의 증거가 아님 |
| design/approved/forest-gallery-v1.1 | 이전 승인 인덱스·서비스 명세 비교. v1.3에 없는 기능/시각을 자동 복구하지 않음 |

### C01 — 시각 기준과 감사 중 수정 지침의 충돌

**현재 수정 상태: OPEN** — 상충하는 규칙/범위는 별도 결정 필요.

- **상태 CONFLICT / LOW / 문서 관리**, 전체 서비스.
- 루트 AGENTS의 Forest Gallery 최우선 규칙과 공식 지침의 v1.3 전환 선언이 다르다. 패키지 검수 프롬프트는 결함 수정까지 지시하지만 이번 사용자는 감사만 허용했다.
- 이번 감사는 현재 사용자 지시에 따라 v1.3을 검수하며 구현 수정은 하지 않았다. 공식 규칙을 임의로 재작성하지 않았다.
- 권장: 차기 문서 정리에서 로컬 AGENTS의 역사 표기 및 링크 정합성 정리. 검증 조건: 신규 작업이 폐기된 PIN/공통 관리자/Forest 스타일을 현행으로 선택하지 않을 것.

### C02 — 키오스크 관리자 기능 범위

**현재 수정 상태: OPEN** — 상충하는 규칙/범위는 별도 결정 필요.

- **상태 CONFLICT / HIGH / 서비스 범위**, KA-05 및 내장 AdminWeb.
- v1.3 `function-scope.md`는 물품 CRUD·회원/전체 대여 관리를 관리자 웹에만 허용하고, KA-05는 물품 생성 금지다. 반면 패키지 README는 승인된 기존 기능을 최우선으로 두며 11/27 승인 기록은 키오스크에 웹과 동일한 관리 메뉴/기능을 유지한다. 12/03 구현 기록은 기존 기능을 재사용했다고 설명하나 이 충돌의 명시적 승인 여부를 해결하지 않는다.
- 실제: 관리자 인증 → 태그 등록 → **물품 등록 버튼 및 등록 폼 진입 가능**. 내장 메뉴에 사용자·대여·관리자 계정도 존재. `kiosk/windows/src/transport.cjs`의 adminRoute는 해당 CRUD 경로도 허용한다. UI 노출 재현만 했으며 새 물품을 저장하지 않았다.
- 소스: `frontend/src/kiosk/KioskAdminShell.tsx` AdminWorkspace, `frontend/src/admin/AdminWeb.tsx:474`, `kiosk/windows/src/transport.cjs:106`.
- 증거: [A07-kiosk-create-form.png](../../frontend/test-results/audit-evidence/A07-kiosk-create-form.png), 감사 A07.
- 기대/권장: 기존 공통 관리자 기능 보존과 v1.3 서비스 분리 중 어떤 정책을 승인할지 명시. 분리 결정 시 UI와 native 허용 목록, 서버 채널 권한을 함께 검토. 메뉴 숨김만 보안 경계로 사용하지 말 것.
- 영향/재검증: 관리자 웹/키오스크 공통 컴포넌트, 태그 조회·등록·재인증 회귀. **결정 전 임의 기능 제거 금지**.

### C03 — 이미지 크기 계약 단위

**현재 수정 상태: OPEN** — 상충하는 규칙/범위는 별도 결정 필요.

- **상태 CONFLICT / LOW / API 문서**, AD-04~06.
- 승인 기록은 입력 2 MiB, 변환 후 4 MiB. `ImageEditor.tsx:11`은 2,000,000 bytes, 서버 `ItemMediaController.java`는 base64 길이 2,800,000 및 출력 4,000,000 bytes를 사용한다. 2 MiB(2,097,152 bytes)와 동일하지 않다.
- 코드 근거로 경계값 불일치를 확인했으며 실제 2MB 경계 파일 업로드는 미수행. 보안 결함으로 단정하지 않는다.
- 권장: 현 서버 계약 보존을 우선하여 제품의 정확한 허용 단위를 확정하고 UI/문서를 일치시킬 것. API 한도 확대는 별도 결정. 재검증: 경계 직전/동일/직후, PNG/JPEG 및 2048px 경계.

## 확인된 결함

### F01 — 휴대폰 가로 회전 시 개인 기능과 현재 경로 소실

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | 사용자 모바일 UM-05 및 보호 화면 / 반응형·사용자 흐름 / **HIGH / FAIL** |
| 명세 | function-scope: 모바일 개인 기능, design-system: 반응형, UM-05 코드 접근 |
| 실제/기대 | iPhone UA 390×844에서 `/mobile/code` 표시 후 844×390으로 회전하면 `/mobile/items`로 리다이렉트되고 네 탭·코드가 사라짐. 휴대폰 방향 변경 후에도 모바일 개인 기능과 목적지를 유지해야 함 |
| 원인/소스 | `frontend/src/mobile/useMobileExperience.ts:6`의 기기 신호 **AND max-width:767px**, `UserWeb.tsx` 최종 분기에서 공개 Routes로 교체 |
| 재현/증거 | 감사 A03, [세로](../../frontend/test-results/audit-evidence/A03-code-portrait.png), [가로](../../frontend/test-results/audit-evidence/A03-code-landscape.png) |
| 권장/영향 | 기기별 기능 정책과 레이아웃 breakpoint를 분리. PC 창 축소 보호는 유지. 모바일 전체 라우팅·CodeProvider 생명주기 영향 |
| 수정 후 조건 | 390↔844 회전 시 로그인/코드/대여 상세 목적지 보존, 불필요 코드 재발급 없음, PC 390에서 개인 API 0회 회귀 |

### F02 — 대여 가능 필터의 빈 결과를 미등록으로 안내

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | UP-01/UM-01 / 상태·Minimal Copy / **MEDIUM / FAIL** |
| 명세 | 모든 목록의 전체 빈 상태와 검색 결과 없음 구분, 기존 검색 초기화 복구 |
| 실제/기대 | 등록 물품이 모두 RENTED이고 `available=true`이면 “등록된 물품이 없어요” 및 등록 대기 설명. “대여 가능한 물품이 없음”과 필터 해제 동작이 필요 |
| 원인/소스 | `UserWeb.tsx:590`~596의 빈 상태 분기가 query/category만 확인하고 available 필터를 제외 |
| 재현/증거 | 감사 A01, [1440×900](../../frontend/test-results/audit-evidence/A01-available-empty.png) |
| 권장/영향 | 활성 조건 전체를 빈 결과 판정에 포함. 공개/모바일 공통 CatalogPage에 영향 |
| 수정 후 조건 | 실제 0건, 가용0건, 검색0건, API 오류가 서로 다른 메시지·복구 동작을 제공 |

### F03 — 상세 선택 중 결과가 비면 목록 복귀 동작도 사라짐

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | UP-02/UM-02 / 예외·내비게이션 / **HIGH / FAIL** |
| 명세 | UP/UM 상세의 목록 복귀, 검색 조건 보존 및 삭제/상태 변경 복구 |
| 실제/기대 | `?available=true&item=2`, 서버에 2번 RENTED만 있는 상태에서 검색·필터·상세 닫기 모두 숨겨지고 미등록 상태만 표시. 선택 물품의 상태 변경 또는 삭제 후에도 목록으로 돌아갈 수 있어야 함 |
| 원인/소스 | `UserWeb.tsx:520`은 selected만으로 컨트롤을 숨기지만, 상세는 `!kinds.length` 분기 이후에만 렌더. 상세 존재와 목록 결과를 잘못 결합 |
| 재현/증거 | 감사 A02, [390×844](../../frontend/test-results/audit-evidence/A02-detail-no-exit.png). 서버 응답에 RENTED 물품 존재를 fixture로 고정해 DOM 부재 검증 |
| 권장/영향 | 목록 로딩/빈/실패와 상세 복귀 컨트롤을 독립시킴. 상태 변경 후 열린 상세·직접 URL·검색 보존 영향 |
| 수정 후 조건 | 선택 물품 상태 변경/삭제/필터0건/오류에도 닫기 제공, 복귀 후 검색·스크롤·포커스 보존 |

### F04 — 등록/수정 폼의 이미지 선택·저장 전 미리보기 누락

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | AD-04/05 PC·모바일 / 기능 명세 / **MEDIUM / FAIL** |
| 명세 | screen-specs AD-04 사진 등록/미리보기/취소·저장, AD-05 폼 재사용; design-system 업로드 미리보기 |
| 실제/기대 | 등록/수정 본문은 이름·종류만 표시. 상세의 별도 ImageEditor에서 파일 선택 즉시 PUT 전송하며 선택한 사진의 저장 전 미리보기/취소 없음. 단순히 업로드 기능이 존재한다고 명세 준수 아님 |
| 원인/소스 | `AdminActions.tsx` ItemEditor와 `ImageEditor.tsx:7`~54 분리, onChange에서 즉시 upload 호출 |
| 재현/증거 | 감사 A04. [등록](../../frontend/test-results/audit-evidence/A04-create-no-image.png), [선택 즉시 서버 오류](../../frontend/test-results/audit-evidence/A04-upload-immediate-error.png). PUT 1회 및 폼 file input 0개 확인 |
| 권장/영향 | 서버 API를 바꾸지 않고 선택→미리보기→명시적 저장을 설계. 신규 물품 ID 발급과 이미지 저장이 별개임을 보존하고 부분 실패 복구 제공 |
| 수정 후 조건 | 저장 전 PUT 0회, 취소 무변경, 실패 시 선택 이미지 유지, 등록 성공/사진 실패에서 물품 중복 생성 없음, PC/M 동일 |

### F05 — 관리자 상세 사진이 80×80 썸네일로 제한됨

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | AD-06 PC·모바일 / 시각·이미지 명세 / **MEDIUM / FAIL** |
| 명세 | design-system: 공통 4:3·radius12px·contain, 상세는 큰 원본 |
| 실제/기대 | 상세 프레임 **80×80, radius18px** (1440/390 모두 실제 DOM 측정). 목록용 수준 크기로 사진 확인이 어려움. 상세의 가용 영역에 맞춘 큰 contain 프레임 필요 |
| 원인/소스 | `frontend/src/admin/admin-web.css:607` .aw-item-art, `AdminWeb.tsx:1226`에서 상세에 그대로 사용 |
| 재현/증거 | 감사 A05, [측정 JSON](../../frontend/test-results/audit-evidence/detail-image-metrics.json), [모바일 상세](../../frontend/test-results/audit-evidence/AD06-390.png) |
| 권장/영향 | 목록 썸네일과 상세 사진 규칙 분리. AdminWeb을 내장하는 키오스크도 영향 |
| 수정 후 조건 | 실제 가로/세로/투명 이미지 모두 contain, 4:3·12px 준수 또는 근거 있는 예외, 폼/상태 버튼 접근성 유지 |

### F06 — 관리자 모바일 팝오버 메뉴의 키보드 진입/닫기 불일치

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | 관리자 모바일 공통 메뉴 / 접근성·인터랙션 / **MEDIUM / FAIL** |
| 명세 | design-system 키보드 조작·포커스, 공통 상태 접근성 |
| 실제/기대 | 메뉴 열기 후 Tab은 메뉴가 아닌 “새로고침”으로 이동. Escape로 닫히지 않음. 메뉴가 DOM에서 토글보다 앞에 있으며 열 때 포커스 이동 없음. Shift+Tab을 이용한 접근까지 불가능한 것은 아님 |
| 원인/소스 | `AdminWeb.tsx` Workspace menuOpen/aside/aw-mobile-bar, `admin-web.css:907` fixed 팝오버 |
| 재현/증거 | 감사 A06, [포커스 기록](../../frontend/test-results/audit-evidence/menu-focus.json), [화면](../../frontend/test-results/audit-evidence/A06-menu-keyboard.png) |
| 권장/영향 | 메뉴 표시 방식에 맞는 키보드 진입·Escape·토글 복귀 구현. 비모달 메뉴라면 무조건 focus trap을 강제할 필요는 없음 |
| 수정 후 조건 | 키보드로 열기→항목 이동→선택/닫기 가능, 닫힌 메뉴 포커스 제외, 390/768/1024 경계 회귀 |

### F07 — 좁은 세로 키오스크 시스템 카드가 글자 단위로 줄바꿈

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | KA-02/03/04 / 반응형·가독성 / **MEDIUM / FAIL** |
| 명세 | design-system 고정 캔버스 금지, 적절한 반응형/읽기; 기존 검수의 800×1280 참고 크기 |
| 실제/기대 | 800×1280에서 “서버 연결”, “연결 확인”, “인식 테스트”가 한 글자씩 수직 분절. scrollWidth는 800이라 기존 가로 오버플로 테스트로 탐지되지 않음. 카드 내용의 읽기 가능한 재배치 필요 |
| 원인/소스 | `refined-eco.css:2009` 2열 .eco-system-grid와 section의 고정 아이콘96px/gap32px/padding32px, 좁은 폭 전용 전환 없음 |
| 재현/증거 | 감사 A07, [800×1280](../../frontend/test-results/audit-evidence/KA02-800x1280.png), [측정](../../frontend/test-results/audit-evidence/kiosk-system-metrics.json). 1920×1080/1366×768/1280×720에서는 같은 현상 없음 |
| 권장/영향 | 폭 기준으로 카드 세로 배치/아이콘·gap 축소. Android 실앱 지원 결함으로 확대하지 않음 |
| 수정 후 조건 | 긴 오류 안내와 인식 테스트 중 문구까지 자연스러운 줄바꿈, 버튼 완전 노출, 주 해상도 유지 |

### F08 — 관리자 모바일 토큰 프로필이 선택되지 않음

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | 관리자 PC/M 공통 / 디자인 시스템·유지보수 / **LOW / FAIL** |
| 명세 | v1.3 tokens의 admin-mobile 프로필 및 토큰 기반 크기·여백 |
| 실제/기대 | 390에서도 data-tb-profile=admin-pc. 로그인에는 프로필 없음. --tb-heading/body/buttonHeight/inputHeight/gutter 등의 프로필 변수를 활성 CSS에서 소비하지 않고 별도 수치로 맞춤. 모든 실측 크기가 틀렸다는 뜻은 아님 |
| 원인/소스 | `AdminWeb.tsx:474`, `refined-eco-tokens.css`, `refined-eco.css`의 직접 수치·중복 media 규칙 |
| 재현/증거 | [admin-metrics.json](../../frontend/test-results/audit-evidence/admin-metrics.json), 감사 A05/관리자 추가 화면 검사 및 소스 검색 |
| 권장/영향 | 프로필 선택과 실제 소비 관계 정리. 현재 만족스러운 렌더를 보존하며 선택자 중복을 축소 |
| 수정 후 조건 | 모바일 프로필 실제 적용, computed style과 토큰/승인 예외 추적, 기존 화면 스크린샷 회귀 |

### F09 — 종류 대표 이미지 제거 UI 누락

**현재 수정 상태: FIXED** — [수정 및 재검증 근거](implementation-compliance-fixes.md). 아래 표는 수정 전 감사 기록.

| 항목 | 내용 |
|---|---|
| 대상/분류/심각도/준수 | AD-06 이미지 관리 PC/M / 기존 기능 범위 / **MEDIUM / FAIL** |
| 명세 | 승인 기록의 개별→종류 이미지 폴백 및 이미지 등록/변경/삭제, 기존 API 유지 |
| 실제/기대 | 개별·종류 이미지 업로드는 둘 다 있으나 제거는 개별만 제공. 잘못 올린 종류 대표 이미지를 웹에서 제거할 수 없고 개별 제거 후 다시 폴백됨. API는 종류 이미지 DELETE도 지원 |
| 원인/소스 | `ImageEditor.tsx` 제거 handler가 `/items/{id}/image`에 고정, `ItemMediaController.java` remove는 items/item-types 양쪽 지원 |
| 재현/증거 | [AD06-390](../../frontend/test-results/audit-evidence/AD06-390.png) 및 소스의 버튼/경로 대조. 실제 저장 이미지 삭제는 하지 않음 |
| 권장/영향 | 종류 이미지 제거의 명시적 대상·영향 확인 제공. 같은 종류의 여러 실물 폴백이 바뀜을 알림 |
| 수정 후 조건 | 개별/종류 제거 독립, 기존 개별 이미지는 유지, 동종 폴백 갱신, 권한/실패/중복 요청 회귀 |

## 명세 위반으로 단정하지 않는 추가 제안

| ID/분류 | 근거·현재 상태 | 권장·영향·검증 |
|---|---|---|
| S01 / SUGGESTION / 조회 성능 | `adminQueries.ts` loadAdminData가 항목·회원·대여의 전체 페이지를 모으고 AdminWeb이 15초마다 반복. `http.ts` 10,000건 한도는 search-filter-scope에 공개된 기존 제한. 사용자 catalog도 전체 수집 후 가용 필터 | 서버 페이지 단위 조회·필요 화면 데이터 분리 검토. 80건 fixture는 렌더했지만 운영 규모 성능 수치는 미측정. 변경 시 검색 누락·총수/집계·인증 만료 회귀 |
| S02 / SUGGESTION / CSS 유지보수 | refined-eco.css는 이전 규칙 위에 v1.3 composition/후속 media를 누적. styles/user-web/admin-web 등도 활성. 토큰 전환 전 스타일이 모두 미사용이라고 할 수 없음 | 선택자 사용 분석 후 단계적 정리. 정리 자체를 이번 감사에서 수행하지 않음. 현재 renderer 캡처와 상태별 회귀 필요 |
| S03 / SUGGESTION / 운영 기록 정보 | return API 계약에 관리자 이력 returnCondition이 있지만 `adminQueries.ts` AdminRecord 및 AdminWeb 상세에서 매핑/표시하지 않음 | 관리자에게 반납 당시 정상/손상 구분이 필요한지 확인. 기존 화면 Spec이 명시적으로 요구하지 않아 기능 누락 FAIL로 단정하지 않음. 현재 물품 상태와 반납 당시 상태 혼동 금지 |

## 승인 시안과 실제 렌더 비교

이미지 생성 원본은 목표 viewport와 크기가 다르다. 독립 시안/콜라주를 원본 비율로 열어 구성·간격·정보 밀도를 직접 대조했다. 픽셀 일치율을 계산하지 않았다. 큰 차이를 전부 결함으로 부르지 않고 명세·제공 에셋 제한과 분리했다.

| 대상 | 직접 대조한 증거 | 관찰 및 판정 |
|---|---|---|
| UP-01 | current/UP-01.png ↔ refined-eco/UP-01-1440.png | 4열·검색·필터·안내 1곳 보존. 원본 배경의 석재/잎 구도와 폰트/밀도 차이. 샘플 다중 분류/가상 수량 대신 실제 실물 목록 사용은 기록된 예외. 목록 가용수량 요구와 개별 실물 모델의 관계는 추적표에서 PARTIAL |
| UM-01 | current/UM-01.png ↔ UM-01-390.png | 2열·네 탭·코드 티켓 아이콘. 알림/QR 제거는 명세 준수. 시안의 원형 화살표 대신 가로 상세 버튼, 배경 크롭·간격 차이 존재. 현재 방향 변경을 권고하지 않음 |
| AD-02 PC | table-variant ↔ AD-02-1440.png | 밝은 sidebar·지표5개·최근 대여표·상태 분포·물품표 확인. 바로가기 배치/표 밀도·배경 차이. 미지원 알림/수량 증감은 재현 대상 아님 |
| AD 모바일 | AD-mobile-flow ↔ AD-03-390/AD05/AD06 | 목록 행 형태 보존. 등록/수정 이미지 없음 및 상세의 작은 프레임은 F04/F05. 전체 시안의 임의 회원등록/수량 +/-는 구현 요구 아님 |
| KS-01 | current/KS-01.png ↔ KS-01-1920.png | 두 대형 카드·제공 독립 일러스트·확정된 버튼 동작. 원본과 독립 일러스트 자체가 다름. 원본 재생성 금지 규칙 때문에 이미지 내용 일치를 요구하지 않음 |
| KA-02 | current/KA-02.png ↔ KA-02-1920.png | 서버/리더기/태그/종료 구역 확인. 가상 응답시간 숫자는 표시하지 않음. 주 해상도 양호, 800px 폭은 F07 |
| 추가 독립 시안 없는 상세/인증 | audit-evidence/AD05, AD06, UM03/04, A02 및 native-admin-auth | screen-specs/공통 토큰 기준으로 판정. 없는 독립 승인 시안과 완전 일치했다고 주장하지 않음 |

시각 확인은 위 표의 이미지 및 해당 결함 증거에 대한 직접 열람이다. 그 밖의 캡처 생성·DOM 검사는 [상태 커버리지](state-coverage.md)에서 자동 검사로 구분하며 수동 전체 승인으로 확대하지 않는다.

## 실행 검증과 환경

| ID | 실행 | 이번 결과·범위 |
|---|---|---|
| T01 | frontend `pnpm build`, `pnpm test` | TypeScript/Vite 성공, 5개 파일 40 tests |
| T02 | `pnpm exec playwright test --output=test-results/audit-http` | 38 passed. fixture만 사용 |
| T03 | `pnpm exec playwright test -c playwright.bridge.config.ts --output=test-results/audit-bridge` | 17 passed. 가상 reader/SSE·거래 응답 |
| T04 | `pnpm test:kiosk-host --output=test-results/audit-host` | 전용 build 포함 18 passed. Chromium+native bridge fixture; 실제 Electron 아님 |
| T05 | kiosk/windows `npm test` | 21 passed. Windows DPAPI 별도 프로세스 포함 |
| T06 | backend `./scripts/test-oauth-postgres.ps1` | 282 tests, failures/errors/skipped **0**. UUID 이름의 전용 PostgreSQL 3개, 포트55439/55440/55461. 종료 후 해당 컨테이너 없음 확인 |
| T07 | frontend `node node_modules/@playwright/test/cli.js test -c test-results/audit-work/audit.config.ts` | 10 passed, defects reproduction + 추가 캡처/측정. [JSON](../../frontend/test-results/audit-work/test-results/audit-evidence/results.json) |
| T08 | frontend `node test-results/audit-work/native.cjs` | 실제 Windows Electron, UI viewport1920×1080. 빈 시험 프로필/서버 미설정. [실행 정보](../../frontend/test-results/audit-native/result.json), [장애 시작](../../frontend/test-results/audit-native/native-offline.png), [인증 폼](../../frontend/test-results/audit-native/native-admin-auth.png) |
| T09 | nfc/reader-bridge `../../backend/gradlew.bat test --offline --rerun-tasks` | BUILD SUCCESSFUL. XML 세부 건수는 증거 인덱스 참조. 실물 접촉 없음 |

T06은 최초 Docker 엔진 미실행으로 시작 실패했다. 설치된 Docker Desktop을 시작한 뒤 동일 격리 스크립트 재실행에 성공했다. 운영 컨테이너·DB를 테스트 대상으로 선택하지 않았다. T07 임시 config의 cwd 오류와 Windows pnpm 정규식 인수 전달 오류는 테스트 하네스에서만 보정했다. T08의 창 크기 변경 대기 재실행은 실패했으나 Electron viewport를 명시한 최종 실행이 성공했다. 제품 소스 수정은 없었다.

빌드 경고: Java deprecated/unchecked 및 JVM CDS, Node NO_COLOR/FORCE_COLOR 설정 경고가 있었다. 빌드 실패나 제품 런타임 오류로 분류하지 않았다. 기존 fixture의 pageerror 검사 및 이번 재현에서 앱 충돌은 발견하지 않았으나 모든 콘솔 경고의 전수 수집·성능 프로파일링은 수행하지 않았다.

### 실제 네이티브 검증의 정확한 범위

설치 경로의 `app-0.1.5`를 `frontend/test-results/audit-native/app`으로 복사하고 **복사본의 UI 리소스만** 이번 `dist-kiosk`로 교체했다. 설치 원본·자동 실행·서버 설정·저장된 토큰은 변경하지 않았다. 별도 빈 profile로 실행했으므로 실제 관리자 로그인이나 운영 거래는 없다. 0.1.5 호스트에서 현재 UI의 시작/인증 렌더를 확인한 것이며 저장소의 0.1.6 호스트와 현재 UI를 함께 패키징·설치 검증한 결과는 아니다.

## 남은 검증과 안전 경계

| ID/상태 | 미검증 내용·필요 조건 |
|---|---|
| B01 BLOCKED | 실제 카카오 앱 계정·redirect/동의·취소 왕복과 휴대폰 세션. 현재 결과는 공급자 fixture 및 backend mock/격리 DB |
| B02 BLOCKED | 브라우저와 실제 API를 함께 구동한 종단 업로드·코드 갱신·관리자 CRUD. DB 통합과 UI fixture가 각각 통과해도 종단 PASS가 아님 |
| B03 BLOCKED | 실제 NFC 기기·태그·물품의 등록/교체/대여/반납, 리더기 재연결. 시험용 장비·계정·물품 식별 필요 |
| B04 BLOCKED | 현재 0.1.6 호스트 포함 새 Windows 패키지 설치/업그레이드/OS 자동 실행. 기존 설치는 0.1.5이며 설치 변경 미승인 |
| B05 BLOCKED | 전체 색 조합 대비·스크린리더·실휴대폰 소프트 키보드·Safari/Firefox·브라우저 실제 메뉴 줌. CSS zoom 200% 및 기존 확대 글자 검사는 수행했으나 브라우저 확대와 동일하지 않음 |
| B06 BLOCKED | 60개 화면 각각의 모든 상태에 대한 수동 시각 비교. 자동 검사·실제 열람·미확보 상태를 추적표에 구분 |

사용자 자료 `docs/design/`, AGENTS 로컬 제외, 비밀 설정·아카이브를 보존했다. 산출물은 감사 문서와 Git 제외 테스트 출력뿐이며 서비스 소스·API·DB 스키마·운영 데이터 변경, 원격 fetch/merge/push/배포는 수행하지 않았다. 보고서는 감사 대상 커밋을 고정해 참조하며 문서 커밋은 구현 검증 대상 변경이 아니다.

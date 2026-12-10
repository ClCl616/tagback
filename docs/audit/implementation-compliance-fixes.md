> 2026-12-07 후속: [잔여 항목 해결·최종 안정화 보고서](final-quality-stabilization-20261207.md). 아래 감사·F01~F09 수정 이력은 보존합니다.

# Implementation Compliance Audit 수정 및 재검증

2026-12-04, `C:/Projects/tagback`, 브랜치 `codex/refined-eco-v1.3`. 수정 기준 커밋은 감사 문서 커밋 **230ed733e6267b7517d0dc7a89c83311454dd7ca**이며, 그 안의 구현은 **43aa21c**다. 시작 시 사용자 미추적 `docs/design/`만 있었고 해당 패키지는 변경하지 않았다.

## 범위와 판정 원칙

사용자의 감사 후 수정 요청을 확인된 결함 **F01~F09**에 대한 승인으로 적용했다. Refined Eco v1.3의 배경·로고·색상·페이지 구성 및 기존 서비스 기능을 유지했다. C01~C03은 상충하는 규칙/정책의 결정 항목, S01~S03은 별도 개선 제안이므로 현재 OPEN이다. 사용자가 보류를 명시한 항목은 없어 DEFERRED를 임의로 부여하지 않았다.

FIXED는 아래 재현 조건에서 코드 수정, 실제 Chromium 렌더, 인터랙션 및 관련 회귀 검증을 완료했다는 의미다. 실제 카카오·운영 API·물리 NFC·모든 보조기기 검증까지 완료했다는 뜻은 아니다. 감사 당시의 FAIL/CONFLICT는 이력으로 보존하고 현재 수정 상태를 별도 기록한다.

## 문제별 수정 결과

| ID | 상태 | 원인과 변경 | 실제 재검증·영향 |
|---|---|---|---|
| F01 | FIXED | 기기 정책에 viewport 767px 조건을 결합해 회전 시 공개 라우트로 교체되던 문제. `useMobileExperience`는 처음 판별한 모바일 기기 신호를 유지하고 크기는 CSS에서 처리 | iPhone UA 390×844↔844×390에서 코드·모바일 메뉴·대여 상세 목적지 유지, 회전만으로 코드 재발급 없음. 기존 PC UA 1440/1024/390 개인 API 0건 회귀 통과 |
| F02 | FIXED | 공개/모바일 공통 CatalogPage의 빈 상태 판정에서 available 조건 누락 | 가용 물품0건을 전체 미등록과 구분하고 필터 해제 제공. 해제 후 실제 fixture 물품 복구. 검색0건·서버 오류 기존 검사 통과 |
| F03 | FIXED | 상세 렌더가 목록 비어 있음/오류 분기 안에 있어 복귀 버튼도 사라짐 | 목록 DOM과 별개로 상세 컨테이너·복귀 동작 유지. 1440/390에서 대여 중·삭제된 물품·요청 오류 모두 닫기, 검색 복원. 기존 Escape/카드 포커스·스크롤·배경 갱신 회귀 통과 |
| F04 | FIXED | ItemEditor에 이미지 선택이 없고 ImageEditor는 선택 즉시 PUT | 공통 ImageSelection으로 등록/수정/상세의 선택→미리보기→취소/명시적 저장 구현. POST/PATCH 성공과 이미지 실패를 분리해 재시도는 기존 ID의 PUT만 수행. 선택·취소에서 요청0, 실패 후 preview 유지, 중복 저장 잠금 검증 |
| F05 | FIXED | 상세에도 80×80/radius18 썸네일 규칙 사용 | 상세/업로드 preview 프레임을 공통 4:3, 최대480px·가용폭100%, radius12·contain·image-bg 토큰으로 정리. 1440/390 실제 frame 비율·radius·contain 및 가로 넘침 검증. 목록 썸네일은 유지 |
| F06 | FIXED | 모바일 메뉴를 열어도 포커스가 토글에 남고 Escape 처리 없음 | 공통 Workspace에서 첫 메뉴 링크로 이동, Escape로 닫고 토글 복귀, 같은 페이지 링크 선택도 닫힘. 390/768/1023 키보드 순서·복귀, 1024 상시 sidebar 확인. 모달 열린 동안 메뉴 Escape가 가로채지 않음 |
| F07 | FIXED | 좁은 화면에도 두 카드 열과 고정96px 아이콘/32px 간격 유지 | 1023 이하 시스템 카드 한 열, 아이콘72·간격24·줄바꿈 및 내용 최소폭 적용. 800×1280에서 제목 한 줄과 시험 안내·취소 버튼 확인. 1920×1080/1366×768/1280×720 기존 배치 회귀 |
| F08 | FIXED | 모바일에도 admin-pc, 로그인/오류 진입에는 프로필 없음 | 공통 media query로 767 이하 admin-mobile, 그 외 admin-pc를 로그인·게이트·Workspace에 적용. heading/body/gutter/input/button 최소높이를 토큰에서 소비. 1440/390 프로필 및 제목28/24px, 로그인·상세 넘침 검사. 상세 아이콘·목록 밀도 등 역할별 예외는 보존 |
| F09 | FIXED | 제거 API를 개별 items 경로로만 연결 | 개별/종류 제거 버튼과 대상별 확인 제공. 종류 제거의 동종 물품 영향·개별 보존 안내. 두 DELETE 경로 구분, 개별 제거→종류 폴백→종류 제거→placeholder 확인. 기존 운영 이미지는 삭제하지 않음 |

## 변경 파일과 근거

| 파일 | 변경 이유·Spec |
|---|---|
| [useMobileExperience.ts](../../frontend/src/mobile/useMobileExperience.ts) | F01. function-scope의 모바일 개인 기능 및 design-system 반응형. 보안 경계는 서버 그대로 |
| [UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx) | F02/F03. UP/UM 목록의 빈/검색/오류 상태 및 상세 복귀. 공통 catalog에서 해결 |
| [useMediaQuery.ts](../../frontend/src/shared/useMediaQuery.ts) | F06/F08의 레이아웃 media 상태 공유. 기기 기능 제한 hook과 구분 |
| [AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx) | F06/F08. 관리자 공통 메뉴·프로필·로그인/게이트, 상세 이미지 편집 identity |
| [ImageSelection.tsx](../../frontend/src/admin/ImageSelection.tsx) | F04. AD04/05 사진 미리보기와 공통 design-system. PNG/JPEG·2,000,000byte 기존 제한, blob URL 해제, base64 JSON 기존 PUT 유지 |
| [ImageEditor.tsx](../../frontend/src/admin/ImageEditor.tsx) | F04/F09. 선택 시 저장 금지·명시적 저장/대상별 제거, 공통 작업 잠금·권한 오류 처리 재사용 |
| [AdminActions.tsx](../../frontend/src/admin/AdminActions.tsx) | F04. 기존 POST/PATCH 불확실 결과 보호를 유지하고 성공한 물품 ID 보관, 이미지 단계만 재시도. 저장 전 초안 취소, 부분 성공 후 닫기는 목록 갱신 |
| [refined-eco.css](../../frontend/src/refined-eco.css) | F03/F05/F07/F08. 기존 레이아웃 보존용 display:contents, 이미지 공통 geometry, 좁은 시스템 카드 및 토큰 소비. 토큰 정본·에셋 파일은 수정하지 않음 |
| [compliance-fixes.spec.ts](../../frontend/tests/http-e2e/compliance-fixes.spec.ts) | 결함을 재현하던 조건의 회귀 10개. 실제 상품/계정 대신 기존 HTTP fixture 활용 |
| [admin-tags.spec.ts](../../frontend/tests/kiosk-host-e2e/admin-tags.spec.ts) | 시스템 카드 크기별 제목 줄바꿈·오버플로·reader 시험 상태 검사 추가. native host fixture |

물품 등록/수정 폼과 상세에서 같은 ImageSelection을 사용한다. 이미지 저장 API·DB 스키마·권한·NFC·거래 계약은 변경하지 않았다. 관리자 Workspace를 재사용하는 키오스크 내장 관리 화면에도 메뉴·사진·편집 수정이 적용된다. 키오스크 CRUD 허용 여부(C02)는 이번에 변경하지 않았다.

F08에서 기존 메뉴 링크48px, 등록/수정 필드의48px 최소 터치 영역, icon-only 닫기 및 키오스크 전용 큰 컨트롤은 기존 역할별 규칙을 유지한다. 모든 CSS 숫자를 토큰으로 바꾸는 리팩터링은 하지 않았다. 파일 입력의 네이티브 버튼 언어는 브라우저 locale을 따르며 별도 커스텀 파일 입력 디자인을 도입하지 않았다.

## 수정 전후 화면

모두 격리 fixture다. viewport는 표에 명시했고 긴 페이지는 fullPage 캡처여서 이미지 높이가 viewport보다 클 수 있다. 수정 전 파일은 감사 당시 결과를 `compliance-fixes/before/`로 보존했다. 색상·에셋 원본·승인 시안은 변경하지 않았다.

| 대상·조건 | 수정 전 | 수정 후 |
|---|---|---|
| F01 iPhone844×390 코드 | [개인 기능 소실](../../frontend/test-results/compliance-fixes/before/audit-evidence/A03-code-landscape.png) | [코드·내비게이션 유지](../../frontend/test-results/compliance-fixes/after/F01-code-844.png) |
| F02 PC1440×900 가용0건 | [미등록 안내](../../frontend/test-results/compliance-fixes/before/audit-evidence/A01-available-empty.png) | [가용0건·필터 해제](../../frontend/test-results/compliance-fixes/after/F02-available-empty.png) |
| F03 390×844 상세·가용0건 | [복귀 없음](../../frontend/test-results/compliance-fixes/before/audit-evidence/A02-detail-no-exit.png) | [대여 중 상세](../../frontend/test-results/compliance-fixes/after/F03-rented-390.png), [삭제 상태](../../frontend/test-results/compliance-fixes/after/F03-empty-390.png), [서버 오류](../../frontend/test-results/compliance-fixes/after/F03-error-390.png) |
| F04 AD등록390×844 | [이미지 입력 없음](../../frontend/test-results/compliance-fixes/before/audit-evidence/A04-create-no-image.png) | [선택 후 preview](../../frontend/test-results/compliance-fixes/after/F04-create-preview-390.png), [부분 실패](../../frontend/test-results/compliance-fixes/after/F04-partial-failure-390.png) |
| F04 AD수정390×844 | [기존 수정 폼](../../frontend/test-results/compliance-fixes/before/audit-evidence/AD05-390.png) | [수정 preview](../../frontend/test-results/compliance-fixes/after/F04-edit-preview-390.png) |
| F05 AD상세390×844 | [80px 사진](../../frontend/test-results/compliance-fixes/before/audit-evidence/AD06-390.png) | [큰 4:3 사진](../../frontend/test-results/compliance-fixes/after/F05-detail-390.png) |
| F05 AD상세1440×900 | [80px 사진](../../frontend/test-results/compliance-fixes/before/audit-evidence/AD06-1440.png) | [상세 프레임](../../frontend/test-results/compliance-fixes/after/F05-detail-1440.png) |
| F06 메뉴390×844 | [기존 포커스](../../frontend/test-results/compliance-fixes/before/audit-evidence/A06-menu-keyboard.png) | [메뉴 링크 포커스](../../frontend/test-results/compliance-fixes/after/F06-menu-390.png) |
| F07 시스템800×1280 | [글자 분절](../../frontend/test-results/compliance-fixes/before/audit-evidence/KA02-800x1280.png) | [한 열 배치](../../frontend/test-results/compliance-fixes/after/F07-system-800.png), [인식 대기](../../frontend/test-results/compliance-fixes/after/F07-reader-testing-800.png) |
| F07 시스템1920×1080 | [기존](../../frontend/test-results/compliance-fixes/before/audit-evidence/KA02-1920x1080.png) | [기준 크기 유지](../../frontend/test-results/compliance-fixes/after/F07-system-1920.png) |
| F08 로그인390×844 | [기존](../../frontend/test-results/compliance-fixes/before/audit-evidence/AD01-390.png) | [모바일 프로필](../../frontend/test-results/compliance-fixes/after/F08-login-390.png) |
| F09 이미지 제거390×844 | [개별 제거만 존재](../../frontend/test-results/compliance-fixes/before/audit-evidence/AD06-390.png) | [종류 대상 확인](../../frontend/test-results/compliance-fixes/after/F09-type-confirm-390.png), [종류 폴백](../../frontend/test-results/compliance-fixes/after/F09-type-fallback-390.png), [미등록 폴백](../../frontend/test-results/compliance-fixes/after/F09-placeholder-390.png) |

승인 패키지 `references/current/AD-mobile-flow.png`, `KA-02.png`, `UP-01.png`를 열어 큰 이미지·관리 목록·시스템 카드·공개 그리드의 방향을 대조했다. 또한 위의 수정 전/후 등록·상세·시스템·빈/오류 화면, 코드 가로 화면·메뉴를 직접 열람했다. F05는 시안에 없는 새 카드 장식을 추가하지 않고 공통 이미지 명세를 적용했다. KA 기준 해상도의 두 열은 유지하고 좁은 크기만 재배치했다. 독립 시안이 없는 오류/preview는 기능·공통 토큰을 기준으로 확인했다. 픽셀 일치율이나 전체60화면 수동 승인은 주장하지 않는다.

## 검증 결과

| 실행 | 결과·범위 |
|---|---|
| `pnpm build` | TypeScript 및 웹 production 번들 통과 |
| `pnpm test` | 5개 파일, 40개 통과 |
| HTTP Playwright 전체 | 기존38 + 최초 추가8 = 46개 통과. `--output=test-results/fixes-http` |
| HTTP 결함 회귀 최종 | 추가된 수정/폴백·중복 잠금 검사 포함 **10개 통과 (31.6초)**. `--output=test-results/fixes-final-targeted`. 전체46개 실행의8개와 겹치므로 웹의 독립 시나리오는48개이며 56개로 합산하지 않음 |
| bridge Playwright | 17개 통과. 응답 유실·동일 proof 재사용·반납 상태·중복 scan·유휴 보호·reader 복구 |
| `pnpm test:kiosk-host` | 전용 UI build 포함19개 통과. 기존18 + F07 크기 검사1 |
| 실제 Electron 복사본 | 1920×1080 시작 장애 화면·5회 트리거·관리자 인증 폼 통과. [시작 화면](../../frontend/test-results/compliance-fixes/after/native-offline.png), [인증](../../frontend/test-results/compliance-fixes/after/native-admin-auth.png), [실행 정보](../../frontend/test-results/compliance-fixes/after/native-result.json) |

최초 추가 검사에서 빈 응답의 `totalPages=1`이 실제 계약의0과 달라 adapter가 정상적으로 오류 처리했다. fixture를0으로 보정했고 제품 adapter를 느슨하게 만들지 않았다. 수정 폼의 파일 선택 locator는 숨겨진 상세의 파일 입력까지 찾았으므로 `.aw-editor-page` 범위로 한정했다. 모두 테스트 하네스 보정이며 실패를 숨기기 위해 assertion을 제거하지 않았다.

단위·fixture 및 네이티브 렌더를 구분한다. Electron은 기존 감사 때 설치본0.1.5를 복사한 `frontend/test-results/audit-native/app`에 현재 dist-kiosk UI만 복사하고 빈 시험 profile로 실행했다. **설치 원본, 서버 설정, 운영 계정·태그·물품은 변경하지 않았다.** 현재0.1.6 호스트 전체 설치/업그레이드와는 다르다.

이번 변경은 프런트엔드에 한정되어 기존 감사의 backend282·Windows host21·reader17 테스트를 새로 실행하지 않았다. 그 수를 이번 수정의 재실행 개수에 더하지 않는다. B02의 실제 API 파일 저장도 아직 별도 조건이다.

## 잔여 항목

| ID | 수정 상태 | 남은 사항 |
|---|---|---|
| C01 | OPEN | 로컬 AGENTS 역사 규칙 정리. 이번 작업은 사용자가 명시한 Refined Eco v1.3과 수정 요청을 적용 |
| C02 | OPEN | 키오스크 관리자 CRUD 금지 범위와 이전 동일 관리 기능 승인 충돌. 기존 기능 삭제/권한 축소 결정 필요 |
| C03 | OPEN | 승인 문서 MiB와 코드의 decimal byte 한도 불일치. 기존 서버/클라이언트 한도 보존 |
| S01 | OPEN | 전체 페이지 수집·15초 새로고침 성능. 운영 규모 측정 및 별도 범위 필요 |
| S02 | OPEN | 기존 CSS 누적 정리. 이번에는 결함 관련 규칙만 변경 |
| S03 | OPEN | 관리자 이력 returnCondition 정보 노출 여부 결정 |
| B01 | BLOCKED | 실제 카카오 계정/redirect/동의 왕복·실휴대폰 |
| B02 | BLOCKED | 실제 API와 브라우저를 연결한 업로드/제거·CRUD 종단. 현재는 엄격한 기존 adapter와 HTTP fixture |
| B03 | BLOCKED | 실물 NFC·리더기 재연결·시험 물품 거래/태그 연결 |
| B04 | BLOCKED | 현재 Windows 호스트 전체 설치 패키지 및 OS 자동 실행/업그레이드 |
| B05 | BLOCKED | 전 색 조합 대비·스크린리더·실폰 키보드·다중 브라우저 |
| B06 | BLOCKED | 60개 모든 상태의 수동 시각 비교. 이번은 결함 관련 상태와 영향 회귀 |

보고서의 FIXED는 이 잔여 출시 검증을 해소하지 않는다. C/S 항목은 승인된 F 결함 수정의 완료를 막는 구현 의존성이 없으므로 독립 상태로 유지한다. 운영 배포·원격 병합·푸시는 수행하지 않는다.

## 증거 보존

캡처·임시 실행 파일은 기존 정책에 따라 Git 제외 `frontend/test-results/compliance-fixes/`에 있다. [수정 후 증거 인덱스](compliance-fixes-evidence.md)에 파일 크기·SHA-256을 기록했다. 다른 PC에서 문서만 checkout하면 이미지 링크는 열리지 않는다. 공유 시 해당 증거 폴더도 함께 전달해야 한다. 기존 감사 문서의 원본 시점은 보존하며 현재 수정 상태와 최신 증거는 이 문서를 기준으로 한다.

이미지 저장 회귀의 입력은 운영 사진 대신 1×1 PNG fixture다. 미리보기와 API 대상·폴백을 검증했으며 흰색으로 보이는 시험 이미지를 누락/로딩 실패로 해석하지 않는다. 실제 다양한 원본 파일의 업로드→서버 저장→재조회는 B02에 남긴다.

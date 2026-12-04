# 문서·실행·증거 인덱스

> **수정 후 추적 (2026-12-04):** [F01~F09 수정·검증](implementation-compliance-fixes.md) 완료(FIXED). 이 문서의 원문 요구사항 판정·상태 커버리지·해시는 최초 감사 시점 기록이다. FIXED는 연결된 결함 조건의 해결이며, 관련 화면 전체 요구를 일괄 PASS로 바꾸지 않는다. 실제 API/실물/접근성 잔여 B01~B06은 유지한다.


2026-12-04, C:/Projects/tagback, 감사 구현 HEAD 43aa21cfca45a3d493475e5912d383b5805b6e48. Git의 마지막 변경 시각은 작성일 보장이 아니다. 패키지 미추적 파일은 Git 시점 없음; 문서 내용의 v1.3 전환 선언과 2026-12-03 전달 이력을 기준으로 적용했다.

## 자료 목록 및 최신성

'목록/참고' 자료는 존재·관련성 탐색이며 전문의 모든 요구를 검증했다고 주장하지 않는다. 현재/계약 자료의 적용·충돌은 본 보고서와 추적표에 기록했다.

| 자료 | 마지막 Git 변경 (commit / author ISO date) | 적용 범위 |
|---|---|---|
| [AGENTS.md](../../AGENTS.md) | Git 기록 없음 (로컬/전달 파일) | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [CONTRIBUTING.md](../../CONTRIBUTING.md) | 43aa21c / 2026-12-03T15:33:12+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [README.md](../../README.md) | 0d9f310 / 2026-11-29T17:31:25+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [frontend/README.md](../../frontend/README.md) | 43aa21c / 2026-12-03T15:33:12+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/frontend-redesign-design.md](../../docs/frontend-redesign-design.md) | 43aa21c / 2026-12-03T15:33:12+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/ui-quality-checklist.md](../../docs/ui-quality-checklist.md) | 43aa21c / 2026-12-03T15:33:12+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/approved-ui-20261127.md](../../docs/approved-ui-20261127.md) | 43aa21c / 2026-12-03T15:33:12+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/frontend-redesign.local.md](../../docs/frontend-redesign.local.md) | Git 기록 없음 (로컬/전달 파일) | 역사·대체 여부 참고 |
| [docs/refined-eco-implementation.md](../../docs/refined-eco-implementation.md) | 43aa21c / 2026-12-03T15:33:12+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/kakao-oauth.md](../../docs/kakao-oauth.md) | 735c693 / 2026-11-27T11:36:33+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/search-filter-scope.md](../../docs/search-filter-scope.md) | 9433f7b / 2026-11-13T12:18:28+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/item-api-contract.md](../../docs/item-api-contract.md) | 8841363 / 2026-11-06T13:46:06+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/item-checkout-api-contract.md](../../docs/item-checkout-api-contract.md) | b5464bb / 2026-10-18T16:19:32+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/rental-return-api-contract.md](../../docs/rental-return-api-contract.md) | a440e05 / 2026-11-06T14:32:59+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/rental-status-api-contract.md](../../docs/rental-status-api-contract.md) | a9dda82 / 2026-10-14T17:48:57+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/kiosk-host-contract.md](../../docs/kiosk-host-contract.md) | 48852ef / 2026-11-27T15:33:42+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/nfc-tag-registration.md](../../docs/nfc-tag-registration.md) | a908d8a / 2026-10-14T21:46:16+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/shared-admin-kiosk-tags.md](../../docs/shared-admin-kiosk-tags.md) | 49c6cfe / 2026-11-27T15:28:15+09:00 | 역사·대체 여부 참고 |
| [docs/decisions.md](../../docs/decisions.md) | 1d8b3db / 2026-11-03T18:57:53+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [docs/ci.md](../../docs/ci.md) | 67ad291 / 2026-11-27T14:46:51+09:00 | 현재 진입점/기능 계약·결정 (이전 절은 최신 결정으로 대조) |
| [design/approved/forest-gallery-v1.1/design-images/IMAGE_INDEX.md](../../design/approved/forest-gallery-v1.1/design-images/IMAGE_INDEX.md) | 889a454 / 2026-11-27T17:00:41+09:00 | 역사·대체 여부 참고 |
| [docs/design/tagback-refined-eco-v1.3/AGENTS.md](../../docs/design/tagback-refined-eco-v1.3/AGENTS.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/asset-manifest.json](../../docs/design/tagback-refined-eco-v1.3/asset-manifest.json) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/codex-implementation-prompt.md](../../docs/design/tagback-refined-eco-v1.3/codex-implementation-prompt.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/codex-review-prompt.md](../../docs/design/tagback-refined-eco-v1.3/codex-review-prompt.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/docs/design-system.md](../../docs/design/tagback-refined-eco-v1.3/docs/design-system.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/docs/function-scope.md](../../docs/design/tagback-refined-eco-v1.3/docs/function-scope.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/docs/implementation.md](../../docs/design/tagback-refined-eco-v1.3/docs/implementation.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/docs/screen-index.md](../../docs/design/tagback-refined-eco-v1.3/docs/screen-index.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/docs/screen-specs.md](../../docs/design/tagback-refined-eco-v1.3/docs/screen-specs.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/docs/verification-gaps.md](../../docs/design/tagback-refined-eco-v1.3/docs/verification-gaps.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/README.md](../../docs/design/tagback-refined-eco-v1.3/README.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/tokens/design-tokens.css](../../docs/design/tagback-refined-eco-v1.3/tokens/design-tokens.css) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/tokens/design-tokens.json](../../docs/design/tagback-refined-eco-v1.3/tokens/design-tokens.json) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |
| [docs/design/tagback-refined-eco-v1.3/ui-quality-checklist.md](../../docs/design/tagback-refined-eco-v1.3/ui-quality-checklist.md) | Git 기록 없음 (로컬/전달 파일) | v1.3 패키지: 적용 기준 (review prompt의 수정 지침은 현 사용자 감사-only로 제외) |

## 에셋·토큰 원본 동일성

| 런타임 파일 | 전달본 SHA-256 일치 | 런타임 SHA-256 |
|---|---|---|
| [frontend/src/assets/refined-eco/backgrounds/hero-desktop.webp](../../frontend/src/assets/refined-eco/backgrounds/hero-desktop.webp) | PASS | af02d3464dc4322f3b25e352671b699dc65f843f2667d2e33a99bcac2a7927e3 |
| [frontend/src/assets/refined-eco/backgrounds/hero-kiosk.webp](../../frontend/src/assets/refined-eco/backgrounds/hero-kiosk.webp) | PASS | 45346fa78b4a223e2ef9b91c2c5ea3f259ca7d604989f081ad729364286a6452 |
| [frontend/src/assets/refined-eco/backgrounds/hero-mobile.webp](../../frontend/src/assets/refined-eco/backgrounds/hero-mobile.webp) | PASS | c9b01bd16c5e5f6b94b3af8a48b31d8e87f09a78f12101de979fbb167f18ee71 |
| [frontend/src/assets/refined-eco/brand/brand-logo.png](../../frontend/src/assets/refined-eco/brand/brand-logo.png) | PASS | a40243307df2d43fb13b4afc7b791c303d6a0468826d1db53e0a9656f6646808 |
| [frontend/src/assets/refined-eco/brand/brand-symbol.png](../../frontend/src/assets/refined-eco/brand/brand-symbol.png) | PASS | 6c350a0cfee0a5643ccbdbe011d1449dd14717de6211cdb017a8fb9099bf640a |
| [frontend/src/assets/refined-eco/decorations/botanical-leaves.webp](../../frontend/src/assets/refined-eco/decorations/botanical-leaves.webp) | PASS | 949f0a8db962b321cb423bdfd66d20b6b3b3646d9f5e7624cfb614f5d23e71a0 |
| [frontend/src/assets/refined-eco/decorations/stone-object.webp](../../frontend/src/assets/refined-eco/decorations/stone-object.webp) | PASS | c7e3ae9637c039b5a14da568ab29ffef0801a534dea87ad32ee5718b06af0c27 |
| [frontend/src/assets/refined-eco/illustrations/kiosk-rent.webp](../../frontend/src/assets/refined-eco/illustrations/kiosk-rent.webp) | PASS | 7656213f4baad2cfda9483fbbad95813d6ad559e81ceb0145553e42408e0e09a |
| [frontend/src/assets/refined-eco/illustrations/kiosk-return.webp](../../frontend/src/assets/refined-eco/illustrations/kiosk-return.webp) | PASS | 73f1977ea22f0a3fe0f4085852507c990e4927c5050284d1b49d761ac5e81c08 |
| [frontend/src/assets/refined-eco/placeholders/item-placeholder.webp](../../frontend/src/assets/refined-eco/placeholders/item-placeholder.webp) | PASS | 2e8b517cb7f81797acdac2252ea18a8455527e9207ae91cc3011eab353c716bf |

토큰 CSS byte equality: **PASS**. [frontend/src/refined-eco-tokens.css](../../frontend/src/refined-eco-tokens.css) SHA-256: 6362dae9fa98d23ab482de1dfd441785d7eed2d2905190f444ac302ec68a0c0f. 동일성은 소비·프로필 준수 증명이 아니다(F08).

## XML 테스트 집계

| 모듈 | suites | tests | failures | errors | skipped |
|---|---:|---:|---:|---:|---:|
| backend/build/test-results/test | 46 | 282 | 0 | 0 | 0 |
| nfc/reader-bridge/build/test-results/test | 7 | 17 | 0 | 0 | 0 |

## 증거 파일

아래 이미지/JSON/임시 테스트는 Git 제외인 frontend/test-results 아래 로컬 증거다. 다른 PC에서 문서만 checkout하면 이 링크가 열리지 않으므로 공유 시 별도 증거 묶음을 전달해야 한다. 기존 테스트의 이전 실행 결과가 아니라 이번 재실행 출력 디렉터리의 파일을 목록화했다. comparison.html은 기존 비교 보조 파일이므로 목록에서 제외했다.

| 증거 | 크기(bytes) | SHA-256 |
|---|---:|---|
| [frontend/test-results/audit-evidence/A01-available-empty.png](../../frontend/test-results/audit-evidence/A01-available-empty.png) | 716751 | 9dd16a44ffa693c487aab078564efb3772fd4b7f580cfc113bf1cc3ac7ef3432 |
| [frontend/test-results/audit-evidence/A02-detail-no-exit.png](../../frontend/test-results/audit-evidence/A02-detail-no-exit.png) | 180515 | 2f44dd3390ca6887c4f631e198b4f897839be9ba29c46156ffa8ad502a20a806 |
| [frontend/test-results/audit-evidence/A03-code-landscape.png](../../frontend/test-results/audit-evidence/A03-code-landscape.png) | 274137 | 6f4b06bb40e4e5e1b31f31bb8fb764196ddb35c307b915287b55887939006d1e |
| [frontend/test-results/audit-evidence/A03-code-portrait.png](../../frontend/test-results/audit-evidence/A03-code-portrait.png) | 122953 | f4efec35977b4d5feecd38624c148b6c72ba1ff53eb17de5a0a12c686e494ad8 |
| [frontend/test-results/audit-evidence/A04-create-no-image.png](../../frontend/test-results/audit-evidence/A04-create-no-image.png) | 139001 | 6942df4cec43ccfe2079d8eee9e4db8182201f397e56b46860c5639d8fc203c7 |
| [frontend/test-results/audit-evidence/A04-upload-immediate-error.png](../../frontend/test-results/audit-evidence/A04-upload-immediate-error.png) | 142892 | 065e0e5244ec4243826de2498285a15111fc0d22988c96a3a903931a49d6735e |
| [frontend/test-results/audit-evidence/A06-menu-keyboard.png](../../frontend/test-results/audit-evidence/A06-menu-keyboard.png) | 103582 | f9e653d30eb66ec369e6900886009399a5b85f457da8600200fd9b587ba91099 |
| [frontend/test-results/audit-evidence/A07-kiosk-create-form.png](../../frontend/test-results/audit-evidence/A07-kiosk-create-form.png) | 615887 | 339226d83b909937675a1f30e8b28ee7c5c910b495c05f23c1f97eb39c6600fe |
| [frontend/test-results/audit-evidence/AD-extra-accounts-1440.png](../../frontend/test-results/audit-evidence/AD-extra-accounts-1440.png) | 552207 | 9dcc8fe98f5a351da156330bbaa3793905c0400d34d8b57bea9fed6bd788ab9f |
| [frontend/test-results/audit-evidence/AD-extra-accounts-390.png](../../frontend/test-results/audit-evidence/AD-extra-accounts-390.png) | 132631 | 37169946a1394162466fa97d6e28987ec6b5a949ffed01bc6bdc94bddf1274ff |
| [frontend/test-results/audit-evidence/AD-extra-tags-1440.png](../../frontend/test-results/audit-evidence/AD-extra-tags-1440.png) | 469695 | caa6714cd49946d179f945c6d2793cc793d8b95e1b0e8eeff68062831b609a37 |
| [frontend/test-results/audit-evidence/AD-extra-tags-390.png](../../frontend/test-results/audit-evidence/AD-extra-tags-390.png) | 137165 | 381a254c90074dd653fb63aa678dfc0fa073cb48a0548d15878a633e5eb90773 |
| [frontend/test-results/audit-evidence/AD01-1440.png](../../frontend/test-results/audit-evidence/AD01-1440.png) | 173463 | 2297f3347bd6875cde2b32a9f37f036f0e00d9927c8796c7f6b50d78d9e86cf4 |
| [frontend/test-results/audit-evidence/AD01-390.png](../../frontend/test-results/audit-evidence/AD01-390.png) | 149523 | fc0e98fc060b69a024e85e5236af5a1ae258edb1eb804de16fe5a227035fdab0 |
| [frontend/test-results/audit-evidence/AD05-1440.png](../../frontend/test-results/audit-evidence/AD05-1440.png) | 534853 | 8f872b739e288fd26ff8f0f7f72c07f2b1cff7fb443c45efd717fc242dd790a4 |
| [frontend/test-results/audit-evidence/AD05-390.png](../../frontend/test-results/audit-evidence/AD05-390.png) | 141094 | 1051aecd6f509452da6edb98ae559782e2071c0c3bcc10b9967a59edd0718b52 |
| [frontend/test-results/audit-evidence/AD06-1440.png](../../frontend/test-results/audit-evidence/AD06-1440.png) | 467921 | 40857d0ce4da144bc76d8d3d5e028342c58b05936a1b93fb4ac5d361c45bc755 |
| [frontend/test-results/audit-evidence/AD06-390.png](../../frontend/test-results/audit-evidence/AD06-390.png) | 140291 | 589bc1da854e8f0ebc100b1fe57025cfc7452bc4b2b2d34d00bd645f38e526b0 |
| [frontend/test-results/audit-evidence/AD09-1440.png](../../frontend/test-results/audit-evidence/AD09-1440.png) | 526218 | b3657dc306b001efeb41775dd708bb1a9ff0b749fef3b57d8309157769c36497 |
| [frontend/test-results/audit-evidence/AD09-390.png](../../frontend/test-results/audit-evidence/AD09-390.png) | 123066 | 1ececde4be1b9819ebdcae1158548b65218418e023e2a31cb914fead8089d7eb |
| [frontend/test-results/audit-evidence/AD11-1440.png](../../frontend/test-results/audit-evidence/AD11-1440.png) | 397301 | a3b43ff14d7e16897e5a9f3083249053ca2a646fe2e70d2e7e36c8fd82947684 |
| [frontend/test-results/audit-evidence/AD11-390.png](../../frontend/test-results/audit-evidence/AD11-390.png) | 120594 | 6fbad9cfae5a8be0a70c5c787d4bc6b70055675d45414fcc38af78b3a5ba2d9d |
| [frontend/test-results/audit-evidence/AD12-1440.png](../../frontend/test-results/audit-evidence/AD12-1440.png) | 514372 | 0e94e98fa325722adca7bdad215f38557cb44114140e024dbc84b63688d6a278 |
| [frontend/test-results/audit-evidence/AD12-390.png](../../frontend/test-results/audit-evidence/AD12-390.png) | 138876 | 5139958edb3c91de717630ecda6ea60deb5f7c79e6524aa33e33a920f483eaf0 |
| [frontend/test-results/audit-evidence/admin-metrics.json](../../frontend/test-results/audit-evidence/admin-metrics.json) | 2137 | 70f348d5965ef59d415645cbefd37f16baa0bdb87d342e1d12e14e064f6aec1f |
| [frontend/test-results/audit-evidence/detail-image-metrics.json](../../frontend/test-results/audit-evidence/detail-image-metrics.json) | 253 | 9d37eaf7bf7b19885bb238ad76ea62bd5ad99bf1fd68157b79fd62fb65e16661 |
| [frontend/test-results/audit-evidence/KA02-1280x720.png](../../frontend/test-results/audit-evidence/KA02-1280x720.png) | 365359 | 0594f331142f8577aebe15b80cfea609ceeec61366505a46b97883a71c47cf66 |
| [frontend/test-results/audit-evidence/KA02-1366x768.png](../../frontend/test-results/audit-evidence/KA02-1366x768.png) | 411083 | d5c5729d1baebc9238e9d9efaddf8551ad75309d6314b7c73c15875347f20adf |
| [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png) | 779105 | 290805a23ceec23c1b8405667ddcfe0ba41634ecebc8ab990466b8f8a089ce17 |
| [frontend/test-results/audit-evidence/KA02-800x1280.png](../../frontend/test-results/audit-evidence/KA02-800x1280.png) | 230873 | 900bc279358adbb7e5641dada81bde229c90bd7ef0c64697fa13a2c83b249cc3 |
| [frontend/test-results/audit-evidence/kiosk-system-metrics.json](../../frontend/test-results/audit-evidence/kiosk-system-metrics.json) | 1322 | 6431ef728212843cf933a465fca3297d3df990adcd5b9324a576fde89d298d9a |
| [frontend/test-results/audit-evidence/menu-focus.json](../../frontend/test-results/audit-evidence/menu-focus.json) | 101 | 3fa1263b11f877a1f1183cb5e248e6800249b3769370023aed478a4c6b2ef354 |
| [frontend/test-results/audit-evidence/UM01-320.png](../../frontend/test-results/audit-evidence/UM01-320.png) | 193314 | 635f084a032a049f51bc205b227d7e7ddfc01e1f3d0d7944d491aa5cecfb8811 |
| [frontend/test-results/audit-evidence/UM01-360.png](../../frontend/test-results/audit-evidence/UM01-360.png) | 159829 | e9c72e3b8aded87cb57dc978934920df50666b8058c359cdc7d57d80f67a0621 |
| [frontend/test-results/audit-evidence/UM01-375.png](../../frontend/test-results/audit-evidence/UM01-375.png) | 201121 | 642e20a556be9b6bb71071918782064ed9127cb9e97fccbd531b1b7989367947 |
| [frontend/test-results/audit-evidence/UM01-414.png](../../frontend/test-results/audit-evidence/UM01-414.png) | 185900 | 2df8306eab9262c4f45a6c74838a6dc7cea51dd61dbacc21579fcb9ee2f53cfd |
| [frontend/test-results/audit-evidence/UM03-cancel.png](../../frontend/test-results/audit-evidence/UM03-cancel.png) | 116978 | 95eedd0ae6aaef57beea7168792df391af73a18e91e159793da8eb9dc4d7da8f |
| [frontend/test-results/audit-evidence/UM03.png](../../frontend/test-results/audit-evidence/UM03.png) | 117867 | 4230a4aae398b89d09ca94af6eec71f28eea16b408690c761dde81984eedd654 |
| [frontend/test-results/audit-evidence/UM04.png](../../frontend/test-results/audit-evidence/UM04.png) | 114843 | e1aa5cf6f5b22ef63c6fc28b681166c254f3c1d8bf204c6243115ab3a8b63c58 |
| [frontend/test-results/audit-evidence/UP-css-zoom-200.png](../../frontend/test-results/audit-evidence/UP-css-zoom-200.png) | 2877223 | ceecf482cd44707eaa2acbcb555d26ae209c9c0024208c45b09b801c01561cdd |
| [frontend/test-results/audit-evidence/UP-long-many-image-failed.png](../../frontend/test-results/audit-evidence/UP-long-many-image-failed.png) | 2174947 | 9417167fc78bf1952bff6c3e147c34b1dff11f439c05450218dedb36659bbe37 |
| [frontend/test-results/audit-evidence/zoom.json](../../frontend/test-results/audit-evidence/zoom.json) | 57 | 3a334e41f8b509bbab24301054be5bf64ecc2a437e29ce36e970454f5a2378a5 |
| [frontend/test-results/refined-eco/AD-02-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-1440.png) | 415697 | f85821f4f8b66925439a8aa553fbc1042a4ced2bb38efe5642df7163019bfcca |
| [frontend/test-results/refined-eco/AD-02-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-390.png) | 125846 | 0cdd3c154668268190a5429fcefcc470e0b6e627c3f749785e7e4e62620e70b2 |
| [frontend/test-results/refined-eco/AD-02-768.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-768.png) | 256987 | 3f23efdf4b95b9c7852d093ba84763792792590740c0a11b47760dafa5974441 |
| [frontend/test-results/refined-eco/AD-03-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-1440.png) | 352883 | cd3b82fadde0272944713a5360b08b051dfb15fffb751564bde9ba99baa8c5a2 |
| [frontend/test-results/refined-eco/AD-03-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-390.png) | 140658 | 90ed831b68e5ef319e653bd9863e304462e2930d3ee7e09b9d27bff40391d56b |
| [frontend/test-results/refined-eco/AD-03-768.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-768.png) | 208292 | c298eacf04cd38ff623efc241118e25a20008ed0ec6980e9afdc2c40977f0c3c |
| [frontend/test-results/refined-eco/AD-04-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-1440.png) | 533074 | 8651f4c4e2b31f7024d18904e764b48506300fec192cd22838b7a8ad4d233351 |
| [frontend/test-results/refined-eco/AD-04-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-390.png) | 139004 | 0f33be1f6f70d684764853d280a1d3f04e062102a1a3284d02267063cf4408dc |
| [frontend/test-results/refined-eco/AD-04-768.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-768.png) | 252696 | 4b2daeeedc78ce687e4cc6e01c4810b388ac28a209beebcdfe577b3f29d4c80e |
| [frontend/test-results/refined-eco/AD-07-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-1440.png) | 493944 | df649447f04b697747a42a37d76e929fa6a688f9212f59d51eb5f66fa6e02e80 |
| [frontend/test-results/refined-eco/AD-07-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-390.png) | 112158 | c8a720b0942596fdb033cc2030c401d176d22514889372c013b89a38b7844458 |
| [frontend/test-results/refined-eco/AD-07-768.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-768.png) | 238909 | 7485a171a1034bbfc589303b62fa62199ca4c10b61a8eb109b2c79b4b0011731 |
| [frontend/test-results/refined-eco/AD-08-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-1440.png) | 514273 | 375d23447523b2f758fdea318ac54370cbd07821a25db685d24a885bbb6921b4 |
| [frontend/test-results/refined-eco/AD-08-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-390.png) | 124762 | 3f681306a381bdd76b7207b7c072f3b9ef5f46c7c2a64bb8e119d8e6b3e0016d |
| [frontend/test-results/refined-eco/AD-08-768.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-768.png) | 249173 | ee529011fe3448aee59b8a1515c48694b080e3c3698b325d70f67c72f604dd19 |
| [frontend/test-results/refined-eco/AD-10-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-1440.png) | 488047 | 36cdf705163f85b0d575b4050b6f397b7f3ce683cccb3bbfaad02b40d31cbce3 |
| [frontend/test-results/refined-eco/AD-10-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-390.png) | 109317 | 9e8c4fe8f5e514e9f2967369ee933ca1903118066a203518695891b6fa7ecc64 |
| [frontend/test-results/refined-eco/AD-10-768.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-768.png) | 239039 | 5e3fbcc003acdc67395dbe191523d88d855323554cb943371bdfac758542ba0e |
| [frontend/test-results/refined-eco/KA-02-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KA-02-1920.png) | 779035 | 05fed6c805eac4b98d5b7f0f781867dc1b48dd8c117fd54da8667d63bd4adabb |
| [frontend/test-results/refined-eco/KS-01-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-01-1920.png) | 803238 | fbe4864cd43ce69dd9f252470c192efcdd7c952fb051fa744d1ff7abf6a67f12 |
| [frontend/test-results/refined-eco/KS-02-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-02-1920.png) | 896159 | 6968f7d6d4386e93c0e5f9220b821b57a528008ec96dc922934621c49e03ef7e |
| [frontend/test-results/refined-eco/KS-04-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-04-1920.png) | 867593 | 80038dbc53691c733526be9af9a32f4dc8188fa649bb4b5fb6824afa30971ba6 |
| [frontend/test-results/refined-eco/KS-06-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-06-1920.png) | 971412 | 17cad9762eb773e74b8a9b774c78aba8c640f3c7016d825780105db081f70009 |
| [frontend/test-results/refined-eco/KS-07-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-07-1920.png) | 894000 | 20666014e8d2b02e2b14cf34cfb3e9b7c570145b466fed53602ad2b28d696e34 |
| [frontend/test-results/refined-eco/UM-01-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-01-390.png) | 174019 | 2326c87663648e14dc4905d7e1e6dfc2307d3e9c9ee7427647fe389a88c2d354 |
| [frontend/test-results/refined-eco/UM-02-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-02-390.png) | 184345 | 00a6f506214095105f4cb65937cb25dfb7f4f2c1d9f318c65ef5244fc50a92ca |
| [frontend/test-results/refined-eco/UM-05-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-05-390.png) | 122953 | f4efec35977b4d5feecd38624c148b6c72ba1ff53eb17de5a0a12c686e494ad8 |
| [frontend/test-results/refined-eco/UM-06-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-06-390.png) | 137806 | 0d112970b889f14fe91882d87bb58dc23024cdea9a9ba2f49e71911668bb802a |
| [frontend/test-results/refined-eco/UM-07-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-07-390.png) | 130624 | c4f45e34870070a7715f82491ebbedb5e8bcb555532d2d6e6b72e2e034152b58 |
| [frontend/test-results/refined-eco/UM-08-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-08-390.png) | 125752 | ae2be00d707356929973b6bae4ea6b8f58a8c774b83df7930694d58ff29b9fe1 |
| [frontend/test-results/refined-eco/UM-09-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-09-390.png) | 131547 | b13d5d3d79233cd76836432c98167ca982905b3d2fd84a1612de5b4dec061dff |
| [frontend/test-results/refined-eco/UP-01-1024.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1024.png) | 464665 | 52721fbb6a9918aa5cedca89e625b05b1438c4ea83d4da824ef20c7730d7796f |
| [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png) | 605937 | 867b017e3bf68a961ba220ee5fa4e0b14e7f5e840aa98ca48cf4acf7863b9229 |
| [frontend/test-results/refined-eco/UP-01-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-390.png) | 176044 | 1ec1c7caa9650f2205fa91a7aa5350e50655b82434651ddec6a5a22a8874ba07 |
| [frontend/test-results/refined-eco/UP-error.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-error.png) | 713995 | 9964b54f39030677ba96222030007ca602db29570ebea5de6a1361029edbc8f7 |
| [frontend/test-results/refined-eco/UP-no-results.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-no-results.png) | 715558 | 8710cbf61e90e361f10a06e285b25223a7ebdeb9f5a54cad73bc9bb396d73e03 |
| [frontend/test-results/audit-native/native-offline.png](../../frontend/test-results/audit-native/native-offline.png) | 947477 | a0131f329010f52b13abe7a35f91f1405f6a1b28cbcfff60a996162c205e3150 |
| [frontend/test-results/audit-native/native-admin-auth.png](../../frontend/test-results/audit-native/native-admin-auth.png) | 868410 | 66a9702c801327608cdf236876fc2ba7e6889279f087bb308c5a818d70d3d0e7 |
| [frontend/test-results/audit-native/result.json](../../frontend/test-results/audit-native/result.json) | 282 | 38ce8a587ab52a6fecf0c70227f8d6911048616ce289ffcea8ec6b2b5fa21b18 |
| [frontend/test-results/audit-work/test-results/audit-evidence/results.json](../../frontend/test-results/audit-work/test-results/audit-evidence/results.json) | 13042 | 06d7aac058c994bea6c96ec393631a7fc6ca4180cd58a58f433af2d197c48df2 |
| [frontend/test-results/audit-work/audit.spec.ts](../../frontend/test-results/audit-work/audit.spec.ts) | 9751 | 3af3f4123a2edb971d59ae05afd4f91d8eb6b890888160001339d6ccc1e44f3f |
| [frontend/test-results/audit-work/audit.config.ts](../../frontend/test-results/audit-work/audit.config.ts) | 503 | 3f2c7685f47be2f9074d9d6b54120faa7e62bd06ff5adc06b54f376e9562c626 |
| [frontend/test-results/audit-work/admin-host.ts](../../frontend/test-results/audit-work/admin-host.ts) | 4432 | 1914a3cbdf174092b9b64e5a9cd45362177abf421e2710774013650eae6aa274 |
| [frontend/test-results/audit-work/native.cjs](../../frontend/test-results/audit-work/native.cjs) | 1611 | ea548e57de5b4c6204348ec3af72073e21f3d8bea925cb2101a856d480825a6b |

## 재현

기존 T01~T06/T09 명령은 본 보고서 참조. 추가 fixture 검사는 frontend에서 `node node_modules/@playwright/test/cli.js test -c test-results/audit-work/audit.config.ts`. localhost5185 임시 Vite를 테스트가 시작/종료하며 실제 API를 호출하지 않는다. T07 JSON stats expected=10, unexpected=0, flaky=0, skipped=0.

네이티브 재현은 설치본 복사·빈 프로필·현재 dist-kiosk를 전제로 하며 `native.cjs`만 실행해 새 설치본을 자동 구성하지 않는다. 설치 원본을 수정하지 말 것. 현재 0.1.6 full-host 패키지 검증과 구분한다.

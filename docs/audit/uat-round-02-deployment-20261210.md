# UAT Round 02 서버 적용 — 2026-12-10

사용자의 “서버에 적용해줘” 승인으로 **서버 API·웹 배포 완료(PASS)**. 실제 계정 로그인 완료·실물 NFC까지의 전체 인수는 **PARTIAL**이다.

## 적용 대상과 결과

- 소스: `C:/Projects/tagback`, `codex/refined-eco-v1.3`, `85ca48f`.
- 서버: `chi-server`, `C:/Services/tagback`, Compose `tagback-home`.
- API: `tagback-api:uat2-85ca48f`, `sha256:cbe1647ac5cb231255fe2e7ddf436d31137a41f21eaf5ee4bc586eb97bf1731f`.
- 웹: `tagback-web:uat2-85ca48f`, `sha256:66147a849a4d0036ebb194ecace87d109a6dd23b26ce4955fd56a1bb1f66ea74`.
- 커밋된 소스의 git archive만 전달하여 서버에서 API bootJar와 웹 TypeScript/Vite 빌드 성공. `VITE_USER_DOMAIN_ROUTING=enabled` 유지. 재빌드 context도 이번 source로 갱신했다.
- V24/V25 Flyway 마이그레이션 성공. API→웹 순서로 `--no-deps --no-build --wait` 전환, API·웹·DB 모두 healthy.
- PC 콜백 `TAGBACK_KAKAO_PC_REDIRECT_URI=https://tagback.chiro1.cloud/api/v1/auth/kakao/callback` 추가. 기존 모바일 콜백·두 Origin 허용·host-only 쿠키 정책 유지.
- DB 컨테이너 ID와 nginx 설정 SHA-256 동일. nginx -t 성공. Caddy/DNS/TLS 설정·비밀값·운영 계정은 변경하지 않았다.
- **사용자3 / 물품20 / 대여0 / 태그0 유지**, 삭제 계정0·삭제 감사0. 모든 물품 TAG_PENDING 유지. 공개 목록0은 태그 미등록 물품을 공개하지 않는 기존 정책의 결과이며 데이터 손실이 아니다.
- 설치된 Windows 키오스크 앱은 교체하지 않았다. 서버 `/kiosk` 웹은 새 번들이며 설치 앱 내장 UI는 별도다. 원격 Git push/병합 없음. 미추적 `docs/design/` 보존.

## 백업과 배포 증거

서버 `C:/Services/tagback/deploy/uat2-20261210-85ca48f/`에 source.tar/source, build/apply.ps1, compose.before.yaml/compose.next.yaml, nginx.before.conf, before.json, counts-before/after.txt, verification.txt, build-api/web.log, rollout-api/web.log 보존.

- DB custom-format 백업: `database-before.dump`.
- DB 백업 SHA-256: `C7B267A42876BA4B31229B5BBD358FF2FB9B036B66A562F01B6C83B2BA8A82D0`.
- `pg_restore --list` 읽기 성공, 실제 복원 시험은 미실행. 백업은 서버에만 보존했다.
- 소스 archive SHA-256: `F83E1F132D215787A5AA85008F38F28A9BE2158EFD7569F0DB00E7EF84F48046`; 로컬/서버 일치.
- 원격 Docker Desktop 자격 증명 저장소 오류는 공개 이미지를 위한 릴리스별 익명 Docker CLI 설정으로 해소했다. 기존 사용자 Docker 설정/저장 자격 증명을 변경하지 않았다. 최초 실패는 배포 전이어서 운영 서비스에 영향이 없었다.
- PowerShell 파일 실행 정책은 변경하지 않고 준비된 명령을 원격 명령 인터페이스로 실행했다.

## 실제 HTTPS·브라우저 검증

mock/fixture·DNS 강제 매핑·TLS 검증 해제 없이 실제 두 도메인에 접속했다. 새 브라우저 컨텍스트에서 검증했으며 운영 계정 입력/회원 삭제/대여/태그 쓰기는 하지 않았다. 카카오 진입 점검에 따른 OAuth 시도 기록만 생성했다.

| 항목 | 결과 |
|---|---|
| PC1440×900 공개 화면·Modal | PASS, 새 로그인 UI 캡처/직접 열람 |
| 모바일390×844 apex→m·Bottom Sheet | PASS, 이용 코드 탭에서 현재 목록 위 로그인 |
| 관리자 PC1440×900 로그인 | PASS, apex 유지; 관리자 인증 완료/CRUD는 이번 운영 검증에서 미실행 |
| 브라우저 키오스크1920×1080 | PASS, 시작 화면 무스크롤; 설치 앱/실물 거래 아님 |
| 4화면 JS 오류/가로 넘침 | pageerror0, 가로 넘침 없음 |
| PC 카카오 로그인 진입 | PASS, accounts.kakao.com 로그인 화면, KOE/앱 설정 오류 없음, authorize의 redirect_uri가 apex 콜백 |
| 모바일 카카오 로그인 진입 | PASS, accounts.kakao.com 로그인 화면, KOE/앱 설정 오류 없음, redirect_uri가 m 콜백 |
| 서버 시도별 콜백 저장 | PASS, DB에 apex/m 각각의 redirect_uri 저장 확인 |
| 실제 계정 로그인·가입·콜백 완료 | BLOCKED/미실행, 실제 계정으로 사용자 확인 필요 |
| 두 호스트 health / catalog | 각각200 |
| 두 호스트 비인증 admin/users | 각각401 |
| 두 호스트 /api/v1/dev | 각각404 |

검증 스크립트 초안에서 `/dev`를 검사한 것은 잘못된 경로였다. 실제 보호 대상 `/api/v1/dev`로 정정하여 전후404를 확인했다. 서버 보안 설정을 수정해서 통과시킨 것이 아니다.

로컬 증거: `frontend/test-results/uat2-deploy-20261210/`의 before/after-results.json 및 PNG. Git 제외 산출물이다.

- [PC 전](../../frontend/test-results/uat2-deploy-20261210/before-pc.png) / [후 Modal](../../frontend/test-results/uat2-deploy-20261210/after-pc-login.png)
- [모바일 전](../../frontend/test-results/uat2-deploy-20261210/before-mobile.png) / [후 Sheet](../../frontend/test-results/uat2-deploy-20261210/after-mobile-login.png)
- [PC 카카오 진입](../../frontend/test-results/uat2-deploy-20261210/after-pc-kakao-entry.png) / [모바일 진입](../../frontend/test-results/uat2-deploy-20261210/after-mobile-kakao-entry.png)
- [관리자](../../frontend/test-results/uat2-deploy-20261210/after-admin.png) / [키오스크 웹](../../frontend/test-results/uat2-deploy-20261210/after-kiosk.png)

## 복구 및 남은 인수

이전 API는 deleted_at 필터를 알지 못한다. **삭제·재가입 데이터가 생성된 뒤 이전 API로 단순 롤백하거나 V24/V25를 제거하지 않는다.** API 문제는 쓰기 중지·전진 수정 또는 검증한 복구 계획으로 처리한다. DB 백업으로 현재 DB를 임의 덮어쓰지 않는다.

웹만 복구해야 할 경우 이후 설정 변경을 대조한 뒤 웹 image만 `tagback-web:mobile-93abdc6`으로 되돌리고 `docker compose -p tagback-home -f compose.home.yaml up -d --no-deps --no-build --wait web`를 사용한다. API/DB 마이그레이션은 유지한다. 이번 배포는 정상 완료되어 복구 명령을 실행하지 않았다.

사용자는 PC/모바일에서 새로고침 후 로그인 완료와 물품 조회 이동을 확인할 수 있다. 관리자에서는 상세 이미지 관리, 갱신 중 초안 유지, 역할/상태 표시를 확인한다. 논리 삭제는 테스트 전용 계정과 미반납 없는 조건에서 검수하고 실제 운영 회원은 삭제하지 않는다. 실휴대폰·물리 NFC·설치 앱 교체/재부팅은 별도 검증으로 남긴다.

코드·격리 테스트 전체 결과는 [UAT 2차 수정 보고서](uat-round-02-fixes.md), 정책은 [변경 명세](../uat-round-02-spec.md)를 따른다. 기존 보고서의 ‘당시 미배포’ 이력은 보존하며 이번 후속 보고서를 최신 운영 적용 근거로 삼는다.

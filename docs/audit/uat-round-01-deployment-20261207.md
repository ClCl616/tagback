# UAT Round 01 서버 적용 기록

2026-12-07 21:32 KST. 사용자의 “서버 PC에 적용해줘” 승인으로 기존 운영 PC에 UAT 웹을 적용했다. **서버 웹 적용 PASS / 실환경 전체 인수 PARTIAL**.

## 적용과 보존

- 소스: `C:/Projects/tagback`, `codex/refined-eco-v1.3`, `0dbdeb849b6cee647794e5ae8709e3ca3c963586`.
- 서버: `chi-server`, `C:/Services/tagback`, Compose `tagback-home`.
- 웹 이미지: `tagback-web:uat01-0dbdeb8`, ID `sha256:e15adcad3a14a8d8b799b74874347934187a7b6682411f04a10df8ca7ac9b346`.
- 커밋 소스 git archive에서 Docker TypeScript/Vite 빌드 성공. `VITE_USER_DOMAIN_ROUTING=disabled`. 이미지 아카이브 SHA-256 및 서버 이미지 ID 대조 성공.
- Compose의 웹 이미지 한 항목만 교체하고 `up -d --no-deps --no-build --wait --wait-timeout 180 web` 수행. 웹/API/DB healthy.
- API와 DB 컨테이너 ID, 운영 nginx 해시 보존. API/DB 재시작, 스키마·인증·프록시·DNS·비밀 설정 변경 없음.
- 전후 users3/items0/rentals0/nfc_tags0 동일. 운영 테스트 물품 추가 없음.
- 설치된 Windows 키오스크 앱은 이번 서버 웹 배포 대상이 아니다. 브라우저 `/kiosk`에는 새 웹이 적용됐지만 설치 앱의 내장 UI는 별도 교체가 필요하다.
- 원격 Git push/병합 없음. 미추적 `docs/design/` 보존.

## 백업과 복구

서버 `C:/Services/tagback/deploy/uat-round-01-20261207-0dbdeb8/`에 source.tar/source, images.tar/images.sha256, compose.before.yaml, nginx.before.conf, before.json/after.json, counts-before.txt/counts-after.txt, apply.ps1, rollout.log 보존.

DB custom dump `database-before.dump` SHA-256: `76971019E08509168AAA8B6DCA519C56D1B6BB09A4EC60D4307C81D3586D8475`. pg_restore 목록 읽기 성공; 실제 복원 시험 미실행. 백업은 서버에만 보존한다.

복구 시 이후 설정 변경이 없는지 확인하고 `compose.before.yaml`을 루트 `compose.home.yaml`에 복원한 뒤 서버 루트에서 아래를 실행한다. 이전 이미지도 보존했다. DB 복원은 필요하지 않다.

```powershell
docker compose -p tagback-home -f compose.home.yaml up -d --no-deps --no-build --wait --wait-timeout 180 web
```

운영 Compose의 기존 build 경로는 변경하지 않았다. 이 배포는 검증된 이미지로 `--no-build` 실행하는 방식이다. 이후 재빌드할 때는 이번 릴리스 source의 `deploy/compose/web.Dockerfile`과 명시적인 routing 빌드 인자를 사용해야 한다.

## 운영 HTTPS 검증

실제 `https://tagback.chiro1.cloud`에 접속했다. API mock/fixture 없는 읽기 전용 브라우저 검증이다.

| 항목 | 결과 | 범위 |
|---|---|---|
| PC1440×900 / 모바일390×844 물품 조회 | PASS | 실제 빈 목록, 렌더 캡처 및 직접 열람 |
| 모바일 로그인 / 관리자 PC·모바일 로그인 | PASS | 진입 화면 HTTP200, 인증 완료 미실행 |
| 브라우저 키오스크1920×1080 | PASS | 시작 화면 직접 열람, 문서 높이1080/너비1920, 스크롤 없음; 실물 거래 미실행 |
| 6화면 JS 실행/가로 넘침 | PASS | pageerror0, 가로 넘침 없음 |
| PC 팝업 Escape·일반 닫기 후 reload·다시 열기 | PASS | 일반 닫기는 같은 세션에서 재노출 없음 |
| 일주일 숨김 저장 | PASS | 선택 직후 남은 시간604799961ms 확인; 실제 7일 경과 대기 미실행 |
| 모바일 이용 코드 탭 | PASS | 비로그인 접근 시 로그인 화면 이동 |
| 모바일390×844→844×390 회전 | PASS | 이용 코드 탭 유지, 기존 apex 호스트 유지 |
| health / 비공개 items·admin/users / dev | PASS | 각각200 / 401·401 / 404 |
| 새 정적 자산 제공 | PASS | JS `index-CiZWK6qO.js`, 빌드 CSS `index-XwrX1WqE.css` |

테스트 스크립트의 최초 체크박스 선택자가 두 요소를 찾아 실패했다. ‘일주일간 보지 않기’ 이름으로 한정한 뒤 재실행 통과했으며 앱 수정은 없다.

증거는 로컬 Git 제외 `frontend/test-results/uat-deploy-20261207/`의 before/after 캡처, before-checks.json/after-checks.json, interaction.json 및 검증 스크립트에 있다. 이전 구현 회귀 검증은 [UAT 수정 보고서](uat-round-01-fixes.md)를 참조한다. 이번 배포에서는 변경 없는 전체 단위 테스트를 반복하지 않았다.

## 잔여 제한과 다음 확인

- **BLOCKED:** `m.tagback.chiro1.cloud` DNS 재조회 NXDOMAIN. 모바일 도메인 자동 이동은 disabled 유지. PC 안내 팝업의 QR/주소는 승인된 m 주소이므로 DNS·TLS 구성 전 접속할 수 없다. 현재 스마트폰은 기존 `https://tagback.chiro1.cloud/mobile/items`를 사용한다.
- [모바일 도메인 설정 절차](uat-round-01-domain-setup.md)에 따라 DNS/TLS/카카오 Redirect URI/API 설정을 준비한 뒤 routing enabled 이미지로 전환해야 한다. 외부 도메인 적용 완료로 처리하지 않는다.
- 실제 카카오 완료·가입·이용 코드 발급, 관리자 CRUD/이미지, 실제 NFC/대여·반납, 실휴대폰 및 설치 앱 UAT 적용은 이번 운영 확인 범위 밖이다.
- 운영 물품은 기존대로0개다. 테스트20개는 이전 격리 DB에서만 검증했고 운영에 추가하지 않았다.

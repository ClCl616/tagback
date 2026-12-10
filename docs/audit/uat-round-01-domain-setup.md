# UAT Round 01 모바일 도메인 적용 절차

> **2026-12-10 13:40 KST:** DNS/HTTPS 정상화 확인 후 API 콜백·허용 Origin, nginx, 자동 이동 enabled 웹 이미지까지 운영 적용 완료. 실제 운영 모바일/PC 이동 및 카카오 로그인 화면 진입 확인. 실제 계정 인증 완료는 사용자 검증이 남는다. [후속 적용 결과](mobile-domain-rollout-20261210.md#후속--1340-kst-자동-이동-활성화)를 참조한다.

> 2026-12-10 후속: [실제 서버 적용 기록](mobile-domain-rollout-20261210.md)을 참조한다. DNS 등록과 Caddy 호스트 추가는 진행됐지만 외부 DNS 불일치로 인증서 발급이 차단되어 API/웹 전환은 미활성이다. 아래는 12월7일 당시 이력이다. 카카오 콘솔의 현재 등록 위치는 앱 → 플랫폼 키 → 사용 중인 REST API 키 → 리다이렉트 URI이며, 서버 REST API 로그인에서 JavaScript SDK 도메인 추가는 필수가 아니다.

2026-12-07 · 상태 **PARTIAL**. 이 문서는 실행 준비이며 DNS·카카오 콘솔·운영 Caddy/Compose를 변경하지 않았다. 코드의 도메인 이동도 기본 disabled다.

## 확인된 현재 환경

- DNS 조회: `m.tagback.chiro1.cloud`는 ‘DNS 이름이 없습니다’ 응답. TLS/실제 모바일 도메인 접근은 BLOCKED.
- 운영 PC `chi-server`, `C:/Services/tagback/compose.home.yaml`, 프로젝트 `tagback-home`.
- 현재 web upstream 바인딩 `127.0.0.1:18080:8080`, 컨테이너 nginx 설정 `deploy/home/nginx.conf`.
- 실행 중 TLS 진입점은 Caddy: `C:/Services/chi-hub-caddy/caddy.exe`, 설정 `C:/Services/chi-hub-caddy/Caddyfile`. 다른 서비스도 사용하는 공용 파일이므로 TagBack 블록만 변경한다.
- 읽기 전용 확인값: `TAGBACK_KAKAO_REDIRECT_URI=https://tagback.chiro1.cloud/api/v1/auth/kakao/callback`, `TAGBACK_AUTH_ALLOWED_ORIGINS=https://tagback.chiro1.cloud`.
- 저장소 `deploy/compose/nginx.conf`는 localhost TLS 개발 구성이다. 이를 운영 `deploy/home/nginx.conf`에 덮어쓰지 않는다.
- 쿠키는 host-only `__Host-`/Secure/HttpOnly. 단일 고정 Kakao redirect URI를 사용한다. 무조건 apex→m 프록시 리다이렉트를 걸면 기존 OAuth state/세션 쿠키를 잃는다.

## 담당자가 수행할 순서 (배포 승인을 받은 뒤)

1. 현재 DNS/Caddyfile/Compose와 이미지 ID를 백업하고 진행 중 카카오 인증을 완료할 시간을 둔다. 기존 세션·서명 키·DB는 보존한다.
2. DNS 관리 콘솔에서 `chiro1.cloud` 영역의 호스트 `m.tagback`에 CNAME 대상 `tagback.chiro1.cloud`를 추가한다. 기존 A/AAAA와 충돌하면 중복 레코드를 만들지 않는다. 권한이 있는 DNS 담당자가 실제 기존 외부 진입점과 동일한지 확인한다.
3. 운영 Caddyfile의 기존 `tagback.chiro1.cloud` 사이트 설정을 확인한다. 그 TagBack 사이트의 보안 헤더·route·upstream 정책을 그대로 유지하며 `m.tagback.chiro1.cloud` 사이트를 추가하고 동일한 web upstream으로 연결한다. 새 호스트도 ACME HTTPS 인증서 발급이 되도록 기존 80/443 접근 경로를 확인한다. 인증서 검증을 끄지 않는다.
4. 서버에서 `C:/Services/chi-hub-caddy/caddy.exe validate --config C:/Services/chi-hub-caddy/Caddyfile`을 통과한 뒤 같은 실행 계정/기존 운영 절차로 reload한다. 공용 Caddy 전체를 중지하거나 다른 사이트를 교체하지 않는다. `Resolve-DnsName m.tagback.chiro1.cloud`와 정상 TLS로 `/api/v1/kiosk/health`, `/mobile/items`의 200을 확인한다. `/api` 요청이 index.html로 떨어지지 않아야 한다.
5. 카카오 개발자 콘솔 → 해당 앱 → 카카오 로그인 → Redirect URI에 정확히 `https://m.tagback.chiro1.cloud/api/v1/auth/kakao/callback`을 등록한다. 앱의 웹 사이트 도메인 설정에도 `https://m.tagback.chiro1.cloud`를 추가한다. 기존 apex URI는 롤백/기존 승인 내역을 위해 당장 삭제하지 않는다. 클라이언트 ID/secret/닉네임 동의 설정은 유지한다.
6. 전환 창에서 API 설정을 `TAGBACK_KAKAO_REDIRECT_URI=https://m.tagback.chiro1.cloud/api/v1/auth/kakao/callback`, `TAGBACK_AUTH_ALLOWED_ORIGINS=https://tagback.chiro1.cloud,https://m.tagback.chiro1.cloud`로 변경한다. 기존 Origin이 더 있으면 필요한 값은 유지한다. 와일드카드·null Origin·쿠키 Domain 확장은 금지한다. 같은 호스트 `/api` 프록시를 사용하므로 광범위한 CORS 추가는 필요 없다.
7. 웹을 `VITE_USER_DOMAIN_ROUTING=enabled`로 **빌드**한다. Vite 값은 실행 시 환경변수만 바꿔서는 적용되지 않는다. 저장소 Dockerfile은 `--build-arg VITE_USER_DOMAIN_ROUTING=enabled`를 지원한다. 예: `docker build -f deploy/compose/web.Dockerfile --build-arg VITE_USER_DOMAIN_ROUTING=enabled -t tagback-web:uat01-mobile .` (승인된 소스 폴더에서). 빌드 후에도 운영 nginx 볼륨·비밀 파일·DB·기존 키오스크 주소는 보존한다.
8. 승인된 배포 절차로 API 설정/새 웹 이미지 적용 후 아래 검사를 한다. 이 작업에서는 2~8단계를 실행하지 않았다.

## 전환 정책과 검사표

각 행의 실제 결과·기기·시각·스크린샷을 기록한다. 현재 실도메인 결과는 모두 BLOCKED다.

| 검사 | 기대 결과 | 실제 결과/증거 |
|---|---|---|
| 새 모바일 apex `/mobile/items?q=우산` | m의 동일 경로·쿼리, 한 번만 이동 | BLOCKED / ____ |
| 모바일 m 직접 방문·가로 회전 | 모바일 기능 유지, 코드·세션 재발급 남발 없음 | BLOCKED / ____ |
| Android 태블릿, iPad desktop UA | touch/UA로 모바일 판정, 폭만으로 PC 전환 없음 | BLOCKED / ____ |
| PC apex 및 PC m 직접 방문 | apex 공개 물품 조회; 개인 탭/인증 API 요청 없음 | BLOCKED / ____ |
| apex 유효 세션 | 기존 호스트에서 세션 보존. 강제 이동하지 않음 | BLOCKED / ____ |
| 기존 apex 세션 만료·계정 변경 | 새 로그인 버튼은 m 로그인으로 이동 후 카카오 로그인. 계정 변경은 m에서 ‘다른 카카오 계정 사용’ 선택 | BLOCKED / ____ |
| 새 m 로그인·신규 등록 | m에서 OAuth 시작→m 콜백→m `/mobile/items`, Secure host-only 쿠키 | BLOCKED / ____ |
| 취소/실패/가입 대기 | 원래 호스트에서 복귀·재시도, 콜백 URL에 일반 리다이렉트 금지 | BLOCKED / ____ |
| `/admin`, `/api/*`, `/kiosk` | 사용자 기기 리다이렉트 비적용, 기존 권한/연결 유지 | BLOCKED / ____ |
| 네트워크/세션 확인 장애 | 리다이렉트하지 않고 기존 오류·복구 흐름 | BLOCKED / ____ |

기존 apex 로그인 세션을 m에 자동 이전하지 않는다. 이는 HttpOnly host-only 보안을 보존하기 위한 명시적 전환 예외다. 기기 판별은 보안 권한 검사에 사용하지 않는다. 특수 UA/데스크톱 모드는 실기기 검수 대상으로 남긴다.

## 실패 시 복구

새 웹 이미지를 이전 이미지로 되돌리고 이전 API Origin/redirect URI 설정을 복원한다. Caddy는 백업의 TagBack 블록을 복구·validate·reload한다. 기존 DB/사용자/물품/태그/암호화 키를 초기화하지 않는다. 완료되지 않은 OAuth는 원래 URI/쿠키 호스트와 일치해야 하므로 설정 전환 중 진행되던 인증은 안전하게 다시 시작한다. 운영 장애 중 즉흥적으로 인증서/Origin/권한 검사를 해제하지 않는다.

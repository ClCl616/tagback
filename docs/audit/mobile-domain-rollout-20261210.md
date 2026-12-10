# 모바일 도메인 서버 설정 적용 — 2026-12-10

> **13:40 KST 후속: 서버 전환 완료 / 실제 계정 로그인 완료는 미검증.** 사용자의 DNS 해결 확인 및 자동 이동 활성화 요청으로 아래 준비된 설정을 적용했다. 이전 BLOCKED 기록은 당시 이력으로 보존한다. 상세 결과는 문서 끝의 후속 절을 참조한다.

상태 **PARTIAL / 인증서 발급 BLOCKED**. 사용자의 서버 미적용 설정 전체 작업 승인으로 실행했다. 정상 HTTPS 확인 전에는 자동 이동과 OAuth 콜백을 전환하지 않는다.

## 대상과 현재 상태

- 로컬 `C:/Projects/tagback`, 브랜치 `codex/refined-eco-v1.3`, 소스 기준 `93abdc6` (UAT 구현 `0dbdeb8`). 미추적 `docs/design/` 보존.
- 운영 `chi-server`, `C:/Services/tagback`, 프로젝트 `tagback-home`.
- 실제 적용: Caddy TagBack 사이트 호스트에 `m.tagback.chiro1.cloud` 추가. 기존 TagBack 보안 헤더·dev 차단·upstream과 다른 서비스 설정 유지. validate 및 reload 성공.
- 준비 완료, 미활성: 모바일 OAuth 콜백, 두 호스트 Origin 허용, nginx 호스트 전달, 자동 이동 enabled 웹 이미지.
- 기존 Compose/nginx는 백업과 SHA-256 동일. API/웹/DB 실행 이미지 유지 및 모두 healthy. DB users3/items20/rentals0/tags0 유지. 업무 데이터 변경 없음.
- 설치된 Windows 앱 교체, DNS 콘솔 변경, 카카오 콘솔 변경, 원격 Git push/병합 없음.

## 외부 차단 근거

2026-12-10 13:19~13:29 KST 확인:

- 권한 NS ns1~ns4.hosting.co.kr 및 실제 IP 121.254.170.11 / 121.254.170.12 / 43.201.141.93 모두 CNAME `m.tagback.chiro1.cloud → tagback.chiro1.cloud`, A `222.239.138.104` 반환.
- 공개 DNS 1.1.1.1 / 8.8.8.8, Google DNS-over-HTTPS도 정상 응답.
- 현재 PC의 통신사 DNS 203.248.252.2 / 164.124.101.2에서는 NXDOMAIN. 로컬 DNS 캐시 삭제 후에도 동일.
- Caddy의 Let's Encrypt 검증은 일부 해외 검증 요청을 서버에서 정상 처리하지만 secondary validation에서 NXDOMAIN 오류. 네 차례 발급 시도 후에도 동일. Caddy 로그의 오류: `During secondary validation: DNS problem: NXDOMAIN looking up A for m.tagback.chiro1.cloud`.
- 정상 인증서 검증을 유지한 curl `--resolve` 연결도 TLS 핸드셰이크 실패. 인증서 검증 비활성화나 임시 자체서명 인증서로 우회하지 않았다.
- 기존 apex HTTPS는 HTTP200 유지. 정확한 외부 DNS 캐시 만료 시점은 확인할 수 없어 완료 시각을 약속하지 않는다.

Caddy 자체의 인증서 자동 재시도는 계속된다. 별도의 자동 배포 작업은 예약하지 않았다. 인증서가 발급되어도 아래 API/웹 전환은 아직 별도 실행해야 한다.

## 준비한 배포물과 검증

서버 `C:/Services/tagback/deploy/mobile-domain-20261210/`:

- `compose.before.yaml`, `nginx.before.conf`, `Caddyfile.before`, `before.json`, `counts-before.txt`, `counts-after.txt`.
- `database-before.dump` custom-format 백업. SHA-256 `B4F5F736DD7167C2637785223117060D62D97E04DE58BEA47F139086C483422C`. 실제 복원 시험 미실행.
- `source.tar`, `source/`: 커밋 소스만 전달. 사용자 미추적 자료·비밀 파일 제외.
- `compose.next.yaml`, `nginx.next.conf`: 다음 전환 후보. Compose config 및 격리 nginx -t 통과. web build 경로와 enabled 빌드 인자도 다음 소스로 갱신해 재빌드 시 disabled 복귀를 방지한다.
- `apply.ps1`: HTTPS health200 검사 후에만 변경, 실패 시 기존 Compose/nginx 복구 및 api/web 롤백. DB는 재생성하지 않는다. PrepareOnly는 후보 작성·검증만 수행한다.
- 새 이미지 `tagback-web:mobile-93abdc6`, ID `sha256:29d665e87dbe612f3828403b8335693f906ad81b54957889fea99ed08339bcc2`. TypeScript/Vite 빌드 성공, enabled JS `index-CDkIiZtY.js`.
- 로컬 Docker가 실행 불가능하여 서버의 별도 빈 Docker CLI 설정으로 공개 베이스 이미지를 빌드했다. 첫 시도의 이전 Dockerfile 경로를 수정해 실제 ARG를 소비하는 릴리스 Dockerfile로 재빌드했다. 잘못된 중간 이미지는 운영에 적용하지 않았다.

프론트엔드 단위53 PASS, 격리 도메인 E2E3 PASS(PC m→apex, 모바일 apex→m와 회전, 기존 apex 세션 보존과 새 로그인 호스트). 실제 운영 m 화면 렌더/카카오 진입은 HTTPS 미준비로 BLOCKED. 이를 실제 로그인 완료로 처리하지 않는다.

검증 스크립트 초안의 OAuth 쿠키·응답 읽기 포함 명령은 자동 승인 검토에서 상세 사유 없이 차단됐다. 비밀값을 읽지 않는 공개 화면·로그인 버튼 중심 스크립트로 대체했으며 TLS 준비 전 실행하지 않았다. 스크립트와 산출물은 로컬 Git 제외 `frontend/test-results/mobile-domain-20261210/`에 있다.

## 재개 및 복구

1. 정상 DNS 조회와 인증서 검증을 켠 `https://m.tagback.chiro1.cloud/api/v1/kiosk/health`의 HTTP200 확인. 실패가 지속되면 DNS 업체에 위 권한 NS와 통신사/해외 검증 결과 차이를 전달한다.
2. 당시 운영 설정이 백업 이후 변경되지 않았는지 먼저 대조한다. 사용자 승인한 두 Kakao URI는 유지한다. REST API 방식에서는 JavaScript SDK 도메인 추가가 필수는 아니다.
3. 서버의 검토된 apply.ps1을 기존 운영 PowerShell 절차로 실행한다. 스크립트는 유효 TLS를 요구한다. 이 작업에서는 서버 실행 정책을 변경하지 않았다.
4. 실제 모바일 apex→m, PC m→apex, query 보존/회전/코드 접근, 관리자·API·키오스크 경로, 카카오 로그인 진입/완료/취소를 재검증한다. 카카오 실제 인증 완료는 사용자 참여가 필요하다.
5. 복구가 필요하면 이후 변경을 먼저 대조하고 Compose/nginx 백업을 복원 후 `docker compose -p tagback-home -f compose.home.yaml up -d --no-deps --no-build --wait api web` 실행. Caddy는 해당 TagBack 변경만 복구·validate·reload한다. DB를 과거 백업으로 덮어쓰지 않는다.

전체 모바일 도메인 전환을 완료로 표시하지 않는다. 이미 정상인 기존 로그인·사용자 데이터·키오스크 연결을 보존한 상태다.

## 후속 — 13:40 KST 자동 이동 활성화

- 일반 DNS와 정상 TLS 검증으로 모바일 health200 확인. DNS 강제 매핑/인증서 검증 우회 없이 접속 성공.
- 운영 Compose/nginx가 준비 당시 백업과 동일하고 새 이미지 ID가 일치함을 확인 후 apply.ps1 실행. API/웹 재생성 및 healthy 확인. DB 컨테이너는 보존했다.
- 웹 `tagback-web:mobile-93abdc6` 적용, `VITE_USER_DOMAIN_ROUTING=enabled` 빌드. 재빌드 경로와 인자도 운영 Compose에 반영.
- API `TAGBACK_KAKAO_REDIRECT_URI=https://m.tagback.chiro1.cloud/api/v1/auth/kakao/callback`, 허용 Origin은 기존 apex와 m 두 값. 와일드카드/Cookie Domain 확장 없음. API 이미지는 기존 refined-75eb7e7 유지.
- nginx server_name에 두 호스트 명시, API Host 헤더는 요청 $host 전달. nginx -t 통과.
- 데이터 users3/items20/rentals0/tags0 유지. 앱 기능·디자인 코드 변경 없음. 실제 카카오 로그인 시도 시작에 필요한 정상 OAuth 흐름 기록 외 업무 데이터 생성 없음.

| 실제 운영 검증 | 결과 |
|---|---|
| 모바일390×844 apex→m | PASS, 검색 query 보존 |
| 모바일844×390 회전 | PASS, 이용 코드 탭 유지 |
| PC1440×900 m→apex | PASS, 공개 조회 화면 |
| 관리자 로그인1440×900 | PASS, apex 유지 |
| 브라우저 키오스크1920×1080 | PASS, apex 유지; 실물 NFC 거래 미실행 |
| 위 화면 JS/가로 넘침 | pageerror0, 가로 넘침 없음 |
| m의 카카오 로그인 버튼 | PASS, accounts.kakao.com 실제 로그인 화면 진입, KOE/앱 설정 오류 없음 |
| 실제 계정 로그인·가입·콜백 완료 | 미검증, 사용자 실제 기기로 확인 필요 |
| 두 호스트 health/catalog | 각각200 |
| 두 호스트 비로그인 admin/users | 각각401 |
| 두 호스트 dev 경로 | 각각404 |

실제 모바일 화면과 카카오 로그인 진입 캡처를 직접 열람했다. 증거: 로컬 Git 제외 `frontend/test-results/mobile-domain-20261210/results.json`, `api-checks.json`, `mobile-redirect.png`, `pc-from-mobile.png`, `admin.png`, `kiosk.png`, `kakao-entry.png`. results의 dnsOverride=false. 기존 apex 로그인 세션 예외는 앞선 격리 E2E로 확인한 것이며 실제 사용자 세션 전수 시험은 아니다.

현재 새 모바일 접속은 m으로 이동한다. 유효한 apex 세션은 기존 정책상 강제 이전하지 않는다. PC의 m 접근은 apex로 돌아가며 관리자/API/키오스크 경로는 사용자 웹 리다이렉트 대상이 아니다. 설치형 Windows 앱은 교체하지 않았다. 원격 Git push/병합 없음.

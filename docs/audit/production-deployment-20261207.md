# Refined Eco v1.3 운영 서버 적용 기록

2026-12-07 18:57경(KST). 사용자의 “현재 사용 중인 운영 서버 PC에 바로 적용” 명시적 승인에 따라 실행했다. 이전 문서의 미배포 기록은 당시 이력이며 이번 승인이 서버 적용 범위를 추가한다. 실환경 수동 인수 전체 PASS를 의미하지 않는다.

## 적용 대상과 결과

- 서버: `chi-server`, `C:/Services/tagback`, Compose 프로젝트 `tagback-home`.
- 구현 기준75eb7e7, 전달 소스 아카이브8646fd3(추가 변경은 검증 안내 문서). 로컬 브랜치 `codex/refined-eco-v1.3`.
- API: `tagback-api:refined-75eb7e7`, 이미지 `sha256:b4976b06652d2ac86b64355e39aefe0f0d56ca6270e843ad79146506f2ebc3f8`.
- 웹: `tagback-web:refined-75eb7e7`, 이미지 `sha256:d588a51925f805369e828a0169ad918473c560fb2eb93baeb8e38e62e0e584d2`.
- 결과: 웹/API/DB 모두 healthy. API와 웹만 `--no-deps --no-build --wait`로 재생성했다. 단일 서버 재시작 방식이며 무중단 배포라고 주장하지 않는다.
- 운영 도메인·Origin·카카오/NFC/DB 비밀 파일·프록시·DB 소유자/앱 사용자 분리·로그 설정을 보존했다. `compose.home.yaml`의 웹/API 이미지 및 빌드 소스 경로만 새 릴리스로 변경했다.
- DB 컨테이너 ID 보존, V1~V23 마이그레이션 SHA-256 대조 동일. 서버도 `No migration necessary` 확인.
- 전후 데이터 수: users3→3, items0→0, rentals0→0, nfc_tags0→0. 업무 데이터 생성/삭제/태그 쓰기 없음. 목록의0개 표시는 기존 DB 상태다.

## 빌드·백업·적용

운영 SSH의 Docker credential helper가 로그인 세션 오류로 빌드하지 못해 로컬 Docker로 같은 소스를 빌드했다. API bootJar, 웹 TypeScript/Vite Docker 빌드 성공. 두 이미지를 docker save/scp/load로 전달하고 아카이브 SHA-256 및 로컬/서버 이미지 ID 일치를 확인했다. 기존 운영 이미지는 삭제하지 않았다. Git 원격 push/병합은 수행하지 않았다.

서버 보존 위치: `C:/Services/tagback/deploy/refined-eco-20261207-8646fd3/`

- `database-before.dump`: pg_dump custom format. pg_restore 목록 읽기 성공. SHA-256 `EFE97211D4A82A289FC008BEAB4C8CA38BE0033F179B69306053E4382B22A868`. 실제 복원 시험은 이번에 수행하지 않았다.
- `compose.before.yaml`, `nginx.before.conf`, `before.json`: 기존 설정/이미지/DB ID.
- `source/`, `images.tar`, `images.sha256`, `after.json`: 적용 소스·이미지·검증 정보.
- `apply.ps1`, `rollout.log`, `counts-before.txt`, `counts-after.txt`: 적용 및 전후 확인. 건강 검사 실패 시 기존 Compose/이미지로 복구하도록 준비했으나 정상 적용되어 롤백은 실행하지 않았다.

이 경로의 DB 백업과 비밀 연관 설정은 서버에만 보존하고 공개 Git에 포함하지 않는다. 설치된 Windows 키오스크 앱 및 자동 실행 설정은 이번 서버 배포에서 교체하지 않았다.

## 운영 HTTPS 재검증

[사용자 웹](https://tagback.chiro1.cloud/mobile/items), [관리자 웹](https://tagback.chiro1.cloud/admin), [브라우저 키오스크](https://tagback.chiro1.cloud/kiosk).

| 검사 | 결과 | 한계 |
|---|---|---|
| 사용자 PC1440×900, 모바일390×844 | PASS | 실제 API 빈 목록, 대표 화면 렌더·직접 열람 |
| 카카오 진입 화면390×844 | PASS | 로그인 버튼/화면만. 실제 카카오 인증 완료 미실행 |
| 관리자 로그인 PC1440×900/모바일390×844 | PASS | 로그인 전 화면. 실제 비밀번호 로그인/관리 CRUD 미실행 |
| 브라우저 키오스크1920×1080 | PASS (시작 화면) | 리더기 미연결 안내 및 거래 비활성. 실물 거래 검증 아님 |
| 위6화면 HTTP/JS/가로 넘침 | 200 / pageerror0 / 가로 넘침 없음 | 전체 상태·콘솔 경고 전수 검사 아님 |
| `/api/v1/kiosk/health` |200 | 기본 상태 검사 |
| `/api/v1/catalog/items`, `/api/v1/catalog/item-types` |200 | 공개 조회 정상 |
| `/api/v1/items`, `/api/v1/admin/users` 미인증 |401 | 비공개 경로 보호 정상. KIOSK403 실세션 시험은 남음 |
| `/api/v1/dev` |404 | 운영 개발 API 차단 유지 |
| 새 JS 제공 | `/assets/index--ZrD1gM-.js` | 배포 전 `/assets/index-cp-R8raf.js`에서 변경 확인 |

캡처·JSON: 로컬 Git 제외 `frontend/test-results/production-deploy-20261207/`의 `before-*.png`, `after-*.png`, `before-checks.json`, `after-checks.json`, `public-api.json`. 실제 고객 정보·이용 코드 입력 없이 검사했다.

## 복구 및 남은 검증

즉시 복구가 필요하면 담당자가 이후 배포/설정 변경이 없는지 먼저 확인한 뒤 해당 릴리스의 `compose.before.yaml`을 서버 루트 `compose.home.yaml`로 복원하고 같은 서버 루트에서 `docker compose -f compose.home.yaml up -d --no-deps --no-build --wait --wait-timeout 180 api web`을 실행한다. 기존 API `approved-cd4ae1d`, 웹 `approved-7cd0e72`를 사용한다. 스키마 변경이 없었으므로 앱 복구에 DB 덮어쓰기를 사용하지 않는다. 새 거래가 발생한 뒤 DB 백업 복원은 별도 데이터 복구 판단이 필요하다.

**서버 적용 완료 / 실환경 전체 인수는 PARTIAL 유지.** 실제 카카오 완료·회원가입·코드, 관리자 CRUD/업로드, 실물 NFC/태그/대여·반납, Windows 최신 설치 패키지·자동 실행, 실휴대폰 검증은 [수동 검수표](manual-acceptance-checklist.md)대로 남아 있다. 특히 C02 Windows 호스트의 새 권한 제한은 서버 배포만으로 설치 앱 바이너리에 반영되지 않으므로 최신 패키지를 별도로 적용·검증해야 한다. 서버 KIOSK 제한은 이번 새 API에 포함됐다.

작업 중 구현 코드 변경 없음. 사용자 미추적 `docs/design/` 보존. 이 기록은 로컬 문서 커밋으로 보존하며 원격 Git 병합과 운영 서버 이미지 적용은 구분한다.


## 후속 — 현재 PC Windows 키오스크 교체

사용자의 “키오스크 앱도 교체” 승인으로 현재 PC 사용자 `clcl616`의 설치본0.1.5를0.1.6으로 교체했다. 원격 chi-server의 해당 사용자 경로에는 설치본/실행 프로세스가 없었고, 현재 PC에 운영 서버 연결 설정을 가진 설치본이 존재해 이를 대상으로 했다.

- 실행 경로: `C:/Users/clcl616/AppData/Local/TagBackKiosk/app-0.1.6/TagBackKiosk.exe`. 버전 독립 실행기로 다시 시작해 실행 중으로 남겼다.
- 기존 프로필: `C:/Users/clcl616/AppData/Roaming/TagBackKiosk`. 설치 전 앱 종료 상태 및 `pending-operation.bin` 없음 확인.
- 백업: `C:/Users/clcl616/AppData/Local/TagBackUpgradeBackups/20261207-75eb7e7/`에 installation/profile 전체 보관. 기존 설정·키가 포함되므로 공개 공유하지 않는다.
- 설치 파일: `kiosk/windows/out/make/squirrel.windows/x64/TagBackKiosk-0.1.6-trial-Setup.exe`, SHA-256 `7F45BEFC10CF3EAF31D43C368046D7AE7F505DEACB70FA178A8D050681D549C5`. 설치 `--silent` exit0. 현재 unsigned trial 구성 유지.
- manifest: hostProtocolVersion2, uiBuildHash `a03fe230a639aa63cf6246b24f88b4ec7f08f94575ed290668c54130da469c85`, Java21.0.12.1. 실제 설치 asar의 모든 `src` 파일이 검증 소스와 동일함을 비교했다.
- 실제 기본 프로필 실행: 앱 버전0.1.6/packaged=true, 운영 서버 health200, readerStatus=connected. 시작 화면 및 로고5회 관리자 인증 화면 렌더·열람 확인.
- `host-config.json`, `reader-secret.bin`은 전후 SHA-256 동일. 자동 실행 false를 유지했고 설정·비밀번호·키를 재발급하지 않았다. 업무 거래/태그 등록 없음.

패키지 빌드 성공, Windows 단위22 PASS, packaged smoke PASS, upgrade/recovery smoke PASS. smoke는 격리 프로필 및 fixture HTTPS로 TLS 신뢰/설정 권한/암호화/응답 유실/재시작·동일 요청 복구/만료 후 관리자 수동 확인을 검증했다. 처음 실패한 smoke는 이전 `TagBack · 관리자 인증` 문구와 공통 비밀번호·상시 태그 버튼을 찾는 낡은 테스트였다. `scripts/smoke.cjs`, `scripts/upgrade-smoke.cjs`의 선택자/개인 관리자 번호 fixture만 현재 계약으로 보정했다. 런타임 코드는 변경하지 않았으며 scripts는 설치 패키지 제외 대상이다.

증거: 로컬 Git 제외 `frontend/test-results/production-deploy-20261207/`의 `kiosk-*.log`, `kiosk-installed-result.json`, `kiosk-installed-start.png`, `kiosk-installed-admin.png`. 실제 화면에 내부 세로 스크롤이 보이므로 이번 시작 확인을 모든 해상도의 시각 검수 PASS로 확장하지 않는다.

이전 절의 “설치 앱 미교체”는 서버 적용 당시 상태이며 이 후속 작업으로 교체 완료됐다. **실물 리더기 연결은 확인했지만 실제 태그 읽기/등록/대여·반납, Windows 재부팅 자동 실행은 미검증**이다. B04는 설치·실행까지 진전됐으나 전체 인수 PARTIAL을 유지한다.

문제 발생 시 새 미확인 거래가 없는지 확인한 후 담당자가 같은 Windows 사용자에서 백업 설치본과 현재 프로필 상태를 대조해 복구한다. 새 거래 기록을 오래된 프로필로 덮어쓰거나 DPAPI 키를 다른 계정으로 이동하지 않는다. Git 원격 push/병합 없음, 미추적 docs/design/ 보존.

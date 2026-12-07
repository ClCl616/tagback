# TagBack 실제 환경 검증 안내서

작성 2026-12-07 · 기준 구현 `75eb7e73bfb1136546ed06968f1eae167afd52df` · `C:/Projects/tagback` · `codex/refined-eco-v1.3`.

이 문서는 **준비 및 실행 절차**다. 이번 작업에서는 서버 실행, 패키지 빌드·설치, 실제 계정/물품/태그 생성, 운영 설정 변경을 수행하지 않았다. 배포 준비 상태는 PARTIAL을 유지한다. 실제 결과는 [수동 검수표](manual-acceptance-checklist.md)에 기록하고 [출시 판정표](release-readiness-checklist.md)로 종합한다.

## 1. 먼저 읽고 역할 나누기

일반 시험자는 2절의 환경 인수표를 받은 뒤 수동 검수표 RE-01부터 진행한다. 서버 준비·인증서·DB·권한 API 검사는 개발/운영 담당자가 지원한다. 모르는 설정값을 추측하거나 운영 주소로 대신 시험하지 않는다.

| 담당 | 준비할 것 |
|---|---|
| 서버 담당 | 운영과 분리된 DB/API/웹, HTTPS 주소, 카카오 앱 설정, 백업·복구, 관리자 최초 계정, 로그 |
| Windows 담당 | 전용 시험 PC/Windows 사용자, 현재 패키지와 해시, USB 리더기·드라이버, 설정·진단 |
| 시험자 | 동의한 카카오 시험 계정 2개, iOS/Android 실휴대폰, 시험 물품·태그, 결과·화면 기록 |
| 승인 담당 | 시험 대상과 실제 태그 연결 승인, 결과 확인, 이후 배포 여부 결정 |

현재 적용 규칙은 [현재 정책](../current-development-policy.md)과 [CONTRIBUTING](../../CONTRIBUTING.md)이다. [최초 감사](implementation-compliance-audit.md) → [F01~F09 수정](implementation-compliance-fixes.md) → [최종 안정화](final-quality-stabilization-20261207.md) 순서의 이력을 보존한다. C01~C03/S01~S03의 과거 OPEN은 최종 보고서가 대체한다. [60개 검수표](stabilization-screen-matrix.md)는 fixture 대표 렌더 증거이며 실기기 합격증이 아니다.

디자인 비교는 보존된 [v1.3 인덱스](../design/tagback-refined-eco-v1.3/docs/screen-index.md), [화면 명세](../design/tagback-refined-eco-v1.3/docs/screen-specs.md), [디자인 시스템](../design/tagback-refined-eco-v1.3/docs/design-system.md)을 사용한다. 미추적 `docs/design/`을 이동·삭제·커밋하지 않는다. 다른 PC로 전달 시 이 패키지와 필요한 비식별 증거를 별도로 제공한다.

**과거 문서 정정:** Compose/Windows README의 공통 비밀번호·0.1.4·SMS 설명은 현재 기준이 아니다. 현재 개인 관리자 번호+비밀번호, 카카오 OAuth, Windows 소스 버전0.1.6, 호스트 프로토콜2, 키오스크 장치·NFC 관리 전용이다. 설정 패널의 ‘관리자 웹 열기’는 외부 브라우저 링크이며 별도 WEB 로그인이 필요하다. 링크 존재와 KIOSK 권한 부여를 혼동하지 않는다.

## 2. 환경 인수표 — 빈칸이 남으면 관련 시험 BLOCKED

| 확인 항목 | 담당자 기록 |
|---|---|
| 시험 일시/실행 ID | 예: `RE-20261207-01` / ______ |
| 웹 HTTPS origin (경로·끝 슬래시 제외) | ______ |
| 사용자/관리자 주소 | 위 origin + `/mobile/items`, `/admin` |
| 실제 API 연결 | 같은 origin + `/api/v1/kiosk/health` / 담당 확인 ______ |
| 서버·웹 커밋/이미지 식별자 | ______ / ______ |
| DB가 운영과 분리됐다는 근거 | 서버/프로젝트/볼륨 이름만 ______ (암호 제외) |
| 카카오 앱·시험 계정 승인/콜백 | 앱 식별 메모 ______ / origin + `/api/v1/auth/kakao/callback` |
| Windows OS/앱 버전/설치 파일 SHA-256 | ______ |
| 리더기 모델/장치 이름/브리지 ID | ______ (서명 키 제외) |
| 관리자 번호/시험자 A·B 별칭 | ______ (비밀번호·카카오 ID 제외) |
| 물품 A 정상반납/B 손상반납/C 삭제용 ID | ______ |
| 시험 태그 A/B/C 및 소유 승인 | ______ (공유 자료의 UID는 일부 마스킹) |
| 장애 시험 시간/복구 담당/백업 위치 | ______ |

스마트폰의 `localhost`는 스마트폰 자신이다. PC의 `https://localhost:8443`을 휴대폰에 입력해도 PC 서버에 연결되지 않는다. 테스트용 DNS/접근 경로와 기기가 신뢰하는 HTTPS 인증서를 먼저 제공받는다. 같은 Wi-Fi만으로 준비 완료가 아니다.

## 3. 서버·프론트엔드 준비 — 담당자용

### 3.1 읽기 전용 시작 확인

명령 예제는 PowerShell 7(`pwsh`)에서 실행한다. 다른 변경이 발견되면 보존하고 대상 버전을 기록한다. 기존 폴더를 checkout/reset하지 않는다.

```powershell
Set-Location C:/Projects/tagback
git worktree list --porcelain
git status --short --branch
git log -5 --oneline
git rev-parse HEAD
docker version
docker compose version
```

기준 구현은75eb7e7이다. 이후 문서 전용 커밋은 허용하되 실행 코드 변경 여부를 확인한다. 이 안내서 작성 시작 시 추적 변경 없음, `docs/design/`만 미추적이었다.

### 3.2 권장 구성과 localhost 예비 시험

기존 [Compose](../../compose.yaml)는 DB PostgreSQL17 + API + Nginx 웹이며 DB/API를 외부 공개하지 않는다. 기본 웹 포트는127.0.0.1:8443이다. API 시작 시 Flyway가 실행되므로 **운영 DB를 연결하지 않는다**. 같은 폴더의 현재 `.env`, `deploy/compose/local/`은 재사용·덮어쓰기하지 않는다.

다음은 담당자가 **새 시험 환경을 만들 때 실행할 예시**이며 이번에 실행한 명령이 아니다. 새 프로젝트명만 바꾸면 비밀 파일까지 분리되는 것은 아니므로 비밀 경로도 모두 override한다. 이미 존재하는 아래 시험 폴더/프로젝트/볼륨이면 중단하고 소유자를 확인한다.

1. 새 비밀 폴더에 초기화 스크립트 두 개만 복사한다. 소스 checkout이나 새 개발 폴더를 만들지 않는다.

```powershell
$trialRoot = 'C:/TagBackAcceptance/RE-20261207-01'
if (Test-Path -LiteralPath $trialRoot) { throw '기존 시험 폴더입니다. 담당자 확인 필요' }
New-Item -ItemType Directory -Path $trialRoot | Out-Null
Copy-Item -LiteralPath deploy/compose/Initialize-Compose.ps1 -Destination $trialRoot
Copy-Item -LiteralPath deploy/compose/Set-AdminPassword.ps1 -Destination $trialRoot
& "$trialRoot/Initialize-Compose.ps1"
if ($LASTEXITCODE -ne 0) { throw '초기화 결과 확인 필요' }
pwsh -NoProfile -File "$trialRoot/Set-AdminPassword.ps1"
if ($LASTEXITCODE -ne 0) { throw '관리자 해시 생성 실패' }
```

스크립트는 자신의 폴더 아래 `local/`에 시험용 키와 localhost 인증서를 만든다. 두 번째 명령은 대표 관리자000의 최초 비밀번호 해시를 만든다. DB에000이 이미 있으면 이 파일을 바꿔도 비밀번호가 바뀌지 않는다. 원본 스크립트가 출력하는 일반 `docker compose up` 안내 대신 아래의 **시험 전용 인자**를 사용한다.

2. 담당자가 `$trialRoot/local/kakao-client-secret`에 시험에 허용된 앱의 실제 client secret을 UTF-8 파일로 저장한다. 채팅/스크린샷/명령행에 값을 쓰지 않는다. `$trialRoot/trial.env`를 다음 이름들로 작성한다. ID 자리표시자를 실제 허용 앱 값으로 바꾼다.

```dotenv
TAGBACK_HTTPS_PORT=18443
TAGBACK_TLS_DIR=C:/TagBackAcceptance/RE-20261207-01/local/tls
TAGBACK_API_IMAGE=tagback-api:acceptance-75eb7e7
TAGBACK_WEB_IMAGE=tagback-web:acceptance-75eb7e7
NFC_BRIDGE_ID=acceptance-1
KAKAO_CLIENT_ID=담당자가_제공한_REST_API_키
KAKAO_REDIRECT_URI=https://localhost:18443/api/v1/auth/kakao/callback
```

3. `$trialRoot/compose.acceptance.yaml`을 아래 내용으로 저장한다. 다섯 secret의 이름은 기본 Compose의 이름과 정확히 같아야 한다.

```yaml
secrets:
  db_password:
    file: C:/TagBackAcceptance/RE-20261207-01/local/db-password
  admin_password_hash:
    file: C:/TagBackAcceptance/RE-20261207-01/local/admin-password-hash
  sms_hash_key:
    file: C:/TagBackAcceptance/RE-20261207-01/local/sms-hash-key
  kakao_client_secret:
    file: C:/TagBackAcceptance/RE-20261207-01/local/kakao-client-secret
  nfc_scan_secret:
    file: C:/TagBackAcceptance/RE-20261207-01/local/nfc-scan-secret
```

4. 전용 프로젝트가 새것인지 확인한다. 출력에 같은 이름이 있으면 진행하지 않는다. 현재 셸에 같은 이름의 환경변수가 있으면 env-file보다 우선하므로 담당자가 값의 출처를 확인한다. 전체 환경변수나 secret 내용을 출력하지 않는다.

```powershell
docker compose ls
docker volume ls --filter name=tagback-acceptance-20261207
Get-NetTCPConnection -LocalPort 18443 -State Listen -ErrorAction SilentlyContinue
$trialCompose = @('--env-file', "$trialRoot/trial.env", '-p', 'tagback-acceptance-20261207', '-f', 'C:/Projects/tagback/compose.yaml', '-f', "$trialRoot/compose.acceptance.yaml")
docker compose @trialCompose config --quiet
if ($LASTEXITCODE -ne 0) { throw 'Compose 설정 오류' }
docker compose @trialCompose up -d --build --wait --wait-timeout 240
if ($LASTEXITCODE -ne 0) { throw '서버 시작 실패: 로그 확인' }
docker compose @trialCompose ps
```

전용 이름의 DB 볼륨을 사용하며 원본 로컬 설정을 수정하지 않는다. `config` 전체 출력은 설정 노출을 피하고 `--quiet`로 문법 검사만 한다. 이 localhost 단계는 PC 예비 검사다. 신뢰된 인증서를 준비한 브라우저에서 `https://localhost:18443/api/v1/kiosk/health`, `/admin`, `/mobile/items`를 연다. 인증서 검증을 전역 해제하지 않는다.

### 3.3 실휴대폰/키오스크 접속용 설정 인수

서버 담당자는 승인된 **테스트용 HTTPS 진입점**을 별도로 준비한다. 예비 Compose의 loopback upstream에 연결하는 테스트 전용 reverse proxy/VPN 등 실제 환경의 방식을 사용하고, 운영 프록시를 바꾸지 않는다. 특정 공용 터널 사용을 전제하지 않는다.

- 스마트폰과 키오스크에서 같은 시험 origin에 접근 가능하고 인증서 오류가 없어야 한다. 인증서의 호스트명·유효기간·신뢰 체인을 확인한다.
- 프록시는 웹과 `/api`를 동일 origin으로 제공하고, OAuth callback query를 보존하며 요청 `Origin`을 임의로 localhost로 바꾸지 않는다. 로그에는 callback code/state, Cookie, Authorization, Referer를 남기지 않는다.
- 시험 override의 `services.api.environment.TAGBACK_AUTH_ALLOWED_ORIGINS`를 실제 origin으로 설정한다. `trial.env`의 `KAKAO_REDIRECT_URI`도 실제 origin + `/api/v1/auth/kakao/callback`로 맞춘다. base Compose는 Origin을 localhost로 조립하므로 env-file에 Origin만 추가해서는 바뀌지 않는다.
- 같은 카카오 앱에 정확한 redirect URI, 카카오 로그인, 닉네임 동의를 설정했는지 담당자가 확인한다. 현재 카카오 콘솔의 메뉴/권한은 담당자가 직접 확인한다. 앱 교체로 기존 계정을 연결하려 하지 않는다.
- 변경 후 **시험 프로젝트의 API만** 재생성하고 스마트폰에서 health/로그인을 확인한다. 운영 설정은 별도 승인 대상이다.
- iOS Safari와 Android Chrome 각각 인증서/쿠키/카카오 앱 왕복을 확인한다. 데스크톱 기기 에뮬레이션은 대체 증거가 아니다.

### 3.4 환경변수 대조표 / 개별 개발 실행

| 대상 | 필수 설정 / 확인 |
|---|---|
| API DB | `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `TAGBACK_DB_PASSWORD`; 시험 DB 주소 확인 |
| 카카오 | `TAGBACK_KAKAO_CLIENT_ID`, `TAGBACK_KAKAO_CLIENT_SECRET`, `TAGBACK_KAKAO_REDIRECT_URI` 또는 Compose configtree |
| 세션/코드 | `TAGBACK_AUTH_HASH_KEY`, `TAGBACK_AUTH_ALLOWED_ORIGINS`; 기존 환경의 키를 재생성하지 않음 |
| 관리자 최초 생성 | `TAGBACK_ADMIN_PASSWORD_HASH` 또는 configtree `tagback.admin.password-hash` |
| NFC | `NFC_BRIDGE_ID`, `NFC_SCAN_SECRET` 또는 configtree `tagback.nfc.scan-secret`; 앱과 동일값 |
| Vite 개발 서버 | `TAGBACK_API_TARGET`, `TAGBACK_HTTPS_CERT`, `TAGBACK_HTTPS_KEY`; `/api` proxy, 브라우저 Origin은 API 허용 목록에 등록 |

Compose를 쓸 때 별도 Vite 실행은 필요 없다. 개발자가 이미 분리된 PostgreSQL과 비밀 주입을 준비한 경우에만 API 폴더에서 `./gradlew.bat bootRun`, 다른 터미널에서 아래를 실행할 수 있다. API 기본 DB 설정을 그대로 믿고 시작하지 않는다.

```powershell
Set-Location C:/Projects/tagback/frontend
pnpm install --frozen-lockfile
# 담당자가 시험 API 주소 및 신뢰된 HTTPS 인증서/키 경로를 위 환경변수에 설정한 후
pnpm exec vite --host localhost --port 5173 --strictPort
```

이 localhost 개발 모드도 실휴대폰 접근 준비를 대신하지 않는다. 기존 `backend/scripts/test-stabilization-live.ps1`은 임시 DB를 만들고 끝나면 지우는 자동 시험이다. 실제 카카오를 사용하지 않으므로 수동 시험용 지속 서버로 실행하지 않는다.

## 4. 시험 계정·물품·이미지

1. 시험 서버 `/admin/login`에서 대표 관리자000과 시험용 초기 비밀번호로 로그인한다. 다른 시험자에게000 비밀번호를 공유하지 않고 관리자 계정 메뉴에서 개인 번호를 발급한다. 임시 비밀번호를 안전하게 전달하고 최초 변경 안내를 따른다.
2. 일반 사용자는 실제 스마트폰에서 카카오로 신규 등록한다. 기존 카카오 ID를 삭제해 ‘신규’로 만들지 않는다. 새 시험 계정이 없으면 신규 가입 케이스만 BLOCKED로 둔다. A/B 서로 다른 계정은 다른 시험 브라우저/기기를 사용한다.
3. 관리자 웹에서 실행 ID가 포함된 물품 A 정상반납용, B 손상반납용, C 삭제용을 만든다. 종류가 전혀 없으면 담당자가 기존 지원 절차로 시험 종류를 준비할 때까지 BLOCKED; 운영 종류를 임의 복제/수정하지 않는다.
4. 실제 물품에 시험용 표식을 붙이고 물품 ID를 기록한다. 신규 상태는 태그 등록 대기다. 운영 태그를 분리해 재사용하지 않는다. 태그 A/B와 여분 C는 전용 시험용으로 확보한다.
5. 사진은 개인정보 없는 가로 JPEG, 세로 JPEG, 투명 PNG, 긴 이름 물품을 준비한다. 최대2048×2048, 입력 최대2,000,000바이트. 파일 속성 또는 `(Get-Item -LiteralPath '사진 경로').Length`로 정확한 크기를 확인한다. 경계 직전/동일/직후 파일은 개발자가 유효 이미지로 준비하며, 없으면 경계 케이스를 BLOCKED로 남긴다.
6. 시험 물품은 실제로 파손할 필요 없다. 손상 반납은 승인된 모의 상태 입력이며 정상 운영 물품에는 적용하지 않는다.

## 5. 최신 Windows 패키지 준비

[Windows 안내](../../kiosk/windows/README.md), [빌드 스크립트](../../kiosk/windows/scripts/prepare.cjs), [Forge 설정](../../kiosk/windows/forge.config.cjs)이 근거다. 현재 버전0.1.6이지만 **버전명만으로75eb7e7 포함 여부를 판정하지 않는다**. 소스 커밋·패키지 해시·UI manifest를 함께 기록한다.

Windows x64, Node24/npm, pnpm, JDK21의 `java`/`jlink`, Gradle 의존성이 필요하다. smoke 스크립트는 `C:/Program Files/Git/usr/bin/openssl.exe`도 사용하므로 해당 Git for Windows 구성과 실행 경로를 확인한다. prepare는 Gradle을 offline으로 사용하므로 캐시가 없으면 개발자가 reader-bridge에서 Gradle `jar`를 먼저 실행해 준비한다. `resources/`는 재생성되므로 비밀값을 넣지 않는다. 아래는 빌드 담당자가 실행할 절차이며 이번 문서 작업에서는 실행하지 않았다.

```powershell
Set-Location C:/Projects/tagback
node --version
java --version
jlink --version
pnpm --dir frontend install --frozen-lockfile
Set-Location kiosk/windows
npm ci
if ($LASTEXITCODE -ne 0) { throw '의존성 설치 실패' }
npm test
if ($LASTEXITCODE -ne 0) { throw '단위 테스트 실패' }
npm run make
if ($LASTEXITCODE -ne 0) { throw '패키지 빌드 실패' }
npm run test:smoke
if ($LASTEXITCODE -ne 0) { throw '패키지 smoke 실패' }
node scripts/upgrade-smoke.cjs
if ($LASTEXITCODE -ne 0) { throw 'upgrade smoke 실패' }
Get-Content resources/package-manifest.json
Get-FileHash -Algorithm SHA256 out/make/squirrel.windows/x64/TagBackKiosk-0.1.6-trial-Setup.exe
Get-AuthenticodeSignature out/make/squirrel.windows/x64/TagBackKiosk-0.1.6-trial-Setup.exe | Select-Object Status
```

출력: `kiosk/windows/out/make/squirrel.windows/x64/TagBackKiosk-0.1.6-trial-Setup.exe`. 현재 구성은 unsigned trial이며 경고를 끄는 절차를 제공하지 않는다. 조직의 실행 정책으로 차단되면 담당자에게 확인하고 BLOCKED로 기록한다. manifest의appVersion, hostProtocolVersion2, uiBuildHash, Java21 및 SHA-256을 배포 기록에 보관한다. smoke 통과도 실물 NFC·실설치를 대신하지 않는다.

설치 시험은 운영 PC와 분리된 Windows 시험 계정/PC에서 수행한다. 진행 중 거래가 없음을 확인한 뒤 설치 파일을 실행한다. 단순 실행 시험은 `out/TagBackKiosk-win32-x64/` 폴더 전체를 사용하며 다음처럼 별도 프로필을 지정한다.

```powershell
& 'C:/Projects/tagback/kiosk/windows/out/TagBackKiosk-win32-x64/TagBackKiosk.exe' '--kiosk-profile=C:/TagBackAcceptance/RE-20261207-01/kiosk-profile'
```

**별도 프로필에서는 자동 실행 설정이 금지된다.** RE-16은 전용 Windows 시험 사용자에서 설치된 앱의 기본 `%APPDATA%/TagBackKiosk` 프로필로 수행한다. 재부팅 후 자동 로그인 자체를 설정하는 시험이 아니라 **Windows 로그인 후 앱 자동 시작** 시험이다. 운영 Windows 사용자의 자동 실행/기존 설치를 변경하지 않는다.

## 6. NFC 연결·초기 설정·진단

1. 시험 PC USB에 리더기를 연결한다. Windows 장치 관리자에서 리더기와 드라이버 상태를 확인한다. 필요하면 담당자가 `Get-Service SCardSvr`로 Smart Card 서비스 상태를 확인한다. 서비스/드라이버 변경은 시험 PC 담당자가 수행한다.
2. 앱 첫 설정 또는 `Ctrl+Shift+S` → ‘연결·설정’을 연다. 기존 설정은 관리자 번호/개인 비밀번호로 잠금 해제한다.
3. 시험 서버 HTTPS origin, 서버와 같은 리더기 식별자, 리더기 서명 키를 입력한다. ‘연결된 리더기 찾기’에서 실제 이름을 확인하고 필터를 맞춘다. Java 브리지 기본 필터는ACR1552U이며 다른 모델의 동작은 실기 검증 전 보장하지 않는다.
4. 자체 인증서라면 담당자가 별도 전달한 SHA-256 지문과 앱의 등록 창 지문을 대조한다. 임의 인증서를 신뢰하지 않는다. ‘저장하고 적용’ → ‘연결 검사’ → ‘리더기 다시 연결’을 확인한다.
5. 시작 화면 로고를 빠르게5번 눌러 관리자 인증 → 시스템 관리 → ‘인식 테스트’. 시험 태그를 대고 인식 완료를 확인한 뒤 떼고 다시 댄다. 이 시험은 물품 등록/대여 저장을 하지 않아야 한다.
6. 브라우저용 수동 Java 브리지와 앱 내장 브리지를 동시에 실행하지 않는다. 설치 앱은 런타임/브리지를 포함한다. 별도 개발 진단이 필요할 때만 [reader-bridge 안내](../../nfc/reader-bridge/README.md)를 담당자가 사용한다. `--mock-uid`는 실제 스캔 proof를 만들지 않아 실물 합격 근거가 아니다.

문제 발생 시 먼저 ‘진단 정보 저장’으로 `TagBack-connection-diagnostics.json`을 저장한다. 지원 로그는 화면 오류, 시간, 서버/리더기 상태, 패키지 해시와 함께 보관한다. 신뢰 키·암호화 journal 파일은 진단 공유에 포함하지 않는다.

## 7. 기록·장애 복구·정리

### 증거

각 시험별 `RE-xx_기기_단계_시각` 이름으로 캡처/진단/텍스트 결과를 남긴다. Git 제외 `frontend/test-results/real-environment/실행ID/` 또는 접근 제한된 승인 폴더를 사용한다. 실제 이용 코드·비밀번호·쿠키·토큰·OAuth query·개인정보는 마스킹한다. 원본을 공개 Git/PR에 첨부하지 않는다.

```powershell
# 3.2에서 설정한 시험 인자만 사용
Set-Location C:/Projects/tagback
docker compose @trialCompose ps
docker compose @trialCompose logs --since 10m --tail 200 api web
```

로그를 공유하기 전 민감정보를 검사한다. 브라우저 개발자도구 Network는 담당자가 요청 경로·상태코드·시각만 기록하고 Authorization/Cookie/body 포함 HAR를 그대로 공유하지 않는다. health200은 로그인·DB 거래 전체 성공 증거가 아니다.

### 복구

- 연결 실패: 시험 URL/인증서/허용Origin/카카오 callback/DB health/리더기 ID·키/PC시각을 담당자가 대조한다. 키 값을 출력해 비교하지 않는다.
- 저장 결과 미확인: 새 거래를 시도하지 않는다. 네트워크 복구 후 ‘같은 거래 결과 다시 확인’ 또는 화면의 결과 재확인을 사용한다. 관리자 이력에서 물품ID/거래ID/시각/소유자를 대조하고 중복이 없는지 확인한다.
- 자동 복구가 불가능하면 관리자 재인증 후 서버 기록과 실물 상태를 확인하고 설정 패널의 수동 확인 절차를 따른다. 이것은 로컬 제한 해제이며 서버 거래 수정이 아니다. 근거 없이 ‘확인’을 누르거나 journal을 삭제하지 않는다.
- 설정 복구는 담당자가 같은 Windows 계정에서 처리한다. DPAPI 상태를 다른 사용자에게 복사하면 복호화 가능하다고 가정하지 않는다. 미확인 거래 상태를 버리는 재설치/프로필 초기화는 금지한다.
- 롤백: 이전 설치 파일·동일 사용자 프로필·DB 백업을 보존하고 격리 복원 시험을 먼저 한다. OAuth V22 이후 데이터에 구형 API만 덮어쓰는 즉시 롤백은 보장되지 않는다. 운영 DB를 비우지 않는다.

### 종료·데이터 정리

시험 기록을 먼저 보존하고 A/B의 미반납·미확인 거래가 없는지 확인한다. 물품 C처럼 삭제 시험용으로 만든 항목만 UI로 삭제한다. 거래 이력이 있는 물품/사용자/태그가 삭제되지 않으면 제약을 기록하고 직접 SQL로 지우지 않는다. 사용자 탈퇴·태그 단독 해제 기능이 있다고 가정하지 않는다. 태그는 물리적으로 시험용 보관함에 격리한다.

서버 담당자가 프로젝트 이름을 다시 확인한 후 `docker compose @trialCompose stop`으로 **시험 스택만** 중지한다. 종료 시 DB 볼륨은 보존한다. DB/볼륨/비밀 폴더 영구 삭제는 결과 보존 및 소유자 승인 후 별도 작업으로 진행한다. 이 안내서에는 `down -v`, 전체 prune, 일괄 SQL 삭제를 포함하지 않는다. Windows 시험 계정에서 켰던 자동 실행은 확인 후 원상복구하고 카카오 서비스 로그아웃도 수행한다.

## 8. 이번 준비 작업의 확인 범위

Git 기준, 적용 지침, 감사/수정/60화면 문서, 패키지 명세, Compose·환경변수·빌드/설정 코드의 경로와 동작을 대조했다. 문서 링크와 테스트 ID 대응을 정적으로 확인했다. **제시 명령의 이번 실제 실행·패키지 생성·실기 합격은 미수행**이며 이전75eb7e7의 자동 시험 결과를 이번 실환경 PASS로 올리지 않는다.

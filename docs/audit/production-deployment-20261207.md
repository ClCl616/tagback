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

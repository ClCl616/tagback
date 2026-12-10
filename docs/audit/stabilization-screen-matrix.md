# Refined Eco v1.3 60개 설계 단위 재검수표

2026-12-07. [최종 보고서](final-quality-stabilization-20261207.md)의 화면별 근거다. ID/화면/시안 확보 구분은 [원본 인덱스](../design/tagback-refined-eco-v1.3/docs/screen-index.md) 그대로이며 독립 이미지가 없으면 screen-specs/design-system을 적용했다. **PASS는 아래 대표 상태의 로컬 Chromium 렌더·시각 열람 및 해당 E2E만 의미한다.** 전체 예외 조합, 실제 OAuth/NFC/설치는 PASS에 포함하지 않는다. 전체 상태 완결성은 PARTIAL이다.

웹은 HTTP fixture, 키오스크는 Windows host 계약 fixture를 사용했다. PC 1440×900, 모바일 390×844, 키오스크 1920×1080 viewport이며 fullPage 캡처는 정상 세로 스크롤을 포함한다. 스크린샷은 Git 제외 로컬 증거로 같은 PC에서 링크를 열 수 있다. 동적 날짜·fixture 데이터 때문에 승인 이미지와 픽셀 일치를 주장하지 않는다.

| 설계 ID | 화면 | 시안 확보 | 크기 | 실제 진입·상태 매핑 | 대표 상태 검수 | 확인 범위·한계 | 증거 |
|---|---|---|---|---|---|---|---|
| UP-01 | PC 물품 조회 | 개별 | 1440×900 | `/mobile/items` | PASS | 조회 전용·개인 기능 미노출 | [렌더](../../frontend/test-results/stabilization/after/UP-01.png) |
| UP-02 | PC 물품 상세 | 명세 | 1440×900 | `/mobile/items → 상세 패널` | PASS | 물품 상세·이미지 | [렌더](../../frontend/test-results/stabilization/after/UP-02.png) |
| UP-03 | 모바일 이용 안내 | 명세 | 1440×900 | `/mobile/items → 모바일 안내 모달` | PASS | 모바일 안내 | [렌더](../../frontend/test-results/stabilization/after/UP-03.png) |
| UM-01 | 모바일 물품 조회 | 개별 | 390×844 | `/mobile/items` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/UM-01.png) |
| UM-02 | 모바일 물품 상세 | 명세 | 390×844 | `/mobile/items/1` | PASS | 직접 URL 이미지 4:3·경계 N03 | [렌더](../../frontend/test-results/stabilization/after/UM-02.png) |
| UM-03 | 카카오 로그인 | 명세 | 390×844 | `/mobile/login` | PASS | 로그인 진입; 실제 OAuth B01 | [렌더](../../frontend/test-results/stabilization/after/UM-03.png) |
| UM-04 | 신규 이용자 등록 | 명세 | 390×844 | `/mobile/signup` | PASS | 등록 폼; 실제 OAuth B01 | [렌더](../../frontend/test-results/stabilization/after/UM-04.png) |
| UM-05 | 통합 이용 코드 | 명세 | 390×844 | `/mobile/code` | PASS | 코드·갱신; 격리 실 API 별도 통과 | [렌더](../../frontend/test-results/stabilization/after/UM-05.png) |
| UM-06 | 내 대여 현황 | 명세 | 390×844 | `/mobile/rentals` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/UM-06.png) |
| UM-07 | 대여 상세 | 명세 | 390×844 | `/mobile/rentals/11` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/UM-07.png) |
| UM-08 | 이용 이력 | 명세 | 390×844 | `/mobile/history` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/UM-08.png) |
| UM-09 | 내 정보 | 명세 | 390×844 | `/mobile/account` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/UM-09.png) |
| AD-01-PC | 관리자 로그인 PC | 명세 | 1440×900 | `/admin/login` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-01-PC.png) |
| AD-01-M | 관리자 로그인 M | 명세 | 390×844 | `/admin/login` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-01-M.png) |
| AD-02-PC | 대시보드 PC | 개별 | 1440×900 | `/admin/` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-02-PC.png) |
| AD-02-M | 대시보드 M | 통합 | 390×844 | `/admin/` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-02-M.png) |
| AD-03-PC | 물품 관리 PC | 부분 | 1440×900 | `/admin/items` | PASS | 목록·장문·이미지 fallback; 모바일 행 높이 N04 | [렌더](../../frontend/test-results/stabilization/after/AD-03-PC.png) |
| AD-03-M | 물품 관리 M | 통합 | 390×844 | `/admin/items` | PASS | 목록·장문·이미지 fallback; 모바일 행 높이 N04 | [렌더](../../frontend/test-results/stabilization/after/AD-03-M.png) |
| AD-04-PC | 물품 등록 PC | 명세 | 1440×900 | `/admin/items → 등록` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-04-PC.png) |
| AD-04-M | 물품 등록 M | 통합 | 390×844 | `/admin/items → 등록` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-04-M.png) |
| AD-05-PC | 물품 수정 PC | 명세 | 1440×900 | `/admin/items → 상세 → 수정` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-05-PC.png) |
| AD-05-M | 물품 수정 M | 통합 | 390×844 | `/admin/items → 상세 → 수정` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-05-M.png) |
| AD-06-PC | 물품 상세 PC | 명세 | 1440×900 | `/admin/items → 상세` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-06-PC.png) |
| AD-06-M | 물품 상세 M | 통합 | 390×844 | `/admin/items → 상세` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-06-M.png) |
| AD-07-PC | 대여 관리 PC | 명세 | 1440×900 | `/admin/rentals` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-07-PC.png) |
| AD-07-M | 대여 관리 M | 통합 | 390×844 | `/admin/rentals` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-07-M.png) |
| AD-08-PC | 이용 이력 PC | 명세 | 1440×900 | `/admin/history` | PASS | 이력·상세; 정상/손상/기록 없음 S03 별도 캡처 | [렌더](../../frontend/test-results/stabilization/after/AD-08-PC.png) |
| AD-08-M | 이용 이력 M | 통합 | 390×844 | `/admin/history` | PASS | 이력·상세; 정상/손상/기록 없음 S03 별도 캡처 | [렌더](../../frontend/test-results/stabilization/after/AD-08-M.png) |
| AD-09-PC | 연체 관리 PC | 명세 | 1440×900 | `/admin/overdue` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-09-PC.png) |
| AD-09-M | 연체 관리 M | 명세 | 390×844 | `/admin/overdue` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-09-M.png) |
| AD-10-PC | 회원 관리 PC | 명세 | 1440×900 | `/admin/users` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-10-PC.png) |
| AD-10-M | 회원 관리 M | 통합 | 390×844 | `/admin/users` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-10-M.png) |
| AD-11-PC | 회원 상세 PC | 명세 | 1440×900 | `/admin/users → 상세` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-11-PC.png) |
| AD-11-M | 회원 상세 M | 명세 | 390×844 | `/admin/users → 상세` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/AD-11-M.png) |
| AD-12-PC | 점검·수리 PC | 명세 | 1440×900 | `/admin/inventory?status=inspection` | PASS | 점검 필터 진입; 수리 상태의 모든 조합은 미검증 | [렌더](../../frontend/test-results/stabilization/after/AD-12-PC.png) |
| AD-12-M | 점검·수리 M | 통합 | 390×844 | `/admin/inventory?status=inspection` | PASS | 점검 필터 진입; 수리 상태의 모든 조합은 미검증 | [렌더](../../frontend/test-results/stabilization/after/AD-12-M.png) |
| KS-01 | 대여·반납 선택 | 개별 | 1920×1080 | `/kiosk-app.html → 대여·반납 선택` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-01.png) |
| KS-02 | 이용 코드 입력 | 통합 | 1920×1080 | `/kiosk-app.html → 이용 코드 입력` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-02.png) |
| KS-03 | 이용 코드 인증 | 통합 | 1920×1080 | `/kiosk-app.html → 이용 코드 인증` | PASS | 인증 처리 중 | [렌더](../../frontend/test-results/stabilization/after/KS-03.png) |
| KS-04 | 대여 NFC 인식 | 통합 | 1920×1080 | `/kiosk-app.html → 대여 NFC 인식` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-04.png) |
| KS-05 | 대여 물품 확인 | 통합 | 1920×1080 | `/kiosk-app.html → 대여 물품 확인` | PASS | 물품 확인; KS-06과 같은 확정 화면 | [렌더](../../frontend/test-results/stabilization/after/KS-05.png) |
| KS-06 | 대여 확정 | 통합 | 1920×1080 | `/kiosk-app.html → 대여 확정` | PASS | 확정 전 화면; 성공 응답 후 KS-07 | [렌더](../../frontend/test-results/stabilization/after/KS-06.png) |
| KS-07 | 대여 완료 | 통합 | 1920×1080 | `/kiosk-app.html → 대여 완료` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-07.png) |
| KS-08 | 반납 NFC 인식 | 통합 | 1920×1080 | `/kiosk-app.html → 반납 NFC 인식` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-08.png) |
| KS-09 | 반납 물품 확인 | 통합 | 1920×1080 | `/kiosk-app.html → 반납 물품 확인` | PASS | 반납 상태 선택 전 | [렌더](../../frontend/test-results/stabilization/after/KS-09.png) |
| KS-10 | 물품 상태 입력 | 통합 | 1920×1080 | `/kiosk-app.html → 물품 상태 입력` | PASS | 상태 선택 후 | [렌더](../../frontend/test-results/stabilization/after/KS-10.png) |
| KS-11 | 반납 확정 | 통합 | 1920×1080 | `/kiosk-app.html → 반납 확정` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-11.png) |
| KS-12 | 반납 완료 | 통합 | 1920×1080 | `/kiosk-app.html → 반납 완료` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KS-12.png) |
| KS-13 | NFC 오류 | 명세 | 1920×1080 | `/kiosk-app.html → NFC 오류` | PASS | 미등록 NFC 오류 응답 | [렌더](../../frontend/test-results/stabilization/after/KS-13.png) |
| KS-14 | 서버 연결 장애 | 명세 | 1920×1080 | `/kiosk-app.html → 서버 연결 장애` | PASS | 서버 요청 실패 | [렌더](../../frontend/test-results/stabilization/after/KS-14.png) |
| KS-15 | 취소/초기 복귀 | 명세 | 1920×1080 | `/kiosk-app.html → 취소/초기 복귀` | PASS | 취소 확인 모달·초기 복귀 | [렌더](../../frontend/test-results/stabilization/after/KS-15.png) |
| KA-01 | 관리자 인증 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 관리자 인증` | PASS | 입력 너비 N06 | [렌더](../../frontend/test-results/stabilization/after/KA-01.png) |
| KA-02 | 시스템 관리 | 개별 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 시스템 관리` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KA-02.png) |
| KA-03 | 서버 상태 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 서버 상태` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KA-03.png) |
| KA-04 | 리더기 상태 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 리더기 상태` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KA-04.png) |
| KA-05 | 등록 대상 물품 선택 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 등록 대상 물품 선택` | PASS | C02 검색·선택·기존 연결; 추가 800/1280/1366px | [렌더](../../frontend/test-results/stabilization/after/KA-05.png) |
| KA-06 | NFC 태그 인식 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → NFC 태그 인식` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KA-06.png) |
| KA-07 | 태그 연결 확인 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 태그 연결 확인` | PASS | 정상 fixture·정보 배치·공통 컨트롤·가로 넘침 확인 | [렌더](../../frontend/test-results/stabilization/after/KA-07.png) |
| KA-08 | 태그 등록 완료 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 태그 등록 완료` | PASS | 서버 성공 응답 후 연결 UID 확인 | [렌더](../../frontend/test-results/stabilization/after/KA-08.png) |
| KA-09 | 연결/등록 오류 | 명세 | 1920×1080 | `/kiosk-app.html → 관리자 진입 → 연결/등록 오류` | PASS | 응답 유실·동일 요청 재확인·미확인 잠금 | [렌더](../../frontend/test-results/stabilization/after/KA-09.png) |

## 인덱스 외 실제 화면·상태

| 대상 | 결과 | 근거·한계 |
|---|---|---|
| 관리자 계정 관리·태그 관리·물품 상태 변경 모달 PC/M | PASS | `after/extra-{accounts,tags,status-dialog}-{1440,390}.png`; HTTP stabilization 추가 경로 시험 |
| 관리자 반납 상태 NORMAL/DAMAGED/null PC/M | PASS | `after/S03-{NORMAL,DAMAGED,missing}-{PC,M}.png`; 기존 상태 정의만 표시 |
| 이미지 임시 선택 후 15초 갱신 | PASS | `after/N02-draft.png`; 입력 blur 이후 draft 보존 |
| 클라이언트 업로드 2 MB 경계 | PASS | `after/C03-client-boundary.png`; 1,999,999/2,000,000 허용, 2,000,001 거부 |
| 키오스크 태그 화면 800/1280/1366px | PASS | `after/KA-05-{800,1280,1366}.png`; 가로 넘침·종료 버튼 및 열 배치 |
| Windows 네이티브 복제본 오프라인/관리자 인증 | PARTIAL | `after/native-{offline,admin-auth}.png`; 기존 호스트+현재 UI, 설치/새 호스트/실물 NFC 미검증 |
| 격리 실 API 이미지 저장·코드 표시/갱신 | PASS | `after/live-{item-image,code}.png`; OAuth는 시험 세션으로 대체, 운영 호출 없음 |
| 빈/로딩/검색 없음/이미지 실패/중복/만료/권한/거래 응답 유실 | PARTIAL | 기존 F01~F09 및 HTTP/host/bridge 회귀로 관련 경로 확인. 60개 화면의 모든 조합을 전수 재현하지 않음 |
| 실휴대폰·실제 브라우저 메뉴 확대·스크린리더 | BLOCKED | 최종 보고서 B05 수동 체크리스트 |

고유 캡처가 같은 UI 상태를 표현하는 KS-05/06처럼 설계 단위와 라우트가 일대일이지 않은 경우를 명시했다. QA를 위해 명세에 없는 화면을 새로 만들지 않았다. 객관적 결함 N01~N06의 원인·전후·수정·회귀는 최종 보고서에 기록했다.

# 요구사항 추적표

> **수정 후 추적 (2026-12-04):** [F01~F09 수정·검증](implementation-compliance-fixes.md) 완료(FIXED). 이 문서의 원문 요구사항 판정·상태 커버리지·해시는 최초 감사 시점 기록이다. FIXED는 연결된 결함 조건의 해결이며, 관련 화면 전체 요구를 일괄 PASS로 바꾸지 않는다. 실제 API/실물/접근성 잔여 B01~B06은 유지한다.


감사 기준·판정·결함 상세는 [본 보고서](implementation-compliance-audit.md). 2026-12-04, 구현 커밋 43aa21c.

60개 화면의 구성/동작과 공통 검수 문구를 모두 옮겨 추적한다. 설계 단위는 라우트 수가 아니다. PARTIAL은 구현 또는 fixture 검증은 있으나 원문 전체의 실제 데이터·권한·키보드·터치 검증이 완료되지 않았음을 뜻한다. FAIL은 연결된 결함에 한정하며 나머지 동작까지 실패했다는 뜻이 아니다. BLOCKED는 검증 근거 부족이다. 하단 PASS는 명시한 assertion·환경에만 적용한다.

## 화면별 원문과 결과

### UP-01 — PC 물품 조회

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UP-01.F | 로고/제목/검색/카테고리/대여 가능 필터/전체 수량/4열 카드. 이미지·물품명·가용수량·위치·상세 보기. 모바일 이용 안내 한 곳. 로그인/개인 메뉴 금지. | FAIL | F02 (필터 빈 문구), UM은 F01. T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UP-01.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 개별 (`UP-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png).

### UP-02 — PC 물품 상세

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UP-02.F | 목록 복귀, 실제 사진, 물품명·위치·카테고리·가용/전체 수량, 기존 설명 및 이용 조건. 거래 버튼 금지. | FAIL | F03 (빈 상세 복귀). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UP-02.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UP-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png).

### UP-03 — 모바일 이용 안내

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UP-03.F | 안내 버튼을 누르면 실제 모바일 접속 주소 안내. QR은 주소 및 지원 검증 후 적용. 닫기 제공. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UP-03.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UP-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png).

### UM-01 — 모바일 물품 조회

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-01.F | 헤더 로고, 제목, 이용 코드 보기, 검색, 가로 칩, 가용 필터, 2열 카드, 하단 4탭. 시안의 알림 제거. QR 아이콘 대신 코드/티켓 아이콘. 비로그인 상태의 코드 접근은 카카오 인증으로 연결. | FAIL | F02 (필터 빈 문구), UM은 F01. T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-01.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 개별 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-01-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-01-390.png).

### UM-02 — 모바일 물품 상세

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-02.F | 뒤로, 원본 사진, 물품명·위치·수량·상태·기존 설명, 통합 이용 코드 접근. 물품별 코드 생성 금지. 키오스크에서 대여 안내. | FAIL | F03 (빈 상세 복귀). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-02.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-02-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-02-390.png).

### UM-03 — 카카오 로그인

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-03.F | 브랜드 로고, 카카오 로그인 버튼, 돌아가기. 기존 OAuth 및 오류/취소 처리 유지. 다른 로그인 추가 금지. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-03.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/AuthFlow.tsx](../../frontend/src/mobile/AuthFlow.tsx). 렌더 근거: [frontend/test-results/audit-evidence/UM03.png](../../frontend/test-results/audit-evidence/UM03.png).

### UM-04 — 신규 이용자 등록

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-04.F | 기존 카카오 최초 가입 흐름에서 필요한 필드/동의만 노출. 독립 가입 폼 여부 미확인. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-04.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/AuthFlow.tsx](../../frontend/src/mobile/AuthFlow.tsx). 렌더 근거: [frontend/test-results/audit-evidence/UM04.png](../../frontend/test-results/audit-evidence/UM04.png).

### UM-05 — 통합 이용 코드

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-05.F | 현재 서버 발급 코드 강조, 복사 버튼, 키오스크 입력 안내, 코드 갱신 기존 정책. 로딩/실패/만료 상태. 예시 숫자 하드코딩 금지. | FAIL | F01 (모바일 가로 회전). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-05.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-05-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-05-390.png).

### UM-06 — 내 대여 현황

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-06.F | 대여 중/연체 구분, 실제 사진·명칭·반납 기한·상태, 상세 진입. 빈 상태에 물품 조회 링크. | FAIL | F01 (모바일 가로 회전). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-06.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-06-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-06-390.png).

### UM-07 — 대여 상세

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-07.F | 물품·대여일·반납 기한·상태·위치. 반납은 키오스크 안내, 직접 반납 버튼 금지. | FAIL | F01 (모바일 가로 회전). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-07.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-07-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-07-390.png).

### UM-08 — 이용 이력

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-08.F | 기존 검색/기간 필터, 대여·반납 기록, 시간·상태·물품. 빈 결과와 오류 분리. | FAIL | F01 (모바일 가로 회전). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-08.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-08-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-08-390.png).

### UM-09 — 내 정보

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| UM-09.F | 기존 계정 정보, 로그아웃. 지원되지 않는 개인정보 수정 기능 금지. | FAIL | F01 (모바일 가로 회전). T02: user-web/auth/refined-eco; T07. B01/B02/B05: 실제 공급자·API·휴대폰 및 모든 접근성 조합 미검증 |
| UM-09.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`UM-01.png`). 소스: [frontend/src/mobile/UserWeb.tsx](../../frontend/src/mobile/UserWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/UM-09-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-09-390.png).

### AD-01-PC — 관리자 로그인 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-01-PC.F | 기존 관리자 인증 필드, 오류, 제출 및 로딩. 사용자 OAuth와 혼동 금지. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-01-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD01-1440.png](../../frontend/test-results/audit-evidence/AD01-1440.png).

### AD-01-M — 관리자 로그인 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-01-M.F | 기존 관리자 인증 필드, 오류, 제출 및 로딩. 사용자 OAuth와 혼동 금지. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-01-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD01-390.png](../../frontend/test-results/audit-evidence/AD01-390.png).

### AD-02-PC — 대시보드 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-02-PC.F | 실제 지원 지표만, 전체 물품·가용·대여 중·점검/수리, 최근 내역, 상태 분포. PC 테이블, 모바일 요약과 리스트. 미지원 알림/통계/설정 제거. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-02-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 개별 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-02-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-1440.png).

### AD-02-M — 대시보드 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-02-M.F | 실제 지원 지표만, 전체 물품·가용·대여 중·점검/수리, 최근 내역, 상태 분포. PC 테이블, 모바일 요약과 리스트. 미지원 알림/통계/설정 제거. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-02-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-02-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-390.png).

### AD-03-PC — 물품 관리 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-03-PC.F | 검색·카테고리·상태 필터, 등록 버튼, 사진·물품명·위치·재고·상태·수정/상세. PC 테이블/모바일 리스트. 삭제 확인. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-03-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 부분 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-03-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-1440.png).

### AD-03-M — 물품 관리 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-03-M.F | 검색·카테고리·상태 필터, 등록 버튼, 사진·물품명·위치·재고·상태·수정/상세. PC 테이블/모바일 리스트. 삭제 확인. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-03-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-03-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-390.png).

### AD-04-PC — 물품 등록 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-04-PC.F | 실제 필수 필드 및 검증, 사진 등록/미리보기, 취소·저장. 기존 API 계약 유지. | FAIL | F04 (사진 선택/미리보기). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-04-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-04-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-1440.png).

### AD-04-M — 물품 등록 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-04-M.F | 실제 필수 필드 및 검증, 사진 등록/미리보기, 취소·저장. 기존 API 계약 유지. | FAIL | F04 (사진 선택/미리보기). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-04-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-04-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-390.png).

### AD-05-PC — 물품 수정 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-05-PC.F | 등록 폼 재사용, 기존값 로드, 변경/저장/취소, 실패 시 입력 유지. | FAIL | F04 (등록 폼 재사용·이미지 편집). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-05-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD05-1440.png](../../frontend/test-results/audit-evidence/AD05-1440.png).

### AD-05-M — 물품 수정 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-05-M.F | 등록 폼 재사용, 기존값 로드, 변경/저장/취소, 실패 시 입력 유지. | FAIL | F04 (등록 폼 재사용·이미지 편집). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-05-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD05-390.png](../../frontend/test-results/audit-evidence/AD05-390.png).

### AD-06-PC — 물품 상세 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-06-PC.F | 사진·속성·재고·연결 태그·상태. 태그 등록은 키오스크 관리자 모드에서만. | FAIL | F05/F09 (상세 사진·종류 이미지 제거). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-06-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD06-1440.png](../../frontend/test-results/audit-evidence/AD06-1440.png).

### AD-06-M — 물품 상세 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-06-M.F | 사진·속성·재고·연결 태그·상태. 태그 등록은 키오스크 관리자 모드에서만. | FAIL | F05/F09 (상세 사진·종류 이미지 제거). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-06-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD06-390.png](../../frontend/test-results/audit-evidence/AD06-390.png).

### AD-07-PC — 대여 관리 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-07-PC.F | 실제 대여 내역, 사용자·물품·기한·상태, 기존 지원 필터 및 상세. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-07-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-07-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-1440.png).

### AD-07-M — 대여 관리 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-07-M.F | 실제 대여 내역, 사용자·물품·기한·상태, 기존 지원 필터 및 상세. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-07-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-07-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-390.png).

### AD-08-PC — 이용 이력 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-08-PC.F | 전체 대여·반납 기록, 날짜·물품·회원·결과. 기존 검색 및 필터 지원 확인. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-08-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-08-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-1440.png).

### AD-08-M — 이용 이력 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-08-M.F | 전체 대여·반납 기록, 날짜·물품·회원·결과. 기존 검색 및 필터 지원 확인. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-08-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-08-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-390.png).

### AD-09-PC — 연체 관리 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-09-PC.F | 연체 상태 및 기한·회원·물품, 기존 지원 처리만. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-09-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD09-1440.png](../../frontend/test-results/audit-evidence/AD09-1440.png).

### AD-09-M — 연체 관리 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-09-M.F | 연체 상태 및 기한·회원·물품, 기존 지원 처리만. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-09-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD09-390.png](../../frontend/test-results/audit-evidence/AD09-390.png).

### AD-10-PC — 회원 관리 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-10-PC.F | 회원 검색 및 리스트/테이블, 상세 접근. 수동 등록은 미확인. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-10-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-10-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-1440.png).

### AD-10-M — 회원 관리 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-10-M.F | 회원 검색 및 리스트/테이블, 상세 접근. 수동 등록은 미확인. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-10-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/refined-eco/AD-10-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-390.png).

### AD-11-PC — 회원 상세 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-11-PC.F | 기존 허용 정보·대여 현황·이력·권한 작업. 개인정보 최소 노출. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-11-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD11-1440.png](../../frontend/test-results/audit-evidence/AD11-1440.png).

### AD-11-M — 회원 상세 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-11-M.F | 기존 허용 정보·대여 현황·이력·권한 작업. 개인정보 최소 노출. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-11-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD11-390.png](../../frontend/test-results/audit-evidence/AD11-390.png).

### AD-12-PC — 점검·수리 PC

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-12-PC.F | 물품·현재 상태·기존 상태 전환, 확인 및 오류 피드백. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-12-PC.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`AD-02-PC-table-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD12-1440.png](../../frontend/test-results/audit-evidence/AD12-1440.png).

### AD-12-M — 점검·수리 M

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| AD-12-M.F | 물품·현재 상태·기존 상태 전환, 확인 및 오류 피드백. | PARTIAL | 공통 F06/F08 (모바일 메뉴·토큰). T02: admin-web/admin-records/admin-search/refined-eco; T07. B02/B05: 실제 API 종단 및 모든 폼 오류·접근성 조합 미검증 |
| AD-12-M.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`AD-mobile-flow.png; AD-mobile-flow-variant.png`). 소스: [frontend/src/admin/AdminWeb.tsx](../../frontend/src/admin/AdminWeb.tsx). 렌더 근거: [frontend/test-results/audit-evidence/AD12-390.png](../../frontend/test-results/audit-evidence/AD12-390.png).

### KS-01 — 대여·반납 선택

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-01.F | 전체 화면 두 대형 카드, 제공 일러스트, 장애시 실제 원인 안내 및 불가 작업 비활성화. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-01.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 개별 (`KS-01.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: [frontend/test-results/refined-eco/KS-01-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-01-1920.png).

### KS-02 — 이용 코드 입력

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-02.F | 숫자 키패드, 현재 코드 길이 검증, 삭제/제출/취소. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-02.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-rent-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: [frontend/test-results/refined-eco/KS-02-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-02-1920.png).

### KS-03 — 이용 코드 인증

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-03.F | 검증 중/성공/실패, 개인정보 최소 노출, 다음 또는 재시도. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-03.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-rent-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-04 — 대여 NFC 인식

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-04.F | 리더기에 태그 접근 안내, 인식 대기·실패·재시도·취소. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-04.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-rent-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: [frontend/test-results/refined-eco/KS-04-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-04-1920.png).

### KS-05 — 대여 물품 확인

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-05.F | 실제 인식 물품 사진/플레이스홀더·명칭·상태·위치, 기존 가용성 검증. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-05.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-rent-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-06 — 대여 확정

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-06.F | 확인 화면의 확정 버튼, 처리 중 잠금, 서버 저장 성공 전 완료 금지. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-06.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-rent-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: [frontend/test-results/refined-eco/KS-06-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-06-1920.png).

### KS-07 — 대여 완료

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-07.F | 저장 성공 후 완료 및 처음으로, 세션/민감정보 초기화. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-07.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-rent-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: [frontend/test-results/refined-eco/KS-07-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-07-1920.png).

### KS-08 — 반납 NFC 인식

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-08.F | 태그 접근 안내, 인식 대기·오류·재시도. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-08.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-return-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-09 — 반납 물품 확인

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-09.F | 실제 물품 사진·명칭·위치, 반납 가능 검증. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-09.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-return-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-10 — 물품 상태 입력

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-10.F | 실제 상태 열거형에 따른 선택, 선택 완료 후 다음. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-10.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-return-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-11 — 반납 확정

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-11.F | 물품 및 선택 상태 확인, 처리 중 중복 방지. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-11.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-return-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-12 — 반납 완료

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-12.F | 서버 저장 성공 후 완료, 처음으로, 세션 초기화. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-12.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 통합 (`KS-return-flow.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-13 — NFC 오류

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-13.F | 인식 실패/미등록/리더기 연결 끊김 구분, 재시도 및 취소. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-13.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-14 — 서버 연결 장애

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-14.F | 실제 오류 상태, 거래 차단, 복구 후 재시도. 불확실한 거래 결과는 서버 조회 후 처리. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-14.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KS-15 — 취소/초기 복귀

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KS-15.F | 거래 미확정 상태에서 취소, 진행 중 요청은 결과 확인 후 초기화. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T03: kiosk-redesign/return-exceptions/reader; T04: installed/refined-eco. B03/B04: 실물 NFC·실거래 및 현재 설치 패키지 미검증 |
| KS-15.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KS-01.png`). 소스: [frontend/src/kiosk/KioskApp.tsx](../../frontend/src/kiosk/KioskApp.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KA-01 — 관리자 인증

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-01.F | 기존 접근 트리거 후 인증. 실패/취소/재시도. 서버측 권한 확인. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-01.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/admin/TagRegistration.tsx](../../frontend/src/admin/TagRegistration.tsx). 렌더 근거: [frontend/test-results/audit-native/native-admin-auth.png](../../frontend/test-results/audit-native/native-admin-auth.png).

### KA-02 — 시스템 관리

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-02.F | 서버·리더기 상태 카드 및 테스트, 태그 등록, 모드 종료. 실제 상태만 표시. | FAIL | F07 (800×1280 추가 크기). T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-02.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | FAIL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 개별 (`KA-02.png`). 소스: [frontend/src/kiosk/KioskSystem.tsx](../../frontend/src/kiosk/KioskSystem.tsx). 렌더 근거: [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png).

### KA-03 — 서버 상태

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-03.F | 연결 확인, 실제 응답 결과, 실패 및 재시도. | FAIL | F07 (800×1280 추가 크기). T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-03.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/kiosk/KioskSystem.tsx](../../frontend/src/kiosk/KioskSystem.tsx). 렌더 근거: [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png).

### KA-04 — 리더기 상태

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-04.F | 장치 연결 상태 및 인식 테스트, 테스트가 실제 거래를 발생시키지 않도록 분리. | FAIL | F07 (800×1280 추가 크기). T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-04.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/kiosk/KioskSystem.tsx](../../frontend/src/kiosk/KioskSystem.tsx). 렌더 근거: [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png).

### KA-05 — 등록 대상 물품 선택

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-05.F | 기존 물품 검색/목록·대상 확인, 등록되지 않은 물품 생성 금지. | CONFLICT | C02 (키오스크 CRUD 범위 충돌). T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-05.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/admin/TagRegistration.tsx](../../frontend/src/admin/TagRegistration.tsx). 렌더 근거: [frontend/test-results/audit-evidence/A07-kiosk-create-form.png](../../frontend/test-results/audit-evidence/A07-kiosk-create-form.png).

### KA-06 — NFC 태그 인식

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-06.F | 인식 대기, 이미 연결된 태그 및 오류 구분. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-06.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/admin/TagRegistration.tsx](../../frontend/src/admin/TagRegistration.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KA-07 — 태그 연결 확인

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-07.F | 대상 물품과 태그 정보 확인, 권한·중복 검증 및 명시적 확정. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-07.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/admin/TagRegistration.tsx](../../frontend/src/admin/TagRegistration.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KA-08 — 태그 등록 완료

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-08.F | 서버 저장 성공 후 완료 및 시스템 관리 복귀. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-08.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/admin/TagRegistration.tsx](../../frontend/src/admin/TagRegistration.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

### KA-09 — 연결/등록 오류

| 요구사항 ID | 원문 요구사항 | 준수 상태 | 근거와 잔여 |
|---|---|---|---|
| KA-09.F | 원인·복구 안내, 재시도 및 취소, 실패를 성공 처리 금지. | PARTIAL | 없음; 미검증 잔여는 PASS 아님. T04: admin-tags; T07(A07); KA-01은 T08 인증 폼. B03/B04: 실제 관리자 인증·태그·리더기 종단 미검증 |
| KA-09.V | 해당 해상도에서 잘림 없음, 키보드/터치 접근, 실제 데이터 및 기존 권한 확인. | PARTIAL | 기본 해상도 및 fixture/코드 확인 범위는 증거·상태표 참조. 전체 상태별 직접 수동 비교·실기기 권한 검증은 B05/B06 |

시안: 명세 (`KA-02.png`). 소스: [frontend/src/admin/TagRegistration.tsx](../../frontend/src/admin/TagRegistration.tsx). 렌더 근거: 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거.

## 공통 기능·보안·API 요구사항

PASS는 아래 명시된 시험 조건만의 결과다. 실제 운영 종단을 요구하는 경우 대응 B 항목은 별도로 BLOCKED다.

| ID | 요구사항·적용 서비스 | 상태 | 확인 증거 및 한계 |
|---|---|---|---|
| SC01 | 사용자 PC는 공개 조회 전용, 로그인/가입/코드/개인 메뉴 및 요청 없음 | PASS | T02 refined-eco: PC UA 1440/1024/390, 직접 code URL 리다이렉트·개인 API 0건 assertion |
| SC02 | PC 모바일 주소 안내 1곳, QR 지원 전 임의 생성 금지 | PASS | T02 refined-eco: 안내 dialog 실제 /mobile 주소, UserWeb DOM; QR 없음 |
| SC03 | 모바일 Kakao만, 최초 nickname/occupation 가입·취소/실패/복구 | PARTIAL | T02 auth 6 scenarios, T06. 실제 provider B01 |
| SC04 | 통합 코드 자동 생성·poll 동기화·계정 전환 격리, 포커스 재발급 금지 | PASS | T02 user-web 초기 발급/갱신/실패·계정 변경 assertion. fixture 코드이며 실제 B02 |
| SC05 | 모바일 코드/개인 대여/이력/내 정보 유지 | FAIL | 정상 세로 T02, 회전 T07 A03 → F01 |
| SC06 | 개인 대여/계정은 PC·관리자 웹·일반 키오스크 비적용 | N/A | 해당 서비스에 개인 화면 요구하지 않음. PC 차단 SC01, 관리자 권한은 SC12 |
| SC07 | 웹에서 물품 등록/수정/삭제·전체 대여·회원 관리, PC/M 기능 일관성 | PARTIAL | T02 CRUD/상태/검색·T07 상세 캡처. 실제 API B02, 이미지 F04/F09 |
| SC08 | 키오스크에서 물품 CRUD/전체 회원관리 금지 | CONFLICT | v1.3 function-scope·KA05 vs 11/27 내장 웹 전체 메뉴 보존. T07 A07, C02 |
| SC09 | 실제 대여/반납은 키오스크만 | PASS | 웹 화면에 실행 버튼 없음. T03/T04 native transport 경유 거래·공개 브라우저 HTTP 미사용 assertion. 물리 실거래 B03 |
| SC10 | 태그 연결은 키오스크 관리자, 웹은 조회/안내만 | PASS | T02 admin-web tags, T04 physical-scan fixture 없으면 연결 불가, T06 권한. 실태그 B03 |
| SC11 | 숨겨진 트리거는 인증 대체 불가, 개인 관리자 인증/로그아웃·만료 | PARTIAL | T04 separate authentication/inactivity, T05 transport, T06 interceptor; T08 폼. 실제 로그인 B02/B03 |
| SC12 | 일반 USER가 관리자 데이터/API 접근 불가 | PASS | T02 admin-search/records/web USER 거절·데이터요청 없음, T06 서버 권한 회귀. 전 API 보안침투 감사는 아님 |
| SC13 | 세션 만료시 표시 데이터/초안 제거, 재시도 가능 | PASS | T02 admin-records expired session, admin-web session change, session-recovery |
| TX01 | 서버 저장 성공 전 대여/반납 완료 표시 금지·명시적 최종 확인 | PASS | T03 정상/손상 확인 전 write0, T04 rent/return confirmation; 서버 T06. 실제 종단 B03 |
| TX02 | 중복 요청/응답 유실시 동일 operation/proof/body 재사용, 불확실 결과 보존 | PASS | T03 rental/return response loss, T04 host response loss/admin tag unknown, T05/T06 |
| TX03 | 반납 태그 먼저, 상태 열거형 보존, 뒤로/취소/유휴 중 확정 거래 보호 | PASS | T03 return-exceptions/kiosk-redesign, T04 installed return scan precedes code |
| TX04 | reader 장애·미등록·서버 오류 구분 및 복구 | PARTIAL | T03 reader recovery/state conflicts + T04 host mock. 실리더기 연결 해제 B03 |
| TX05 | 관리자 reader test는 거래/태그 write를 만들지 않음 | PASS | T04 system reader test counts 0 assertion. 실제 장비 B03 |
| API01 | 검색 조합·후속 페이지·총수·필터 변경시 페이지 초기화 | PASS | T02 admin-search/admin-records, T01 adminQueries tests. 10,000건 제한은 문서화된 기존 한계 S01 |
| API02 | 이미지 권한/형식/크기 검증·개별→종류 폴백 | PARTIAL | ItemPicture/ImageEditor/ItemMediaController + T06. 실제 base64 JSON 업로드 종단 B02, 종류 제거 F09, 크기 C03 |
| API03 | 오류를 정상/빈 목록으로 바꾸지 않음 | PARTIAL | 일반 서버 오류 T02 PASS, 가용 필터 빈 원인 F02 FAIL |
| API04 | 관리자 이력 반납 상태 표시 | N/A | 기존 화면 명세의 명시 요구 없음. 계약에 값이 있어 추가 제안 S03으로 기록 |
| LEG01 | SMS/PIN 가입·공통 관리자 비밀번호·별도 수동 회원가입 구현 | N/A | 이후 Kakao/개인 관리자 결정이 대체. 신규 복원하지 않음 |

## 디자인 시스템·공통 컴포넌트·Minimal Copy

| ID | 요구사항 | 상태 | 근거와 한계 |
|---|---|---|---|
| DS01 | v1.3 token JSON/CSS 정본 사용 | PARTIAL | 정본 CSS byte 비교는 증거 인덱스. 프로필 선택/소비 F08 |
| DS02 | 제공 로고·배경·일러스트·placeholder 원본 보존 | PASS | 런타임 10개 파일 SHA-256이 패키지 assets와 동일. 이미지 자체 변형 없음; CSS crop/배치는 별도 시각 범위 |
| DS03 | 기기별 배경 cover, 텍스트 가독성, 이중 장식 방지 | PARTIAL | UP/UM/AD/KS/KA 승인 직접 비교. 모든 scroll/zoom 조합은 B05/B06 |
| DS04 | 공통 사진 4:3 #EDE9DF radius12 contain, 큰 상세 이미지 | FAIL | F05: AD 상세 80×80/radius18 측정. 다른 사진 프레임의 전체 PASS 아님 |
| DS05 | 업로드 미리보기·원본 보존·실패/미등록 이미지 | FAIL | F04: 선택 즉시 PUT, 사전 preview 없음. T07 404 fallback, 실제 업로드 B02 |
| DS06 | PC4열/M2열·칩·하단4탭·admin PC표/M목록 | PARTIAL | 기준 캡처 및 T02 overflow; 320~414 추가. 모바일 회전 F01 |
| DS07 | 키오스크 넓은 터치·단계/취소·중복 방지·상태를 색만으로 표현하지 않음 | PARTIAL | T03/T04 및 1920/1366/1280. 추가800 세로 F07 |
| DS08 | focus/hover/pressed/disabled/loading 구분·키보드 label | PARTIAL | 기존 modal focus T02/T03, 메뉴 F06. 전체 screen reader·contrast B05 |
| DS09 | WCAG AA 대비 4.5:1/3:1, reduced motion·safe area | BLOCKED | 스타일 존재만으로 통과 판단하지 않음. 모든 조합 대비·OS 설정·실폰 시험 미수행 |
| MC01 | 광고/영문부제/알림/즐겨찾기/추천/임의 QR·샘플 운영값 제거 | PARTIAL | 주요 직접 비교 화면은 해당 기능 없음, rg 및 소스 확인. 전 상태의 모든 문구 수동 감사는 B06 |
| MC02 | 안전·오류·인증·조건·해결 안내 유지 | PARTIAL | fixture 오류/인증 캡처. F02 빈 결과 원인 오류 및 전체 상태 B06 |
| CMP01 | 모달/팝오버/드롭다운/폼 유효성·잠금·성공·실패 | PARTIAL | 상태 커버리지의 컴포넌트 목록 참조; 메뉴 F06·이미지 F04. 모든 조합은 미검증 |

## 추적 범위의 한계

현재 패키지의 화면별 원문 60개와 공통 요구를 추적했다. 역사 문서의 모든 문장을 독립 requirement로 원자화하거나 모든 API endpoint에 대해 브라우저 종단 시험을 한 것은 아니다. 권한·원자성·오류 처리의 PASS는 연결된 회귀 assertion 범위다. 추가 출시 게이트는 B01~B06을 해결한 뒤 같은 표에 증거를 누적해야 한다.

# 화면·상태 검증 커버리지

> **수정 후 추적 (2026-12-04):** [F01~F09 수정·검증](implementation-compliance-fixes.md) 완료(FIXED). 이 문서의 원문 요구사항 판정·상태 커버리지·해시는 최초 감사 시점 기록이다. FIXED는 연결된 결함 조건의 해결이며, 관련 화면 전체 요구를 일괄 PASS로 바꾸지 않는다. 실제 API/실물/접근성 잔여 B01~B06은 유지한다.


2026-12-04. [주 보고서](implementation-compliance-audit.md)의 T01~T09와 F/B 번호를 사용한다. **자동 테스트 통과는 해당 화면 모든 상태 PASS가 아니다.** 아래 '재현 범위' 밖의 상태는 BLOCKED(증거 미확보)이며 비적용은 N/A로 명시했다. 단순 캡처는 정상 렌더만 확인하며 저장·권한 성공 증거가 아니다.

## 화면별 확보 범위

| 화면 | 정상 렌더·시험 근거 | 예외·인터랙션 재현 범위 | 잔여 상태 |
|---|---|---|---|
| UP-01 | [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F02 (필터 빈 문구), UM은 F01 |
| UP-02 | [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F03 (빈 상세 복귀) |
| UP-03 | [frontend/test-results/refined-eco/UP-01-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UP-01-1440.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| UM-01 | [frontend/test-results/refined-eco/UM-01-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-01-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F02 (필터 빈 문구), UM은 F01 |
| UM-02 | [frontend/test-results/refined-eco/UM-02-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-02-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F03 (빈 상세 복귀) |
| UM-03 | [frontend/test-results/audit-evidence/UM03.png](../../frontend/test-results/audit-evidence/UM03.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| UM-04 | [frontend/test-results/audit-evidence/UM04.png](../../frontend/test-results/audit-evidence/UM04.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| UM-05 | [frontend/test-results/refined-eco/UM-05-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-05-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F01 (모바일 가로 회전) |
| UM-06 | [frontend/test-results/refined-eco/UM-06-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-06-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F01 (모바일 가로 회전) |
| UM-07 | [frontend/test-results/refined-eco/UM-07-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-07-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F01 (모바일 가로 회전) |
| UM-08 | [frontend/test-results/refined-eco/UM-08-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-08-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F01 (모바일 가로 회전) |
| UM-09 | [frontend/test-results/refined-eco/UM-09-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/UM-09-390.png) | T02 공통 catalog 오류/검색 없음/이미지 미등록, 코드 실패·계정변경·대여/이력. T07 가용 빈·상세 빈·404·긴 이름·회전 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F01 (모바일 가로 회전) |
| AD-01-PC | [frontend/test-results/audit-evidence/AD01-1440.png](../../frontend/test-results/audit-evidence/AD01-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-01-M | [frontend/test-results/audit-evidence/AD01-390.png](../../frontend/test-results/audit-evidence/AD01-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-02-PC | [frontend/test-results/refined-eco/AD-02-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-02-M | [frontend/test-results/refined-eco/AD-02-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-02-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-03-PC | [frontend/test-results/refined-eco/AD-03-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-03-M | [frontend/test-results/refined-eco/AD-03-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-03-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-04-PC | [frontend/test-results/refined-eco/AD-04-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F04 (사진 선택/미리보기) |
| AD-04-M | [frontend/test-results/refined-eco/AD-04-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-04-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F04 (사진 선택/미리보기) |
| AD-05-PC | [frontend/test-results/audit-evidence/AD05-1440.png](../../frontend/test-results/audit-evidence/AD05-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F04 (등록 폼 재사용·이미지 편집) |
| AD-05-M | [frontend/test-results/audit-evidence/AD05-390.png](../../frontend/test-results/audit-evidence/AD05-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F04 (등록 폼 재사용·이미지 편집) |
| AD-06-PC | [frontend/test-results/audit-evidence/AD06-1440.png](../../frontend/test-results/audit-evidence/AD06-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F05/F09 (상세 사진·종류 이미지 제거) |
| AD-06-M | [frontend/test-results/audit-evidence/AD06-390.png](../../frontend/test-results/audit-evidence/AD06-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F05/F09 (상세 사진·종류 이미지 제거) |
| AD-07-PC | [frontend/test-results/refined-eco/AD-07-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-07-M | [frontend/test-results/refined-eco/AD-07-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-07-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-08-PC | [frontend/test-results/refined-eco/AD-08-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-08-M | [frontend/test-results/refined-eco/AD-08-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-08-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-09-PC | [frontend/test-results/audit-evidence/AD09-1440.png](../../frontend/test-results/audit-evidence/AD09-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-09-M | [frontend/test-results/audit-evidence/AD09-390.png](../../frontend/test-results/audit-evidence/AD09-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-10-PC | [frontend/test-results/refined-eco/AD-10-1440.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-10-M | [frontend/test-results/refined-eco/AD-10-390.png](../../frontend/test-results/compliance-fixes/before/refined-eco/AD-10-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-11-PC | [frontend/test-results/audit-evidence/AD11-1440.png](../../frontend/test-results/audit-evidence/AD11-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-11-M | [frontend/test-results/audit-evidence/AD11-390.png](../../frontend/test-results/audit-evidence/AD11-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| AD-12-PC | [frontend/test-results/audit-evidence/AD12-1440.png](../../frontend/test-results/audit-evidence/AD12-1440.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| AD-12-M | [frontend/test-results/audit-evidence/AD12-390.png](../../frontend/test-results/audit-evidence/AD12-390.png) | T02 공통 권한거부/만료/검색/서버오류/중복 CRUD/불확실 결과·삭제확인. T07 추가 상세·메뉴·업로드500 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 공통 F06/F08 (모바일 메뉴·토큰) |
| KS-01 | [frontend/test-results/refined-eco/KS-01-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-01-1920.png) | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-02 | [frontend/test-results/refined-eco/KS-02-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-02-1920.png) | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-03 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-04 | [frontend/test-results/refined-eco/KS-04-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-04-1920.png) | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-05 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-06 | [frontend/test-results/refined-eco/KS-06-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-06-1920.png) | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-07 | [frontend/test-results/refined-eco/KS-07-1920.png](../../frontend/test-results/compliance-fixes/before/refined-eco/KS-07-1920.png) | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-08 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-09 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-10 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-11 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-12 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-13 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-14 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KS-15 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T03/T04 정상·손상 거래, 중복scan, 코드오류, 응답유실, 상태충돌, 유휴/취소, reader복구 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KA-01 | [frontend/test-results/audit-native/native-admin-auth.png](../../frontend/test-results/audit-native/native-admin-auth.png) | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KA-02 | [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png) | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F07 (800×1280 추가 크기) |
| KA-03 | [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png) | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F07 (800×1280 추가 크기) |
| KA-04 | [frontend/test-results/audit-evidence/KA02-1920x1080.png](../../frontend/test-results/audit-evidence/KA02-1920x1080.png) | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. F07 (800×1280 추가 크기) |
| KA-05 | [frontend/test-results/audit-evidence/A07-kiosk-create-form.png](../../frontend/test-results/audit-evidence/A07-kiosk-create-form.png) | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. C02 (키오스크 CRUD 범위 충돌) |
| KA-06 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KA-07 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KA-08 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |
| KA-09 | 해당 단계 독립 캡처 없음; 상기 자동 시나리오/소스 근거 | T04 인증·scan전 연결금지·unknown등록·유휴종료·reader시험. T07 시스템크기·CRUD노출 (서비스 공통 시험; 이 행의 모든 조합을 뜻하지 않음) | BLOCKED: 독립 상태별 수동 대조/실제 종단. 없음; 미검증 잔여는 PASS 아님 |

## 상태별 정확한 경계

| 상태 | 직접 수행한 근거 | 미수행 / 비적용 |
|---|---|---|
| 정상 데이터 | T02/T03/T04 fixture 화면·동작, T06 격리 서버 DB | fixture와 실 API를 연결한 UI 종단 BLOCKED |
| 빈 상태/검색 없음 | T02 catalog no-results/admin search, T07 가용 필터·빈 상세 | 모든 관리자/개인 목록 각각0건·페이지 끝 조합 BLOCKED |
| 로딩/처리중/비활성 | T02 create uncertainty, T03/T04 confirmation gating·unknown lock | 모든 짧은 로딩 프레임의 독립 스크린샷 BLOCKED |
| 이미지 미등록/실패 | T02 placeholder naturalWidth, T07 80개 물품·404 | 실제 세로/가로/투명 PNG 업로드→다운로드 종단 BLOCKED |
| 긴 물품명/많은 데이터 | T02 long lists and pagination, T07 80개 긴 이름 | 운영 최대량 메모리·네트워크 성능 BLOCKED |
| 잘못된 입력 | T02 auth profiles, T04 code length/keypad, T03 invalid code | 모든 관리자 필드 경계·이미지2MB 경계 BLOCKED |
| 중복 요청 | T02 create/status, T03/T04 lost transaction/proof/idempotency, T06 | 실제 reader/network에서 동시성 종단 BLOCKED |
| 인증 만료/권한 | T02 USER/expired/session switch, T06 interceptor | 실OAuth 제공자·실키오스크 계정 왕복 BLOCKED |
| 네트워크/서버 오류 | T02 retry/recovery, T03/T04 response loss; T08 서버 미설정 | 실제 API 구동 후 네트워크 단절 종단 BLOCKED |
| NFC 실패/복구 | T03 reader outage·unknown tag·conflict; T04 host fixture | 실물 NFC BLOCKED, 사용자/관리자 웹 NFC 입력은 N/A |
| 성공/실패 피드백 | T02 CRUD fixture; T03/T04 server ack 후 완료·오류; T06 DB | 실장비 저장 확인 BLOCKED |
| 확대/반응형 | 기준 PC1440×900/M390×844/K1920×1080, 추가320/360/375/414/768/1024/1280/1366/800; CSS zoom200%, enlarged text | 실제 브라우저 메뉴 확대·실폰 키보드·Safari/Firefox BLOCKED. CSS zoom은 대체 증거 아님 |

## 페이지 외 인터페이스 목록

| 인터페이스 | 확인 방식·상태 | 잔여 |
|---|---|---|
| 사용자 모바일 안내 dialog | T02 열기·주소, 소스 닫기 | 안내 포커스 순환 전체 BLOCKED |
| 사용자 물품 상세 및 대여 상세 | T02 direct path/Escape/focus/filter restore, T07 빈 상세 FAIL | 모든 요청유실 조합 BLOCKED |
| 사용자 auth/signup·코드 copy/retry·logout | T02 auth/user-web, T07 로그인/가입/취소 캡처 | 실제 clipboard/공급자/휴대폰 BLOCKED |
| 검색·category/status/month 필터 | T02 user/admin search·pagination, T07 available | 모든 native select keyboard/zoom 조합 BLOCKED |
| 관리자 등록·수정 modal | T02 create/unknown/validation/focus, T07 edit 캡처 | 실제 API 저장·전체 필드 오류 BLOCKED |
| 관리자 삭제·상태 확인 | T02 unknown status/restricted deletion/eligible confirmation | 실제 삭제 안 함; fixture만 |
| 관리자 이미지 파일선택 | T07 PUT500·미리보기 누락, F04/F09 | 실제 저장·종류 이미지 제거 기능 없음 |
| 관리자 모바일 menu popover | T07 Tab/Escape FAIL(F06), click 정상 | 모든 보조기기 BLOCKED |
| 관리자 계정/태그 정보 추가 페이지 | T07 PC/M 캡처, T02 session/태그 안내 | 모든 계정관리 mutation BLOCKED |
| 키오스크 코드 키패드·cancel/idle dialog | T03/T04 입력·삭제·취소focus·시간초과 | 실제 터치 키보드 BLOCKED |
| 키오스크 관리자 인증 modal | T04 host fixture 인증, T08 실제 Electron 폼 | 실제 서버 인증 BLOCKED |
| 시스템 연결 test·태그 대상/scan/확정·unknown result | T04 no-write test/unknown lock; T07 시스템 캡처 | 실장비/태그 등록 BLOCKED |

직접 사람이 열어 시안과 비교한 이미지는 주 보고서의 '승인 시안과 실제 렌더 비교' 표에 한정한다. 나머지는 캡처 생성·DOM assertion이며 수동 시각 승인으로 표기하지 않는다.

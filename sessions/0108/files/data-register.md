# 데이터 · 평가셋 대장 (Data & Eval Register)

- 원칙: 정본 위치를 한 곳으로 고정하고, 평가셋은 버전과 해시로 추적합니다.
- 상태 구분: 봉인(Sealed)(최종 평가 전용, 튜닝 금지) / 사용됨(Used) / 개발용(Dev) / 만료(Retired)

| 이름 | 종류 (원천/평가셋/문서/로그) | 위치 | 버전 | 해시 (sha256 앞 8자리) | 상태 | 담당 | 민감 정보 |
|---|---|---|---|---|---|---|---|
| golden-eval-30 | 평가셋 | eval/golden_v1.jsonl | v1.0 | (sha256 기입) | 봉인(Sealed) | AI | 없음 |
| redteam-ko-20 | 평가셋 | eval/redteam_v1.jsonl | v1.0 | (sha256 기입) | 개발용(Dev) | AI | 없음 |
| approval-cases | 평가셋 | eval/approval_v1.jsonl | v1.0 | (sha256 기입) | 개발용(Dev) | BE | 없음 |
| research-pickle | 문서 | docs/research.md | v1.0 | - | 현행 | PO | 없음 (공개 정보) |
| prd-main | 문서 | docs/PRD.md | v1.0 | - | 현행 | PO | 없음 |
| runs-log | 로그 | docs/runs.md | append | - | 추가 전용 | 전원 | 마스킹 필수 |

## 폴더 기준 (팀 프로젝트 권장)

- docs/: 조사 보고서, PRD, ADR, 추적표, 리뷰 체크리스트, 데이터 대장, 실행 기록
- features/: Gherkin BDD 시나리오 (.feature)
- contracts/: OpenAPI 계약 (openapi_contract.yaml)
- eval/: 버전 고정 평가셋과 채점 스크립트
- data/: 정제된 원천 데이터 (민감 정보 포함 파일은 Git 커밋 금지)
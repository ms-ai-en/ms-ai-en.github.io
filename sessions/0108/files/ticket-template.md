# 작업 티켓 템플릿 (3단 구조)

- 제목 예시: feat(approval): enforce deterministic price cap guard before payment
- 담당 역할: 구현(Maker) / 검증(Checker)

## 1. 배경과 정본 명세 링크

- 목적을 2~3줄로 적습니다. (장문 스펙을 복사하지 않고 링크만 남깁니다.)
- PRD: docs/PRD.md (REQ-01, REQ-02)
- ADR: docs/adr/0001-decision-record.md
- BDD: features/feature-spec.feature

## 2. 변경 범위와 제외 범위

- 수정 대상 파일:
  - src/approval_guard.py
  - tests/test_approval_guard.py
- 제외 범위 (Out of Scope):
  - 실제 외부 PG 연동, UI 디자인 변경, 다른 도메인 리팩터링

## 3. 완료 기준 (Definition of Done)

- [ ] pytest tests/test_approval_guard.py -v 전체 통과
- [ ] features/feature-spec.feature의 REQ-01, REQ-02 시나리오 통과
- [ ] 변경량 400줄 이하, ADR-0001 위반 없음
- [ ] 검증 담당자(다른 모델 또는 팀원)가 테스트 증빙을 확인하고 승인
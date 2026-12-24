# [Microsoft] AI 엔지니어(프로젝트 집중형) 강의 워크스페이스

Stripe 스타일의 통합 포털(`index.html`)과 공통 UI 엔진(`assets/shared/`), 회차별 독립 교안(`sessions/<id>/`)으로 분리된 GitHub Pages 정적 배포 패키지입니다.

## 로컬 미리보기

```bash
python3 -m http.server 8000
```

## GitHub Pages 배포 방법

1. 새 GitHub 저장소에 이 폴더 내용을 `main` 브랜치 루트로 커밋·푸시합니다.
2. **Settings → Pages → Build and deployment**에서 **Source: GitHub Actions**를 선택합니다.
3. 푸시할 때마다 `.github/workflows/deploy-pages.yml`이 `scripts/verify_deck.py` 검증 후 자동 배포합니다.

## 회차 추가(12/31, 01/05, 01/06, 01/08)

1. `sessions/1230/`을 복제해 `sessions/1231/` 등을 생성하고 `data.js`와 `images/`를 교체합니다.
2. `assets/portal/sessions.json`과 `sessions-data.js`에서 해당 회차의 `status`를 `"ready"`로 변경합니다.
3. `python3 scripts/verify_deck.py` 실행 후 `0 errors`를 확인하고 푸시합니다.

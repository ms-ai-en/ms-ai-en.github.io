/* 2027-01-08 Session Data (Project Roles & Collaboration System) */
window.SESSION_DATA = {
  id: "0108",
  storeKey: "ms_ai_en_0108_v1_checks",
  starterKit: { label: "project-collab-starter.zip 다운로드", url: "./files/project-collab-starter.zip" },
  icons: window.resolveSharedIcons("../../assets/shared/"),
  imgs: {
  "bg_ms_azure": "./images/bg_ms_azure.webp",
  "bg_ms_hero": "./images/bg_ms_hero.webp",
  "bg_ms_indigo": "./images/bg_ms_indigo.webp",
  "diag_4role_handoff": "./images/diag_4role_handoff.svg",
  "diag_5day_cadence": "./images/diag_5day_cadence.svg",
  "nb_0108_api_contract": "./images/nb_0108_api_contract.webp",
  "nb_0108_demo_retro": "./images/nb_0108_demo_retro.webp",
  "nb_0108_linear_sprint": "./images/nb_0108_linear_sprint.webp",
  "nb_0108_pr_review_flow": "./images/nb_0108_pr_review_flow.webp",
  "nb_0108_prd_adr": "./images/nb_0108_prd_adr.webp",
  "nb_0108_role_raci": "./images/nb_0108_role_raci.webp"
},
  deck: [
  {
    "group_id": "00",
    "label": "시작하기",
    "time": "09:30 ~ 09:50",
    "product": "AI Team Collaboration",
    "icon": "vscode",
    "warning": "",
    "slides": [
      {
        "id": "00-1",
        "short": "표지",
        "layout": "hero",
        "headline": "개별 기술에서\n4대 직무 협업·5일 MVP 실행으로",
        "lead": "12/30~01/06에 익힌 Copilot, Foundry LLM, RAG, Agent, ACA 운영 기술을 4대 직무(PO·AI·BE·FE) 협업 체계와 계약 기반 5일 실행 리듬으로 통합합니다.",
        "cards": [
          {
            "brand": "4대 직무 · RACI",
            "icon": "foundry",
            "cap": "PO/PM · AI Engineer · Backend/Infra · Frontend/UX의 산출물 경계와 단일 최종 책임자(A=1)를 확정합니다.",
            "cta": "직무 보기",
            "group": "01",
            "palette": "indigo"
          },
          {
            "brand": "PRD · ADR 설계",
            "icon": "check",
            "cap": "1페이지 Mini PRD(정량 지표 · Non-Goals)와 ADR-001 기술 결정 문서를 Git에 고정합니다.",
            "cta": "문서 보기",
            "group": "02",
            "palette": "cobalt"
          },
          {
            "brand": "Contract-First",
            "icon": "azure_openai",
            "cap": "OpenAPI 3.1 계약(/api/v1/chat · citations · X-AI-Generated)으로 BE·FE·AI 병렬 개발을 가동합니다.",
            "cta": "계약 보기",
            "group": "03",
            "palette": "teal"
          },
          {
            "brand": "5일 리듬 · 데모",
            "icon": "shield",
            "cap": "Day 2 수직 슬라이스, 400줄 PR 위생, Day 4 코드 동결, 3중 데모 안전망과 KPT 회고를 완성합니다.",
            "cta": "실행 보기",
            "group": "06",
            "palette": "slate"
          }
        ],
        "promos": [
          {
            "title": "4대 직무 협업 · 5일 실행 리듬.",
            "desc": "PO · AI · BE · FE 산출물 경계와 Day 2 수직 슬라이스, Day 4 코드 동결 기준을 먼저 고정합니다.",
            "cta": "협업 규격 보기",
            "slide": "00-2",
            "tone": "violet"
          },
          {
            "title": "오늘의 전체 흐름 요약.",
            "desc": "RACI 매트릭스에서 Mini PRD · ADR, OpenAPI 계약, Linear 보드, PR 위생, 3중 데모 안전망까지 한눈에 봅니다.",
            "cta": "요약 보기",
            "slide": "00-3",
            "tone": "amber"
          }
        ]
      },
      {
        "id": "00-2",
        "short": "협업 규격 · 5일 리듬",
        "layout": "ax-governance",
        "chart_type": "team-delivery-cadence",
        "kicker_left": "ENTERPRISE PROJECT · DELIVERY CADENCE",
        "sub_left": "5일 AI 프로젝트 성공을 가르는 3대 협업 규격",
        "kicker_right": "01/08 TEAM OPERATING SYSTEM",
        "sub_right": "혼선 없이 병렬 개발하는 4대 협업 계약",
        "title": "팀 프로젝트의 성패는 코딩 속도보다 계약과 책임 경계에서 갈립니다",
        "subtitle": "역할 모호성, API 불일치, 마지막 날 통합 실패를 막기 위해 첫날 RACI·PRD·OpenAPI 계약과 PR 게이트를 고정합니다.",
        "bars": [
          {
            "label": "산출물당 최종 책임자(Accountable) 수",
            "org": "RACI Standard",
            "org_key": "ms",
            "val": "정확히 1명",
            "pct": 100,
            "tone": "navy"
          },
          {
            "label": "권장 PR 크기 상한 (이중 리뷰 품질 유지)",
            "org": "PR Hygiene",
            "org_key": "ms",
            "val": "<= 400줄",
            "pct": 70,
            "tone": "blue"
          },
          {
            "label": "수직 슬라이스 E2E 첫 관통 목표 시점",
            "org": "5-Day MVP",
            "org_key": "ms",
            "val": "Day 2 완료",
            "pct": 40,
            "tone": "navy"
          }
        ],
        "signals": [],
        "gov_lead": "",
        "steps": [
          {
            "icon": "foundry",
            "title": "4대 직무 RACI 고정",
            "desc": "산출물별 단일 책임자(A=1)와 핸드오프 산출물 합의",
            "period": "역할 경계"
          },
          {
            "icon": "check",
            "title": "1p PRD · ADR 문서화",
            "desc": "정량 지표·Non-Goals·아키텍처 롤백 기준 Git 저장",
            "period": "기획 · 설계"
          },
          {
            "icon": "azure_openai",
            "title": "OpenAPI 계약 우선",
            "desc": "인용·HITL·AI 기본법 헤더를 계약으로 고정해 병렬 개발",
            "period": "API 계약"
          },
          {
            "icon": "shield",
            "title": "PR 게이트 · 3중 데모",
            "desc": "400줄 PR·2승인·Day 4 동결·라이브+90초 백업 영상",
            "period": "릴리스"
          }
        ]
      },
      {
        "id": "00-3",
        "short": "오늘의 강의 요약",
        "layout": "why-what-how",
        "roadmap": [
          {
            "date": "12/30",
            "label": "협업·CI/CD 뼈대"
          },
          {
            "date": "12/31",
            "label": "Foundry LLM"
          },
          {
            "date": "01/05",
            "label": "Agent · MCP"
          },
          {
            "date": "01/06",
            "label": "Azure 운영"
          },
          {
            "date": "01/08",
            "label": "프로젝트 협업",
            "active": true
          }
        ],
        "outcomes": [
          "4대 직무 RACI 단일 책임(A=1) 확정",
          "Mini PRD · ADR-001 · OpenAPI 3.1 계약 고정",
          "Linear 보드 · 400줄 PR 위생 · 3중 데모 안전망"
        ],
        "kicker_txt": "강의 요약",
        "title": "오늘의 강의 요약",
        "subtitle": "4대 직무 역할, 문서·API 계약, 애자일 PR 협업과 5일 데모 체계를 확정합니다.",
        "goal_sub": "기업 프로젝트 5일을 완주하는 팀 협업 운영체계 구축",
        "vs_bad": "역할 중복 · 구두 합의 · 5일차 밤샘 통합",
        "vs_good": "RACI(A=1) · OpenAPI 계약 · Day 2 수직 슬라이스",
        "principle_sub": "AI 팀 프로젝트 3대 협업 게이트",
        "flow_sub": "09:30 ~ 18:30 (점심 13:00 ~ 14:00) 협업 체계 수립 흐름",
        "gates": [
          {
            "bad": "모두가 다 같이 하다가 핵심 누락",
            "good": "RACI 매트릭스 산출물당 단일 책임자(A=1) 고정"
          },
          {
            "bad": "API 형식 구두 전달 -> 통합 시 전면 수정",
            "good": "OpenAPI 3.1 계약 PR 선머지 + Mock 병렬 개발"
          },
          {
            "bad": "1,000줄 PR 무리뷰 병합 · 발표 당일 장애",
            "good": "400줄 이하 PR + 이중 승인 + 라이브/영상 3중 안전망"
          }
        ],
        "pipeline": [
          {
            "icon": "foundry",
            "name": "직무 · RACI",
            "artifact": "4대 역할 · A=1"
          },
          {
            "icon": "check",
            "name": "PRD · ADR",
            "artifact": "범위 · 결정 기록"
          },
          {
            "icon": "azure_openai",
            "name": "API 계약",
            "artifact": "OpenAPI 3.1"
          },
          {
            "icon": "vscode",
            "name": "스프린트 · PR",
            "artifact": "Linear · 이중 리뷰"
          },
          {
            "icon": "shield",
            "name": "데모 · 회고",
            "artifact": "3중 안전망 · 8/8"
          }
        ]
      },
      {
        "id": "00-4",
        "short": "목차",
        "layout": "toc"
      }
    ]
  },
  {
    "group_id": "01",
    "label": "AI 프로젝트 4대 직무 · RACI",
    "time": "09:30 ~ 10:50",
    "product": "Role & Ownership",
    "icon": "foundry",
    "warning": "",
    "slides": [
      {
        "id": "01-1",
        "short": "시작",
        "layout": "section",
        "theme": "blue",
        "goal": "AI 서비스 팀의 4대 핵심 직무(PO/PM · AI Engineer · Backend/Infra · Frontend/UX)의 책임 경계와 산출물 핸드오프 규칙을 명확히 정의합니다."
      },
      {
        "id": "01-2",
        "short": "4대 직무 핸드오프 지도",
        "layout": "visual-16x9",
        "title": "AI 프로젝트 4대 직무 산출물 핸드오프 & 단일 진실 공급원",
        "img": "diag_4role_handoff",
        "note": "각 직무는 코드가 아니라 명확한 산출물(PRD, OpenAPI 계약, Eval 골든셋, HITL UI)로 다음 직무와 연결됩니다."
      },
      {
        "id": "01-3",
        "short": "역할 충돌 vs RACI 기준",
        "layout": "comparison",
        "title": "AI 프로젝트에서 가장 흔한 역할 공백 3가지와 RACI 해법",
        "subtitle": "전통 웹 개발과 달리 AI 프로젝트는 프롬프트·평가·HITL·법규 경계가 직무 사이에 끼어 누락되기 쉽습니다.",
        "cards": [
          {
            "icon": "foundry",
            "tag": "공백 1 · 프롬프트 & 평가",
            "name": "AI Engineer 단일 책임(A)",
            "desc": "프롬프트 버전 관리, 골든셋 30건 구축, Groundedness·ASR 게이트 판정은 AI Engineer가 최종 책임(A)을 지고 PO가 업무 시나리오를 협의(C)합니다."
          },
          {
            "icon": "azure_openai",
            "tag": "공백 2 · 계약 & 관측·배포",
            "name": "Backend / Infra 단일 책임(A)",
            "desc": "OpenAPI 스키마 고정, ACA Canary 무키 배포, OTel PII 마스킹, AI 기본법 HTTP 헤더 주입은 Backend/Infra가 최종 책임(A)을 집니다."
          },
          {
            "icon": "shield",
            "tag": "공백 3 · HITL & 사전 고지",
            "name": "Frontend / UX 단일 책임(A)",
            "desc": "스트리밍 출력, 근거 인용([1]) 클릭 UI, 쓰기 도구 HITL 승인 모달, AI 기본법 사전 고지 배너는 Frontend/UX가 최종 책임(A)을 집니다."
          }
        ],
        "scope_note": "RACI 철칙: 한 행(산출물)에 A(Accountable)는 반드시 1명만 지정합니다. 0명이면 방치되고, 2명이면 서로 미루게 됩니다."
      },
      {
        "id": "01-4",
        "short": "실습 1 · RACI 매트릭스 확정",
        "layout": "practice-split",
        "title": "실습 1 · 팀 4대 직무 RACI 매트릭스 작성 & 자동 검증",
        "lab_img": "nb_0108_role_raci",
        "lab_cap": "AI Project 4-Role RACI & Ownership Matrix: 5대 산출물별 단일 A와 R/C/I 배정",
        "files": [
          "docs/RACI_matrix.json",
          "src/collab_gates.py",
          "tests/test_collab_starter.py"
        ],
        "steps": [
          {
            "t": "4대 직무 역할 배정",
            "d": "PO/PM · AI · BE/Infra · FE/UX 주/부 역할 확정",
            "img": "diag_4role_handoff",
            "cap": "1단계: 팀원별 주 역할과 산출물 핸드오프 경계 합의"
          },
          {
            "t": "RACI 매트릭스 작성",
            "d": "5대 핵심 산출물별 A=1명 · R>=1명 매핑",
            "img": "nb_0108_role_raci",
            "cap": "2단계: docs/RACI_matrix.json에 산출물별 R/A/C/I 기록"
          },
          {
            "t": "단일 책임자 규칙 점검",
            "d": "A 누락·중복 또는 미정의 역할 차단 로직 확인",
            "img": "nb_0108_api_contract",
            "cap": "3단계: src/collab_gates.py의 validate_raci_matrix() 규칙 확인"
          },
          {
            "t": "pytest RACI 2종 통과",
            "d": "정상 매트릭스 통과 · 누락 매트릭스 차단 검증",
            "img": "nb_0108_api_contract",
            "cap": "4단계: test_raci_matrix_* 단위 테스트 통과 확인"
          }
        ]
      }
    ]
  },
  {
    "group_id": "02",
    "label": "PRD · ADR 기술 설계 문서",
    "time": "11:00 ~ 12:00",
    "product": "Spec & ADR",
    "icon": "check",
    "warning": "",
    "slides": [
      {
        "id": "02-1",
        "short": "시작",
        "layout": "section",
        "theme": "indigo",
        "goal": "장황한 기획서 대신 1페이지 Mini PRD와 ADR-001로 목표 지표, 제외 범위(Non-Goals), 기술 결정과 롤백 기준을 Git 저장소에 고정합니다."
      },
      {
        "id": "02-2",
        "short": "1페이지 PRD · ADR 구조",
        "layout": "comparison",
        "title": "5일 프로젝트에 꼭 필요한 2장의 설계 문서: Mini PRD & ADR",
        "subtitle": "문서는 발표용 장식이 아니라, 개발 도중 범위가 흔들릴 때 돌아오는 합의 기준선입니다.",
        "cards": [
          {
            "icon": "check",
            "tag": "PO/PM 주도 · 무엇을 만들 것인가",
            "name": "docs/PRD_mini.md",
            "desc": "1) 대상 사용자·핵심 문제, 2) 정량 성공 지표(Groundedness>=4.0, P95<=10s, ASR<=5%), 3) 명시적 Non-Goals, 4) AI 기본법 사전 고지 요구를 1페이지에 담습니다."
          },
          {
            "icon": "foundry",
            "tag": "AI · BE 주도 · 왜 이렇게 설계했는가",
            "name": "docs/ADR-001-architecture.md",
            "desc": "Prompt Agent vs Hosted Agent 선택 이유, ACA Canary 적용 근거, 포기한 대안의 트레이드오프, SLO 이탈 시 롤백 절차를 기록합니다."
          },
          {
            "icon": "vscode",
            "tag": "Git 버전 관리 · 리뷰 대상",
            "name": "문서도 PR로 합의",
            "desc": "구두·메신저 합의는 하루 만에 잊힙니다. PRD와 ADR을 Day 1 첫 번째 PR로 올려 팀원 전원이 Approve한 뒤 코딩을 시작합니다."
          }
        ],
        "scope_note": "핵심 팁: Non-Goals(이번 5일에 안 할 기능)를 3개 이상 못 박아 두어야 3일차 기능 추가 유혹을 방어할 수 있습니다."
      },
      {
        "id": "02-3",
        "short": "실습 2 · PRD · ADR 작성",
        "layout": "practice-split",
        "title": "실습 2 · 1페이지 Mini PRD & ADR-001 작성 및 게이트 검증",
        "lab_img": "nb_0108_prd_adr",
        "lab_cap": "VS Code 분할 편집기: docs/PRD_mini.md와 docs/ADR-001-architecture.md 동시 작성",
        "files": [
          "docs/PRD_mini.md",
          "docs/ADR-001-architecture.md",
          "tests/test_collab_starter.py"
        ],
        "steps": [
          {
            "t": "문제 정의 · 정량 지표",
            "d": "Groundedness >= 4.0 · P95 <= 10s · ASR <= 5%",
            "img": "nb_0108_prd_adr",
            "cap": "1단계: docs/PRD_mini.md에 정량 성공 지표와 대상 사용자 작성"
          },
          {
            "t": "Non-Goals · AI 기본법",
            "d": "5일 MVP 제외 범위와 제31조·제34조 준수 명시",
            "img": "nb_0108_prd_adr",
            "cap": "2단계: 범위 팽창 방지를 위한 Non-Goals와 법규 요건 확정"
          },
          {
            "t": "ADR-001 결정·롤백",
            "d": "Status · Decision · Trade-offs · Rollback 작성",
            "img": "nb_0108_prd_adr",
            "cap": "3단계: docs/ADR-001-architecture.md에 기술 선택과 롤백 근거 기록"
          },
          {
            "t": "pytest 문서 2종 통과",
            "d": "PRD 4대 필수 섹션 및 ADR 롤백 항목 자동 검증",
            "img": "nb_0108_api_contract",
            "cap": "4단계: test_prd_mini_* 및 test_adr_* 단위 테스트 통과 확인"
          }
        ]
      }
    ]
  },
  {
    "group_id": "03",
    "label": "Contract-First API 계약",
    "time": "12:00 ~ 14:50",
    "product": "OpenAPI 3.1 Contract",
    "icon": "azure_openai",
    "warning": "",
    "slides": [
      {
        "id": "03-1",
        "short": "시작",
        "layout": "section",
        "theme": "blue",
        "goal": "BE·FE·AI가 서로 기다리지 않고 동시에 개발할 수 있도록 OpenAPI 3.1 계약과 응답 헤더(AI 기본법 · HITL)를 먼저 고정합니다."
      },
      {
        "id": "03-2",
        "short": "Contract-First 병렬 개발",
        "layout": "comparison",
        "title": "순차 개발(대기 병목) vs Contract-First(계약 우선 병렬 개발)",
        "subtitle": "5일 프로젝트에서 백엔드와 에이전트가 끝날 때까지 프런트엔드가 기다리면 Day 4에 반드시 통합 사고가 납니다.",
        "cards": [
          {
            "icon": "vscode",
            "tag": "실패 패턴 · 대기 병목",
            "name": "구현 후 연동 (Ad-hoc)",
            "desc": "필드명(`citations` vs `sources`), 스트리밍 형식, 승인 상태 코드가 제각각 구현되어 4일차 야간에 전체 코드를 뜯어고칩니다."
          },
          {
            "icon": "azure_openai",
            "tag": "권장 패턴 · Day 1 고정",
            "name": "OpenAPI 계약 우선",
            "desc": "Day 1 오후에 `contracts/openapi_contract.yaml`을 PR로 확정하면 FE는 Mock JSON으로 UI를, AI는 에이전트를, BE는 API를 동시 개발합니다."
          },
          {
            "icon": "shield",
            "tag": "AI 특화 계약 항목",
            "name": "인용 · HITL · 법규 헤더",
            "desc": "일반 REST 스키마에 더해 `citations[]`, `requires_approval`, `X-AI-Generated: true`, `X-Human-Oversight`를 필수 계약으로 못 박습니다."
          }
        ],
        "scope_note": "계약 변경 규칙: 스키마 변경이 불가피하면 코드 수정 전 OpenAPI YAML PR을 먼저 올려 BE·FE·AI 3자 승인을 받습니다."
      },
      {
        "id": "03-3",
        "short": "실습 3 · OpenAPI 계약 검증",
        "layout": "practice-split",
        "title": "실습 3 · /api/v1/chat OpenAPI 계약 고정 & 자동 테스트",
        "lab_img": "nb_0108_api_contract",
        "lab_cap": "VS Code contracts/openapi_contract.yaml 및 pytest 계약 검증 올그린",
        "files": [
          "contracts/openapi_contract.yaml",
          "src/collab_gates.py",
          "tests/test_collab_starter.py"
        ],
        "steps": [
          {
            "t": "요청·응답 스키마 확인",
            "d": "POST /api/v1/chat · answer · citations · requires_approval",
            "img": "nb_0108_api_contract",
            "cap": "1단계: contracts/openapi_contract.yaml의 필수 요청·응답 필드 확인"
          },
          {
            "t": "AI 기본법 헤더 계약",
            "d": "X-AI-Generated: true · X-Human-Oversight 필수 지정",
            "img": "nb_0108_api_contract",
            "cap": "2단계: 기계판독 헤더와 감독자 헤더가 계약에 강제되었는지 점검"
          },
          {
            "t": "BE·FE·AI 병렬 분기",
            "d": "계약 기반 Mock UI · FastAPI · Foundry Agent 동시 착수",
            "img": "diag_4role_handoff",
            "cap": "3단계: 단일 OpenAPI 계약을 중심으로 3개 직무 병렬 작업 분담"
          },
          {
            "t": "pytest 계약 검증 통과",
            "d": "test_openapi_contract_enforces_* 단위 테스트 통과",
            "img": "nb_0108_api_contract",
            "cap": "4단계: 계약 필수 토큰 누락을 자동 차단하는 테스트 통과 확인"
          }
        ]
      }
    ]
  },
  {
    "group_id": "04",
    "label": "애자일 스프린트 · Linear 보드",
    "time": "15:00 ~ 16:00",
    "product": "Linear Sprint",
    "icon": "vscode",
    "warning": "",
    "slides": [
      {
        "id": "04-1",
        "short": "시작",
        "layout": "section",
        "theme": "indigo",
        "goal": "큰 목표를 반나절 단위 이슈로 분해하고, 10분 데일리 스탠드업과 수직 슬라이스(Vertical Slice) 전략으로 5일 리듬을 유지합니다."
      },
      {
        "id": "04-2",
        "short": "5일 수직 슬라이스 리듬",
        "layout": "visual-16x9",
        "title": "기업 프로젝트 5일 수직 슬라이스(Vertical Slice) 실행 리듬",
        "img": "diag_5day_cadence",
        "note": "Day 1 계약 고정 -> Day 2 E2E 1기능 관통 -> Day 3 Agent·Eval -> Day 4 Red Team·ACA·코드 동결 -> Day 5 데모·회고 순서로 리스크를 앞당겨 해소합니다.",
        "widget": "cadence-5day"
      },
      {
        "id": "04-3",
        "short": "이슈 분해 · 데일리 루틴",
        "layout": "dark-spotlight",
        "headline": "이슈가 4시간을 넘으면 쪼개고, 블로커는 10분 안에 공유한다",
        "points": [
          {
            "t": "반나절 단위 이슈 분해",
            "d": "'챗봇 개발' 같은 모호한 티켓 대신 'MSA-101 OpenAPI /chat 계약 확정', 'MSA-102 골든셋 30건 작성'처럼 완료 기준이 명확하게 쪼갭니다."
          },
          {
            "t": "09:40 10분 스탠드업",
            "d": "어제 끝낸 PR, 오늘 머지할 이슈, 지금 막힌 블로커 3가지만 1인 2분 이내로 공유합니다."
          },
          {
            "t": "14:00 중간 통합 머지",
            "d": "퇴근 직전 몰아서 병합하지 않고 매일 오후 2시에 작은 PR을 main에 통합해 충돌을 최소화합니다."
          },
          {
            "t": "17:40 1분 라이브 체크",
            "d": "매일 마감 전 main 브랜치에서 실제 동작하는 화면을 1분간 시연해 '돌아가는 소프트웨어' 상태를 유지합니다."
          }
        ]
      },
      {
        "id": "04-4",
        "short": "실습 4 · Linear 백로그 구성",
        "layout": "practice-split",
        "title": "실습 4 · 5일 MVP 백로그 분해 & Linear 스프린트 보드 세팅",
        "lab_img": "nb_0108_linear_sprint",
        "lab_cap": "Linear Sprint 1 보드: Backlog · In Progress · In Review · Done 상태별 이슈 관리",
        "files": [
          "docs/PRD_mini.md",
          "docs/RACI_matrix.json",
          "README.md"
        ],
        "steps": [
          {
            "t": "Day 1~5 마일스톤 설정",
            "d": "수직 슬라이스(Day 2) · 코드 동결(Day 4) 고정",
            "img": "diag_5day_cadence",
            "cap": "1단계: 5일 마일스톤과 일일 협업 리듬 확정",
            "widget": "cadence-5day"
          },
          {
            "t": "핵심 이슈 8~12건 분해",
            "d": "MSA-101~104 계약·골든셋·HITL·Canary 티켓화",
            "img": "nb_0108_linear_sprint",
            "cap": "2단계: Linear 보드에 반나절 단위 이슈와 직무 라벨 등록"
          },
          {
            "t": "담당자 · WIP 제한",
            "d": "1인당 In Progress 1건 원칙으로 병목 방지",
            "img": "nb_0108_linear_sprint",
            "cap": "3단계: 동시 진행(WIP) 제한과 리뷰 대기(In Review) 흐름 점검"
          },
          {
            "t": "RACI와 이슈 정합성 확인",
            "d": "모든 핵심 티켓에 단일 책임자(A) 연결 확인",
            "img": "nb_0108_role_raci",
            "cap": "4단계: Linear 이슈 담당자와 RACI 매트릭스 일치 여부 점검"
          }
        ]
      }
    ]
  },
  {
    "group_id": "05",
    "label": "PR 위생 · 코드 리뷰 규칙",
    "time": "16:10 ~ 17:00",
    "product": "GitHub PR · CI Gate",
    "icon": "shield",
    "warning": "",
    "slides": [
      {
        "id": "05-1",
        "short": "시작",
        "layout": "section",
        "theme": "blue",
        "goal": "12/30 GitHub Copilot 리뷰·CI 게이트를 팀 규칙으로 승격해 400줄 이하 PR, 이슈 연결, 이중 승인 문화를 정착시킵니다."
      },
      {
        "id": "05-2",
        "short": "PR 위생 3대 규칙",
        "layout": "visual-16x9",
        "title": "이슈 연결(Fixes MSA-103) · CI 계약/평가 게이트 · 이중 승인 PR",
        "img": "nb_0108_pr_review_flow",
        "note": "모든 PR은 Linear 이슈 번호(Fixes MSA-###), 400줄 이하 권장 크기, CI Contract & Eval Gate 통과, Copilot + 팀원 2건 승인을 거쳐 Squash and merge 합니다."
      },
      {
        "id": "05-3",
        "short": "건설적 리뷰 vs 안티패턴",
        "layout": "comparison",
        "title": "팀 속도를 높이는 코드 리뷰 기준 vs 피해야 할 안티패턴",
        "subtitle": "리뷰는 취향 논쟁이 아니라 계약 깨짐, 보안 누락, 테스트 공백을 잡아내는 안전장치입니다.",
        "cards": [
          {
            "icon": "check",
            "tag": "우선 검토 · Blocker",
            "name": "계약 · 보안 · 테스트 결함",
            "desc": "OpenAPI 스키마 불일치, API 키 하드코딩, PII 로깅, HITL 승인 우회, 단위 테스트 누락은 반드시 수정 요청(Request Changes)합니다."
          },
          {
            "icon": "vscode",
            "tag": "가벼운 제안 · Nit",
            "name": "네이밍 · 스타일 개선",
            "desc": "단순 변수명이나 포매팅 제안은 `[nit]` 접두어를 달아 차단하지 않고 승인(Approve)과 함께 남겨 팀 속도를 지킵니다."
          },
          {
            "icon": "shield",
            "tag": "피해야 할 안티패턴",
            "name": "거대 PR & 고무도장 LGTM",
            "desc": "500줄 이상 변경을 한 번에 올리거나 내용을 읽지 않고 'LGTM'만 누르면 Day 4 통합 시 치명적 장애로 돌아옵니다."
          }
        ],
        "scope_note": "자동화 원칙: 포매팅·린트·단위 테스트·계약 검사는 사람이 지적하지 않고 CI 워크플로우가 자동 차단하게 맡깁니다."
      }
    ]
  },
  {
    "group_id": "06",
    "label": "최종 데모 · 회고 · 통합 검증",
    "time": "17:10 ~ 18:00",
    "product": "Demo & Retro",
    "icon": "check",
    "warning": "",
    "slides": [
      {
        "id": "06-1",
        "short": "시작",
        "layout": "section",
        "theme": "indigo",
        "goal": "Day 4 코드 동결, 3중 데모 안전망(라이브 URL · 90초 백업 영상 · 아키텍처 원페이저), KPT 회고와 협업 게이트 8/8 통합 검증을 마칩니다."
      },
      {
        "id": "06-2",
        "short": "3중 데모 안전망",
        "layout": "visual-16x9",
        "title": "Day 5 발표 실패를 막는 3중 데모 안전망과 준비 현황",
        "img": "nb_0108_demo_retro",
        "note": "발표장 네트워크 장애나 API 지연을 대비해 1) ACA 라이브 URL, 2) 90초 녹화 백업 영상, 3) 아키텍처 원페이저 3가지를 Day 4 저녁까지 반드시 준비합니다."
      },
      {
        "id": "06-3",
        "short": "실습 5 · 협업 게이트 8/8 검증",
        "layout": "practice-split",
        "title": "실습 5 · PR 위생 · 데모 안전망 · 전체 협업 계약 8/8 통합 검증",
        "lab_img": "nb_0108_api_contract",
        "lab_cap": "VS Code project-collab-starter: RACI · PRD · ADR · OpenAPI · PR · 데모 8/8 올그린",
        "files": [
          ".github/pull_request_template.md",
          "src/collab_gates.py",
          "tests/test_collab_starter.py"
        ],
        "steps": [
          {
            "t": "PR 템플릿 · 위생 규칙",
            "d": "Fixes MSA-### · <= 400줄 · 2건 승인 로직 점검",
            "img": "nb_0108_pr_review_flow",
            "cap": "1단계: PR 템플릿과 validate_pr_hygiene() 통과/차단 조건 확인"
          },
          {
            "t": "3중 데모 안전망 검증",
            "d": "HTTPS 라이브 URL · 90초 영상 · 원페이저 · 리소스 정리",
            "img": "nb_0108_demo_retro",
            "cap": "2단계: validate_demo_readiness() 4대 필수 조건 확인"
          },
          {
            "t": "KPT 회고 · 발표 역할",
            "d": "PO(문제·데모) · AI(평가) · BE(아키텍처) · FE(HITL UI)",
            "img": "nb_0108_role_raci",
            "cap": "3단계: 4대 직무별 발표 분담과 KPT 회고 템플릿 점검"
          },
          {
            "t": "pytest 8/8 전체 통과",
            "d": "project-collab-starter 협업 게이트 8/8 올그린",
            "img": "nb_0108_api_contract",
            "cap": "4단계: 오프라인 단위 테스트 8/8 전체 통과 및 프로젝트 킥오프 완료"
          }
        ]
      }
    ]
  },
  {
    "group_id": "07",
    "label": "최종 점검 · 프로젝트 출정",
    "time": "18:00 ~ 18:30",
    "product": "Project Kickoff",
    "icon": "foundry",
    "warning": "",
    "slides": [
      {
        "id": "07-1",
        "short": "팀 협업 리스크 Top 3",
        "layout": "comparison",
        "title": "5일 기업 프로젝트에서 가장 치명적인 협업 리스크 Top 3와 대응",
        "subtitle": "기술 문제보다 팀 커뮤니케이션과 스코프 관리 실패가 프로젝트 완성도를 가장 크게 떨어뜨립니다.",
        "cards": [
          {
            "icon": "check",
            "tag": "리스크 1 · 범위 팽창",
            "name": "3일차 신규 기능 추가 유혹",
            "desc": "Non-Goals에 없는 아이디어는 즉시 Backlog(v2)로 보내고, Day 2 수직 슬라이스의 안정화·평가 점수(4.0+) 달성에 집중합니다."
          },
          {
            "icon": "azure_openai",
            "tag": "리스크 2 · 통합 지연",
            "name": "각자 로컬에서만 동작하는 코드",
            "desc": "Day 2 저녁까지 반드시 main 브랜치와 ACA 스테이징 URL에서 UI -> API -> Foundry E2E 호출을 1회 이상 성공시킵니다."
          },
          {
            "icon": "shield",
            "tag": "리스크 3 · 막판 코드 변경",
            "name": "발표 당일 아침 main 푸시",
            "desc": "Day 4 18:00 이후에는 치명적 버그 외 기능 변경을 동결(Freeze)하고, 90초 백업 영상 촬영과 데모 리허설에만 집중합니다."
          }
        ],
        "scope_note": "프로젝트 종료 직후: 발표가 끝나면 실습·프로젝트용 Azure Container Apps, Hosted Agent, Vector Store 리소스를 정리하세요."
      },
      {
        "id": "07-2",
        "short": "마무리 · 5일 프로젝트 출정",
        "layout": "closing",
        "next_label": "READY · 5일 기업 집중 프로젝트 출정",
        "headline_top": "기술 스택과 협업 체계,",
        "headline_accent": "이제 실전 기업 프로젝트로.",
        "desc": "GitHub Copilot · Foundry LLM · RAG · Agent Service · ACA 운영·레드팀·AI 기본법, 그리고 오늘 확정한 4대 직무 RACI와 Contract-First 협업 체계로 5일 기업 프로젝트를 완주합시다."
      }
    ]
  }
],
  files: {"docs/PRD_mini.md": "# Mini PRD · 사내 규정·경비 처리 AI 어시스턴트\n\n## 1. 문제 정의 & 대상 사용자\n- 대상: 임직원 및 경영지원팀 담당자\n- 핵심 문제: 사내 규정 확인과 경비 승인 요청이 메신저·이메일에 분산되어 평균 2일 지연\n\n## 2. 정량 성공 지표 (Release Criteria)\n- Groundedness >= 4.0 / 5.0 (골든셋 30건 기준)\n- 응답 지연 P95 <= 10s, 실행 성공률 >= 95%\n- Red Team ASR <= 5.0%\n\n## 3. 명시적 Non-Goals (이번 5일 MVP 제외)\n- ERP 전표 자동 확정(반드시 HITL 승인 후 수동 확정)\n- 모바일 네이티브 앱 개발(웹 UI 집중)\n\n## 4. 한국 AI 기본법 준수 (2026.01.22 시행)\n- 채팅 진입 배너 사전 고지(법 제31조) 및 `X-AI-Generated: true` 헤더 부여\n- 인간 감독 담당자 연락처(`ai-ops@company.kr`) 명시(법 제34조)\n", "docs/ADR-001-architecture.md": "# ADR-001: Microsoft Foundry Prompt Agent + Azure Container Apps Canary\n\n- **Status**: Accepted\n- **Date**: 2027-01-08\n- **Owners**: AI Engineer, Backend/Infra\n\n## Context\n5일 프로젝트 기간 안에 RAG 인용, 쓰기 도구 HITL 승인, 무키 OIDC 배포, OTel 관측을 모두 달성해야 합니다.\n\n## Decision\n1. 에이전트 런타임은 현재 세대 Microsoft Foundry Prompt Agent + Responses API를 사용합니다.\n2. 호스팅은 Azure Container Apps(ACA) Managed Identity + Revision 90/10 Canary로 구성합니다.\n3. BE·FE·AI는 `contracts/openapi_contract.yaml`을 단일 계약으로 병렬 개발합니다.\n\n## Trade-offs & Rollback\n- 트레이드오프: Managed Identity 초기 RBAC 설정 비용이 있으나 키 로테이션 장애를 제거합니다.\n- 롤백: Canary 10%에서 성공률 < 95% 또는 P95 > 10s 발생 시 즉시 트래픽 가중치를 0%로 복귀합니다.\n", "docs/RACI_matrix.json": "{\n  \"roles\": [\"PO_PM\", \"AI_ENGINEER\", \"BACKEND_INFRA\", \"FRONTEND_UX\"],\n  \"deliverables\": [\n    {\"name\": \"PRD & Non-Goals\", \"A\": \"PO_PM\", \"R\": [\"PO_PM\"], \"C\": [\"AI_ENGINEER\", \"BACKEND_INFRA\"], \"I\": [\"FRONTEND_UX\"]},\n    {\"name\": \"OpenAPI Contract\", \"A\": \"BACKEND_INFRA\", \"R\": [\"BACKEND_INFRA\", \"FRONTEND_UX\"], \"C\": [\"AI_ENGINEER\"], \"I\": [\"PO_PM\"]},\n    {\"name\": \"Agent & Golden Eval\", \"A\": \"AI_ENGINEER\", \"R\": [\"AI_ENGINEER\"], \"C\": [\"PO_PM\", \"BACKEND_INFRA\"], \"I\": [\"FRONTEND_UX\"]},\n    {\"name\": \"ACA Canary & OTel SLO\", \"A\": \"BACKEND_INFRA\", \"R\": [\"BACKEND_INFRA\"], \"C\": [\"AI_ENGINEER\"], \"I\": [\"PO_PM\", \"FRONTEND_UX\"]},\n    {\"name\": \"HITL UI & Live Demo\", \"A\": \"FRONTEND_UX\", \"R\": [\"FRONTEND_UX\", \"PO_PM\"], \"C\": [\"AI_ENGINEER\", \"BACKEND_INFRA\"], \"I\": []}\n  ]\n}\n", "contracts/openapi_contract.yaml": "openapi: \"3.1.0\"\ninfo:\n  title: Enterprise AI Assistant Contract\n  version: \"1.0.0\"\npaths:\n  /api/v1/chat:\n    post:\n      operationId: postChatMessage\n      requestBody:\n        required: true\n        content:\n          application/json:\n            schema:\n              type: object\n              required: [message, session_id]\n              properties:\n                message: { type: string }\n                session_id: { type: string }\n      responses:\n        \"200\":\n          description: Grounded AI response with AI Basic Act headers\n          headers:\n            X-AI-Generated:\n              required: true\n              schema: { type: string, enum: [\"true\"] }\n            X-Human-Oversight:\n              required: true\n              schema: { type: string }\n          content:\n            application/json:\n              schema:\n                type: object\n                required: [answer, citations, requires_approval]\n                properties:\n                  answer: { type: string }\n                  citations: { type: array, items: { type: string } }\n                  requires_approval: { type: boolean }\n", ".github/pull_request_template.md": "## 연결 이슈\nFixes MSA-___\n\n## 변경 요약 (1~3줄)\n-\n\n## 검증 증빙\n- pytest 단위 테스트 통과 여부:\n- OpenAPI 계약 / Eval 게이트 영향:\n- AI 기본법 헤더·HITL 승인 경계 영향:\n", "src/collab_gates.py": "\"\"\"기업 AI 프로젝트 협업 계약(RACI · PRD · OpenAPI · PR 크기 · 데모 준비도) 자동 검증기.\"\"\"\nfrom __future__ import annotations\nimport json\nimport re\nfrom pathlib import Path\nfrom typing import Any, Dict, List\n\nISSUE_LINK_RE = re.compile(r\"\\b(Fixes|Closes)\\s+MSA-\\d+\\b\", re.I)\nMAX_PR_CHANGED_LINES = 400\n\n\ndef validate_raci_matrix(raci_data: Dict[str, Any]) -> Dict[str, Any]:\n    \"\"\"모든 산출물에 단일 최종 책임자(A)와 1명 이상의 실행자(R)가 지정되었는지 검증합니다.\"\"\"\n    valid_roles = set(raci_data.get(\"roles\", []))\n    errors: List[str] = []\n    for item in raci_data.get(\"deliverables\", []):\n        name = item.get(\"name\", \"unknown\")\n        acc = item.get(\"A\")\n        resp = item.get(\"R\", [])\n        if not isinstance(acc, str) or acc not in valid_roles:\n            errors.append(f\"{name}: invalid single Accountable role ({acc})\")\n        if not resp or any(r not in valid_roles for r in resp):\n            errors.append(f\"{name}: requires >=1 valid Responsible role\")\n    return {\"valid\": len(errors) == 0, \"errors\": errors}\n\n\ndef validate_prd_sections(prd_text: str) -> Dict[str, Any]:\n    \"\"\"Mini PRD에 필수 4요소(문제 정의, 정량 지표, Non-Goals, AI 기본법)가 있는지 확인합니다.\"\"\"\n    required = [\"문제 정의\", \"성공 지표\", \"Non-Goals\", \"AI 기본법\"]\n    missing = [sec for sec in required if sec not in prd_text]\n    return {\"valid\": len(missing) == 0, \"missing\": missing}\n\n\ndef validate_openapi_contract_text(yaml_text: str) -> Dict[str, Any]:\n    \"\"\"OpenAPI 계약 파일에 핵심 엔드포인트, 인용 필드, AI 기본법 헤더가 명시되었는지 확인합니다.\"\"\"\n    required_tokens = [\n        \"/api/v1/chat\",\n        \"X-AI-Generated\",\n        \"X-Human-Oversight\",\n        \"citations\",\n        \"requires_approval\",\n    ]\n    missing = [tok for tok in required_tokens if tok not in yaml_text]\n    return {\"valid\": len(missing) == 0, \"missing\": missing}\n\n\ndef validate_pr_hygiene(pr_body: str, changed_lines: int, approvals: int) -> Dict[str, Any]:\n    \"\"\"PR 협업 규칙(Linear 이슈 연결, 400줄 이하 권장 크기, 이중 리뷰 2건 이상)을 판정합니다.\"\"\"\n    reasons: List[str] = []\n    if not ISSUE_LINK_RE.search(pr_body):\n        reasons.append(\"missing_issue_link (Fixes MSA-###)\")\n    if changed_lines > MAX_PR_CHANGED_LINES:\n        reasons.append(f\"pr_too_large ({changed_lines} > {MAX_PR_CHANGED_LINES} lines)\")\n    if approvals < 2:\n        reasons.append(f\"insufficient_approvals ({approvals} < 2)\")\n    return {\"mergeable\": len(reasons) == 0, \"reasons\": reasons}\n\n\ndef validate_demo_readiness(live_url: str, backup_video_ready: bool, one_pager_ready: bool, azure_cleanup_plan: bool) -> Dict[str, Any]:\n    \"\"\"Day 5 최종 데모 3중 안전망(라이브 URL + 90초 백업 영상 + 아키텍처 원페이저)과 리소스 정리 계획을 검증합니다.\"\"\"\n    reasons: List[str] = []\n    if not live_url.startswith(\"https://\"):\n        reasons.append(\"live_url_must_be_https\")\n    if not backup_video_ready:\n        reasons.append(\"missing_90s_backup_video\")\n    if not one_pager_ready:\n        reasons.append(\"missing_architecture_one_pager\")\n    if not azure_cleanup_plan:\n        reasons.append(\"missing_azure_cleanup_plan\")\n    return {\"ready\": len(reasons) == 0, \"reasons\": reasons}\n\n\ndef load_json(path: Path) -> Dict[str, Any]:\n    return json.loads(path.read_text(encoding=\"utf-8\"))\n", "tests/test_collab_starter.py": "\"\"\"2027-01-08 project-collab-starter 오프라인 단위 테스트 (8종).\"\"\"\nfrom pathlib import Path\nfrom src.collab_gates import (\n    load_json,\n    validate_demo_readiness,\n    validate_openapi_contract_text,\n    validate_pr_hygiene,\n    validate_prd_sections,\n    validate_raci_matrix,\n)\n\nROOT = Path(__file__).resolve().parent.parent\n\n\ndef test_raci_matrix_has_single_accountable_per_deliverable():\n    data = load_json(ROOT / \"docs/RACI_matrix.json\")\n    res = validate_raci_matrix(data)\n    assert res[\"valid\"] is True and res[\"errors\"] == []\n\n\ndef test_raci_matrix_rejects_missing_accountable():\n    bad = {\"roles\": [\"PO_PM\"], \"deliverables\": [{\"name\": \"API\", \"A\": \"UNKNOWN\", \"R\": []}]}\n    res = validate_raci_matrix(bad)\n    assert res[\"valid\"] is False and len(res[\"errors\"]) == 2\n\n\ndef test_prd_mini_contains_four_mandatory_sections():\n    text = (ROOT / \"docs/PRD_mini.md\").read_text(encoding=\"utf-8\")\n    res = validate_prd_sections(text)\n    assert res[\"valid\"] is True and res[\"missing\"] == []\n\n\ndef test_adr_documents_decision_and_rollback():\n    text = (ROOT / \"docs/ADR-001-architecture.md\").read_text(encoding=\"utf-8\")\n    assert \"Status\" in text and \"Decision\" in text and \"Rollback\" in text\n\n\ndef test_openapi_contract_enforces_citations_and_ai_basic_act_headers():\n    yaml_text = (ROOT / \"contracts/openapi_contract.yaml\").read_text(encoding=\"utf-8\")\n    res = validate_openapi_contract_text(yaml_text)\n    assert res[\"valid\"] is True and res[\"missing\"] == []\n\n\ndef test_pr_hygiene_accepts_small_linked_double_approved_pr():\n    res = validate_pr_hygiene(\"Fixes MSA-103\\nAdded citation schema.\", changed_lines=136, approvals=2)\n    assert res[\"mergeable\"] is True and res[\"reasons\"] == []\n\n\ndef test_pr_hygiene_blocks_oversized_or_unlinked_pr():\n    res = validate_pr_hygiene(\"Updated stuff\", changed_lines=650, approvals=1)\n    assert res[\"mergeable\"] is False and len(res[\"reasons\"]) == 3\n\n\ndef test_demo_readiness_requires_live_backup_and_cleanup():\n    ok = validate_demo_readiness(\"https://ops-agent.azurecontainerapps.io\", True, True, True)\n    assert ok[\"ready\"] is True\n    bad = validate_demo_readiness(\"http://localhost:8000\", False, True, False)\n    assert bad[\"ready\"] is False and len(bad[\"reasons\"]) == 3\n", "README.md": "# project-collab-starter (2027-01-08)\n\n기업 AI 프로젝트(5일 집중)를 위한 **4대 직무 RACI · 1페이지 PRD · ADR · OpenAPI 계약 · PR 템플릿 · 오프라인 협업 게이트 검증** 스타터 킷입니다.\n\n## 빠른 시작\n\n```bash\npython -m venv .venv\nsource .venv/bin/activate  # Windows: .venv\\Scripts\\activate\npip install pytest\npytest tests/test_collab_starter.py -v\n```\n\n## 구성 파일\n- `docs/PRD_mini.md`: 문제 정의, 정량 성공 지표(Groundedness/P95/ASR), 명시적 Non-Goal, AI 기본법 고지\n- `docs/ADR-001-architecture.md`: 아키텍처 의사결정 배경, 선택안, 트레이드오프, 롤백 계획\n- `docs/RACI_matrix.json`: PO/PM · AI Engineer · Backend/Infra · Frontend/UX 4대 직무 단일 최종 책임자(Accountable=1) 규칙\n- `contracts/openapi_contract.yaml`: BE·FE·AI 병렬 개발을 위한 `/api/v1/chat` 계약 및 `X-AI-Generated` 헤더\n- `.github/pull_request_template.md`: Linear 이슈 연결(`Fixes MSA-###`), 변경 범위, Eval/테스트 증빙 템플릿\n- `src/collab_gates.py` / `tests/test_collab_starter.py`: 협업 계약·RACI·PR·데모 준비도 8종 자동 검증\n"},
  desc: {"docs/PRD_mini.md": "문제 정의, 정량 성공 지표(Groundedness/P95/ASR), Non-Goals, AI 기본법 고지를 담은 1페이지 PRD", "docs/ADR-001-architecture.md": "Foundry Prompt Agent + ACA Canary 아키텍처 결정 배경·트레이드오프·롤백 기록", "docs/RACI_matrix.json": "4대 직무(PO/PM · AI · BE/Infra · FE/UX)별 단일 최종 책임자(Accountable=1) 매트릭스", "contracts/openapi_contract.yaml": "BE·FE·AI 병렬 개발을 가능하게 하는 /api/v1/chat 계약 및 X-AI-Generated 헤더 스펙", ".github/pull_request_template.md": "Linear 이슈 연결(Fixes MSA-###), 변경 요약, Eval·계약 증빙용 PR 표준 템플릿", "src/collab_gates.py": "RACI, PRD, OpenAPI 계약, PR 위생(400줄·2승인), Day 5 데모 준비도 자동 검증 모듈", "tests/test_collab_starter.py": "협업 계약·PR 규칙·데모 안전망 8종을 검증하는 오프라인 단위 테스트", "README.md": "5일 기업 프로젝트 킥오프 절차 및 오프라인 협업 게이트 8/8 실행 가이드"},
  glossary: {"RACI": {"cat": "역할 책임", "title": "RACI 매트릭스 (Responsible · Accountable · Consulted · Informed)", "summary": "산출물마다 실행자(R), 단일 최종 책임자(A), 협의 대상(C), 공유 대상(I)을 명확히 배정하는 협업 도구입니다.", "why": "최종 책임자(A)가 비어 있거나 2명 이상이면 결정이 지연되고 누락이 생기므로 산출물당 정확히 1명의 A를 고정합니다.", "ex": "OpenAPI Contract -> A: Backend/Infra, R: BE + FE, C: AI Engineer"}, "PRD": {"cat": "기획 계약", "title": "Mini PRD (Product Requirements Document)", "summary": "문제 정의, 정량 성공 지표, 명시적 Non-Goals(제외 범위), 법규·보안 제약 조건을 1페이지로 압축한 제품 명세입니다.", "why": "5일 집중 프로젝트에서 범위 팽창(Scope Creep)을 막는 가장 강력한 장치는 '무엇을 안 할지(Non-Goals)'를 첫날 합의하는 것입니다.", "ex": "Groundedness >= 4.0, P95 <= 10s, Non-Goal: ERP 자동 전표 확정 제외"}, "ADR": {"cat": "기술 결정", "title": "ADR (Architecture Decision Record)", "summary": "중요 기술 선택의 맥락, 최종 결정, 포기한 대안과 트레이드오프, 롤백 기준을 1페이지 Markdown으로 Git에 남기는 기록입니다.", "why": "팀원 간 '왜 이 방식을 썼는지'에 대한 반복 논쟁을 없애고 면접·발표 시 설계 근거를 명확히 설명할 수 있습니다.", "ex": "docs/ADR-001-architecture.md (Status: Accepted)"}, "Contract-First": {"cat": "병렬 개발", "title": "Contract-First (API 계약 우선 개발)", "summary": "구현을 시작하기 전에 OpenAPI YAML과 Pydantic 스키마로 요청·응답·헤더를 먼저 고정하고 Mock으로 병렬 개발하는 전략입니다.", "why": "백엔드나 에이전트 완성을 기다리지 않고 FE·BE·AI가 Day 1부터 동시에 개발해 통합 지옥을 예방합니다.", "ex": "contracts/openapi_contract.yaml (/api/v1/chat + citations + X-AI-Generated)"}, "Vertical Slice": {"cat": "실행 전략", "title": "수직 슬라이스 (Vertical Slice MVP)", "summary": "UI·API·AI·배포를 계층별로 따로 완성하지 않고, 핵심 기능 1가지를 Day 2 안에 끝까지(End-to-End) 관통시키는 개발 방식입니다.", "why": "마지막 날 통합 실패 위험을 Day 2로 앞당겨 해결하고, Day 3~4를 품질(Eval)과 보안(Red Team) 고도화에 쓸 수 있습니다.", "ex": "Day 2: 웹 입력 -> FastAPI -> Foundry 응답 -> UI 출력 200 OK 관통"}, "PR 위생": {"cat": "코드 리뷰", "title": "PR 위생 (Small PR · 이슈 연결 · 이중 승인)", "summary": "PR 크기를 400줄 이하로 작게 유지하고 Linear 이슈(Fixes MSA-###)를 연결하며 Copilot + 팀원 2건 승인과 CI 통과 후 병합하는 규칙입니다.", "why": "1,000줄짜리 거대 PR은 리뷰가 형식화되어 버그와 스키마 깨짐이 그대로 main에 유입됩니다.", "ex": "Fixes MSA-103 + changed_lines <= 400 + 2 Approvals + CI Green"}, "KPT 회고": {"cat": "팀 회고", "title": "KPT 회고 (Keep · Problem · Try)", "summary": "유지할 강점(Keep), 해결할 문제(Problem), 다음 스프린트에 즉시 실행할 행동(Try) 3가지로 팀 프로세스를 개선하는 회고 방식입니다.", "why": "사람 비난이 아니라 프로세스·계약·게이트 개선으로 대화를 수렴시켜 팀 실행력을 높입니다.", "ex": "Keep: 10분 스탠드업 / Problem: 스키마 변경 미공유 / Try: OpenAPI CI 체크"}},
  groupResources: {"00":{"links":[{"label":"Google Engineering Practices · Code Review Guide","url":"https://google.github.io/eng-practices/review/","desc":"작은 PR 크기, 건설적 리뷰, 승인 책임의 실무 표준"},{"label":"Architectural Decision Records (ADR) 공식 안내","url":"https://adr.github.io/","desc":"Git 기반 경량 기술 의사결정 기록(ADR) 템플릿과 원칙"}],"files":["README.md"]},"01":{"links":[{"label":"Microsoft AI Engineer 프로젝트 역할 및 거버넌스 가이드","url":"https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/ready","desc":"엔터프라이즈 AI 팀 역할 분담과 운영 책임 경계"}],"files":["docs/RACI_matrix.json","src/collab_gates.py","tests/test_collab_starter.py"]},"02":{"links":[{"label":"ADR Markdown Templates (MADR)","url":"https://adr.github.io/madr/","desc":"Context · Decision · Trade-offs 중심의 경량 ADR 표준"}],"files":["docs/PRD_mini.md","docs/ADR-001-architecture.md","tests/test_collab_starter.py"]},"03":{"links":[{"label":"OpenAPI 3.1 Specification","url":"https://spec.openapis.org/oas/latest.html","desc":"BE·FE·AI 병렬 개발을 위한 Contract-First API 스펙 표준"}],"files":["contracts/openapi_contract.yaml","src/collab_gates.py","tests/test_collab_starter.py"]},"04":{"links":[{"label":"Linear Method · Principles for Building","url":"https://linear.app/method","desc":"명확한 스코프, 짧은 사이클, 이슈 중심 애자일 실행 원칙"}],"files":["docs/PRD_mini.md","docs/RACI_matrix.json","README.md"]},"05":{"links":[{"label":"GitHub Pull Request & Rulesets 공식 문서","url":"https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets","desc":"main 보호, 필수 CI 게이트, 이중 승인 설정 가이드"}],"files":["README.md"]},"06":{"links":[{"label":"Azure Cloud Adoption Framework · AI Operations","url":"https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/manage","desc":"데모 준비, 장애 폴백 및 프로덕션 운영 전환 가이드"}],"files":[".github/pull_request_template.md","src/collab_gates.py","tests/test_collab_starter.py"]},"07":{"links":[{"label":"project-collab-starter 오프라인 게이트 검증","url":"https://adr.github.io/","desc":"5일 기업 프로젝트 킥오프 전 팀 규칙·계약 8/8 최종 점검"}],"files":["README.md"]}}
};

/* 2027-01-05 Session Data (Microsoft Foundry Agent Service) */
window.SESSION_DATA = {
  id: "0105",
  storeKey: "ms_ai_en_0105_v1_checks",
  starterKit: { label: "foundry-agent-starter.zip 다운로드", url: "./files/foundry-agent-starter.zip" },
  icons: window.resolveSharedIcons("../../assets/shared/"),
  imgs: {
  "arch_concurrent": "./images/arch_concurrent.png",
  "arch_magentic": "./images/arch_magentic.png",
  "arch_seq_hitl": "./images/arch_seq_hitl.png",
  "arch_toolbox": "./images/arch_toolbox.png",
  "arch_toolbox_before": "./images/arch_toolbox_before.png",
  "bg_ms_azure": "./images/bg_ms_azure.webp",
  "bg_ms_hero": "./images/bg_ms_hero.webp",
  "bg_ms_indigo": "./images/bg_ms_indigo.webp",
  "diag_fc_loop": "./images/diag_fc_loop.svg",
  "diag_mcp_approval": "./images/diag_mcp_approval.svg",
  "nb_0105_code_interpreter": "./images/nb_0105_code_interpreter.webp",
  "nb_0105_foundry_filesearch": "./images/nb_0105_foundry_filesearch.webp",
  "nb_0105_hitl_approval": "./images/nb_0105_hitl_approval.webp",
  "nb_0105_vscode_fc": "./images/nb_0105_vscode_fc.webp",
  "nb_0105_vscode_openapi_mcp": "./images/nb_0105_vscode_openapi_mcp.webp",
  "nb_0105_vscode_sequential": "./images/nb_0105_vscode_sequential.webp"
},
  deck: [
  {
    "group_id": "00",
    "label": "시작하기",
    "time": "09:30",
    "product": "Foundry Agent Service",
    "icon": "foundry",
    "warning": "Classic agents(threads/runs)는 2027-03-31 종료 예정입니다. 오늘 모든 실습은 현재 세대(Prompt Agent, Responses API, create_version, Toolbox, Agent Framework 1.0 GA) 기준으로 진행합니다.",
    "slides": [
      {
        "id": "00-1",
        "short": "표지",
        "layout": "hero",
        "headline": "도구 연결에서\n승인 경계 기반 업무 에이전트로",
        "lead": "전일 RAG와 챗봇 골격을 Microsoft Foundry Agent Service로 확장해 Function Calling, File Search, Code Interpreter, OpenAPI, MCP, Agent Framework 멀티 에이전트까지 하루에 구축합니다.",
        "cards": [
          {
            "brand": "에이전트 지형",
            "icon": "foundry",
            "cap": "Classic(2027-03-31 종료)과 현재 세대 Prompt/Hosted Agent, Toolbox 도구 지도를 구분합니다.",
            "cta": "지형 보기",
            "group": "01",
            "palette": "indigo"
          },
          {
            "brand": "Function Calling",
            "icon": "vscode",
            "cap": "모델 요청과 앱 실행 책임을 분리하고 병렬 호출·10분 만료·안전 오류 복구를 구현합니다.",
            "cta": "루프 보기",
            "group": "02",
            "palette": "cobalt"
          },
          {
            "brand": "File · Code",
            "icon": "foundry_models",
            "cap": "관리형 File Search 인용과 Code Interpreter CSV 차트 생성, 과금 정리(cleanup)를 익힙니다.",
            "cta": "도구 보기",
            "group": "03",
            "palette": "teal"
          },
          {
            "brand": "OpenAPI 연결",
            "icon": "azure_openai",
            "cap": "operationId 규칙과 2027-01-08 inline MI 종료에 대비한 project_connection을 구성합니다.",
            "cta": "연결 보기",
            "group": "04",
            "palette": "azure"
          },
          {
            "brand": "MCP · HITL 승인",
            "icon": "shield",
            "cap": "allowed_tools 허용 목록과 쓰기 도구 사람 승인(require_approval) 경계를 적용합니다.",
            "cta": "승인 보기",
            "group": "05",
            "palette": "rose"
          },
          {
            "brand": "Agent Framework",
            "icon": "check",
            "cap": "Orchestration 5패턴 선택 기준과 Sequential 작성-검토 누적 에이전트를 완성합니다.",
            "cta": "워크플로우 보기",
            "group": "06",
            "palette": "emerald"
          }
        ],
        "promos": [
          {
            "title": "MCP 월 7억 다운로드 · 에이전트 15배.",
            "desc": "도구 생태계가 폭발할수록 실무 성패는 도구 연결 표준과 승인 경계(HITL) 설계에서 갈립니다.",
            "cta": "현업 앵커 보기",
            "slide": "00-2",
            "tone": "violet"
          },
          {
            "title": "오늘의 전체 흐름 요약.",
            "desc": "Function Calling에서 File/Code, OpenAPI, MCP 승인, Sequential 누적 실습까지 한눈에 봅니다.",
            "cta": "요약 보기",
            "slide": "00-3",
            "tone": "amber"
          }
        ]
      },
      {
        "id": "00-2",
        "short": "MCP 7억 · 승인 경계",
        "layout": "ax-governance",
        "chart_type": "agent-ecosystem",
        "kicker_left": "AX-REPORT 2026 · AGENT EXPLOSION",
        "sub_left": "표준 도구 연결(MCP)과 기업 에이전트 급증",
        "kicker_right": "01/05 AGENT GOVERNANCE",
        "sub_right": "도구 연결 시대의 4단계 실행·승인 통제",
        "title": "MCP 월 7억 다운로드 · M365 에이전트 15배: 승부처는 승인 경계",
        "subtitle": "MCP 도구와 기업 에이전트가 폭발하는 시대. 핵심은 허용 목록과 승인 경계(HITL)입니다.",
        "bars": [
          {
            "label": "MCP 월간 패키지 다운로드 규모 (표준화 가속)",
            "org": "AX-Report 2026",
            "org_key": "axyz",
            "val": "7억/월",
            "pct": 100,
            "tone": "navy"
          },
          {
            "label": "M365 기업 에이전트 생성·활용 증가 배수",
            "org": "AX-Report 2026",
            "org_key": "axyz",
            "val": "15x",
            "pct": 78,
            "tone": "blue"
          },
          {
            "label": "승인 경계 없는 쓰기 도구 노출 시 사고 리스크",
            "org": "보안 거버넌스",
            "org_key": "ms",
            "val": "차단 필수",
            "pct": 92,
            "tone": "warn"
          }
        ],
        "signals": [
          {
            "icon": "foundry",
            "num": "7억/월",
            "desc": "MCP 도구 생태계 급성장 -> allowed_tools 최소 허용 목록 습관화 필수"
          },
          {
            "icon": "shield",
            "num": "15x",
            "desc": "M365 에이전트 15배 확산 -> 부작용 도구 직전 HITL 승인 경계 강제"
          }
        ],
        "gov_lead": "에이전트에게 도구를 많이 붙이는 것보다 위험한 행동을 막는 경계가 먼저입니다. 오늘 4단계 에이전트 거버넌스(실행 하네스) 장치를 코드로 완성합니다.",
        "steps": [
          {
            "icon": "vscode",
            "title": "앱 실행 · 오류 복구",
            "desc": "모델 제안, 내 앱 실행 · 10분 만료 방어",
            "period": "Function Calling"
          },
          {
            "icon": "foundry_models",
            "title": "근거 인용 · 리소스 정리",
            "desc": "File Search 인용 + 과금 Store 삭제",
            "period": "File · Code"
          },
          {
            "icon": "shield",
            "title": "허용 목록 · HITL 승인",
            "desc": "allowed_tools 최소화 + 쓰기 사람 승인",
            "period": "OpenAPI · MCP"
          },
          {
            "icon": "check",
            "title": "최소 오케스트레이션",
            "desc": "Sequential 분리 + max_rounds 상한",
            "period": "Agent Framework"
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
            "label": "Agent · MCP",
            "active": true
          },
          {
            "date": "01/06",
            "label": "Azure 운영"
          },
          {
            "date": "01/08",
            "label": "프로젝트 협업"
          }
        ],
        "outcomes": [
          "Function Calling 병렬 루프 · 오류 복구",
          "File Search · Code Interpreter · OpenAPI 연결",
          "MCP HITL 승인 경계 + Sequential 멀티 에이전트"
        ],
        "kicker_txt": "강의 요약",
        "title": "오늘의 강의 요약",
        "subtitle": "12/31 챗봇·1/4 RAG를 확장해 조회·분석·승인까지 수행하는 에이전트를 구축합니다.",
        "goal_sub": "챗봇에서 업무 처리 에이전트로 확장",
        "vs_bad": "Classic 코드 복사 · 무제한 도구 노출",
        "vs_good": "현재 세대 Agent · 허용 목록 · HITL 승인",
        "principle_sub": "실무 에이전트 3대 안전 게이트",
        "flow_sub": "09:30 ~ 18:30 (점심 13:00 ~ 14:00) 누적 구축 파이프라인",
        "gates": [
          {
            "bad": "구 threads/runs 튜토리얼 복사",
            "good": "Prompt Agent + Responses API + create_version"
          },
          {
            "bad": "allowed_tools 공란 · 쓰기 자동 실행",
            "good": "최소 허용 목록 + 부작용 도구 HITL 승인"
          },
          {
            "bad": "무조건 멀티 에이전트 · 정리 누락",
            "good": "단일 에이전트 우선 · Sequential + cleanup"
          }
        ],
        "pipeline": [
          {
            "icon": "foundry",
            "name": "지형 · Toolbox",
            "artifact": "현재 세대 지도"
          },
          {
            "icon": "vscode",
            "name": "Function Loop",
            "artifact": "tools_local.py"
          },
          {
            "icon": "foundry_models",
            "name": "File · Code",
            "artifact": "agent_grounding.py"
          },
          {
            "icon": "shield",
            "name": "OpenAPI · MCP",
            "artifact": "허용 목록 · HITL"
          },
          {
            "icon": "check",
            "name": "Sequential",
            "artifact": "workflow · pytest 7/7"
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
    "label": "에이전트 지형 · 도구 지도",
    "time": "09:30~10:30",
    "product": "Foundry Agent Service",
    "icon": "foundry",
    "warning": "인터넷 튜토리얼 대부분은 2027-03-31 종료되는 Classic(threads/runs) 코드입니다. 과정 종료(2/26) 직후 마이그레이션 대상이 되므로 반드시 현재 세대(create_version + conversations + responses)를 사용하세요.",
    "slides": [
      {
        "id": "01-1",
        "short": "시작",
        "layout": "section",
        "theme": "blue",
        "goal": "Classic과 현재 세대 Foundry Agent Service의 차이를 명확히 구분하고, Prompt·Hosted·Responses 3가지 실행 모델과 Toolbox 도구 지도를 정리합니다."
      },
      {
        "id": "01-2",
        "short": "세대 구분 · 3가지 유형",
        "layout": "comparison",
        "title": "반드시 구분해야 할 문서 세대와 3가지 에이전트 유형",
        "subtitle": "현재 세대는 에이전트를 이름+버전(create_version)으로 관리하며 대화는 conversations, 실행은 responses 인터페이스로 통합되었습니다.",
        "cards": [
          {
            "icon": "foundry",
            "tag": "오전 실습 기본형",
            "name": "Prompt Agent",
            "desc": "instructions + model + tools를 선언하면 Foundry가 코드 없이 실행합니다."
          },
          {
            "icon": "vscode",
            "tag": "오후 배포 대상",
            "name": "Hosted Agent",
            "desc": "Agent Framework 등 내 코드를 컨테이너나 zip으로 배포해 Foundry 관리 런타임(Entra ID, 스케일링)에서 실행합니다."
          },
          {
            "icon": "azure_openai",
            "tag": "비교 기준",
            "name": "Responses API 직접 호출",
            "desc": "앱 코드 안에 임시(ephemeral)로 에이전트 정의를 담아 직접 호출합니다."
          }
        ],
        "scope_note": "Classic 종료 공지: 구 threads/runs 모델은 2027-03-31 은퇴 예정입니다."
      },
      {
        "id": "01-3",
        "short": "Toolbox · 도구 지도",
        "layout": "visual-16x9",
        "title": "Foundry Toolbox 아키텍처와 6대 도구 실행 주체 지도",
        "img": "arch_toolbox",
        "note": "지식(File Search·Foundry IQ·Web Search), 실행(Code Interpreter), 외부 REST(OpenAPI), 외부 서버(MCP)는 Toolbox로 묶어 단일 MCP 엔드포인트·중앙 인증·tool search로 관리할 수 있습니다.",
        "widget": "toolbox-6tools"
      },
      {
        "id": "01-4",
        "short": "실행 설계 4원칙",
        "layout": "dark-spotlight",
        "headline": "도구가 붙는 순간, 에이전트 거버넌스(실행 하네스)가 품질을 결정한다",
        "points": [
          {
            "t": "모델 제안 vs 앱 실행 분리",
            "d": "모델은 무엇을 호출할지 제안만 하고, 실제 권한 검사·실행·오류 복구는 내 앱과 플랫폼 정책 레이어가 통제합니다."
          },
          {
            "t": "최소 권한 3단 RBAC",
            "d": "수강생 기본(Foundry User), 파일 스토리지(Storage Blob Data Contributor), 외부 연결 생성(Foundry Project Manager)을 분리합니다."
          },
          {
            "t": "도구 설명이 곧 프롬프트",
            "d": "도구 수가 늘어나면 선택 정확도가 떨어집니다."
          },
          {
            "t": "비용·수명 주기 관리",
            "d": "Vector Store 일일 과금($0.11/GB/일), Code Interpreter 세션 과금($0.033/세션), 멀티 에이전트 라운드 상한을 코드에 고정합니다."
          }
        ]
      }
    ]
  },
  {
    "group_id": "02",
    "label": "Function Calling · 루프",
    "time": "10:30~11:30",
    "product": "Function Calling",
    "icon": "vscode",
    "warning": "Function Calling은 포털 UI에서 정의를 추가·수정할 수 없고 SDK/REST로만 구성합니다. 또한 Run은 생성 후 10분이면 만료되므로 승인 대기 UI 설계 시 만료 시간을 반드시 계산해야 합니다.",
    "slides": [
      {
        "id": "02-1",
        "short": "시작",
        "layout": "section",
        "theme": "violet",
        "goal": "Function Calling 4단계 실행 루프를 이해하고, strict 스키마·병렬 호출 처리·안전 오류 복구 패턴을 로컬 업무 함수로 구현합니다."
      },
      {
        "id": "02-2",
        "short": "4단계 실행 루프",
        "layout": "visual-16x9",
        "title": "Function Calling 4단계 실행 루프와 실무 4대 주의점",
        "img": "diag_fc_loop",
        "note": "모델이 한 번에 여러 function_call을 반환할 수 있으므로 루프는 반드시 목록 순회(for item in response.output)로 작성합니다."
      },
      {
        "id": "02-3",
        "short": "실습 1 · 업무 조회 함수",
        "layout": "practice-split",
        "title": "실습 1 · 사내 업무 조회 함수 2개 & 병렬 실행 루프 검증",
        "lab_img": "nb_0105_vscode_fc",
        "lab_cap": "tools_local.py에서 strict: true 스키마, 병렬 function_call 순회, 존재하지 않는 사번·미등록 도구 안전 오류 복구를 확인합니다.",
        "steps": [
          {
            "t": "함수 스키마 선언",
            "d": "strict: true + 사용 조건 description",
            "img": "nb_0105_vscode_fc",
            "cap": "1단계: tools_local.py에 업무 조회 함수 2종 선언"
          },
          {
            "t": "병렬 실행 루프 확인",
            "d": "for call in tool_calls 앱 직접 실행",
            "img": "diag_fc_loop",
            "cap": "2단계: 모델의 function_call 목록을 내 앱에서 순회 실행"
          },
          {
            "t": "정상 조회 · 오류 복구",
            "d": "E1001 조회 vs E9999 안전 오류 JSON",
            "img": "nb_0105_vscode_fc",
            "cap": "3단계: 병렬 호출 3건 실행 및 스택 미노출 복구 확인"
          },
          {
            "t": "pytest 함수 검증",
            "d": "pytest -k function 단위 테스트 통과",
            "img": "nb_0105_vscode_sequential",
            "cap": "4단계: 스키마 strictness와 병렬 복구 테스트 통과"
          }
        ],
        "files": [
          "tools_local.py",
          "tests/test_agent_starter.py"
        ]
      }
    ]
  },
  {
    "group_id": "03",
    "label": "File Search · Code Interpreter",
    "time": "11:30~13:00",
    "product": "Built-in Tools",
    "icon": "foundry_models",
    "warning": "File Search vector store는 1GB 초과 시 $0.11/GB/일 매일 과금되며, Code Interpreter는 세션당 $0.033 과금 및 아웃바운드 네트워크가 차단됩니다. 실습 종료 시 정리(cleanup)를 반드시 실행하세요.",
    "slides": [
      {
        "id": "03-1",
        "short": "시작",
        "layout": "section",
        "theme": "teal",
        "goal": "관리형 File Search와 전일 Azure AI Search RAG의 역할 경계를 구분하고, Code Interpreter 샌드박스에서 CSV 집계·차트 다운로드와 리소스 정리를 수행합니다."
      },
      {
        "id": "03-2",
        "short": "File Search · RAG 비교",
        "layout": "comparison",
        "title": "File Search 관리형 Grounding: 전일 AI Search RAG와의 역할 분담",
        "subtitle": "빠른 문서 grounding은 File Search, 청킹 전략·하이브리드 가중치·시맨틱 랭커 튜닝이 필요하면 Azure AI Search(Foundry IQ)를 선택합니다.",
        "cards": [
          {
            "icon": "foundry_models",
            "tag": "인덱싱 · 인용",
            "name": "upload_and_poll 필수",
            "desc": "파일 업로드 후 인덱싱 완료를 기다리지 않고 질문하면 빈 결과가 나옵니다."
          },
          {
            "icon": "shield",
            "tag": "구조 제한 · 권한",
            "name": "Store 1개 제한 · RBAC",
            "desc": "store당 최대 10,000파일이지만 에이전트·대화당 vector store는 최대 1개입니다."
          },
          {
            "icon": "azure_monitor",
            "tag": "데이터 주권 · 비용",
            "name": "일일 과금 · Cleanup",
            "desc": "Standard setup은 자기 스토리지에 파일을 유지합니다."
          }
        ],
        "scope_note": "전일(1/4) RAG 연결: 여러 지식베이스를 혼합하거나 정밀 검색 튜닝이 필요한 기업 프로젝트에서는 File Search 대신 Azure AI Search / Foundry IQ로 확장합니다."
      },
      {
        "id": "03-3",
        "short": "Code Interpreter 제약",
        "layout": "comparison",
        "title": "Code Interpreter 샌드박스 격리, 과금 및 보안 함정 4가지",
        "subtitle": "모델이 Python을 직접 실행해 CSV 집계와 차트 PNG를 생성하지만, 네트워크 차단과 컨테이너 격리 경계를 정확히 알아야 합니다.",
        "cards": [
          {
            "icon": "azure_monitor",
            "tag": "비용 · 수명",
            "name": "$0.033/세션 · 1시간 한도",
            "desc": "대화가 다르면 새 세션이 생성되어 과금됩니다."
          },
          {
            "icon": "shield",
            "tag": "네트워크 격리",
            "name": "아웃바운드 요청 불가",
            "desc": "Hyper-V 경계 격리 샌드박스로 외부 API 호출이나 pip install이 불가하며 고정 데이터 과학 패키지만 사용합니다."
          },
          {
            "icon": "vscode",
            "tag": "보안 함정",
            "name": "Container ID 재사용 금지",
            "desc": "프로젝트 내 컨테이너는 사용자 단위로 격리되지 않습니다."
          },
          {
            "icon": "check",
            "tag": "파일 입출력",
            "name": "container_file_citation",
            "desc": "생성된 차트 PNG는 응답 annotation의 container_id와 file_id로 다운로드합니다."
          }
        ],
        "scope_note": "실습 팁: 생성 파일이 비거나 깨지면 코드 실행 오류인 경우가 많습니다. 단순 집계부터 확인한 뒤 차트 생성을 단계적으로 요청하세요."
      },
      {
        "id": "03-4",
        "short": "실습 2 · 인용 & 차트 정리",
        "layout": "practice-split",
        "title": "실습 2 · File Search 인용 · Code Interpreter 차트 추출 & 정리",
        "lab_img": "nb_0105_foundry_filesearch",
        "lab_cap": "agent_grounding.py로 Prompt Agent 스펙 구성, container_file_citation 추출, ResourceTracker 정리 목록을 검증합니다.",
        "steps": [
          {
            "t": "Vector Store 업로드",
            "d": "upload_and_poll 대기 · Store 1개 제한",
            "img": "nb_0105_foundry_filesearch",
            "cap": "1단계: agent_grounding.py 파일 인덱싱 완료 대기"
          },
          {
            "t": "사내 규정 인용 확인",
            "d": "답변 내 문서 출처 인용(Citation) 검증",
            "img": "nb_0105_foundry_filesearch",
            "cap": "2단계: File Search 근거 인용 확인 및 강제 옵션 점검"
          },
          {
            "t": "CSV 차트 PNG 추출",
            "d": "Code Interpreter 실행 · citation 다운로드",
            "img": "nb_0105_code_interpreter",
            "cap": "3단계: 샌드박스 CSV 집계와 차트 PNG 파일 추출"
          },
          {
            "t": "과금 방지 리소스 정리",
            "d": "ResourceTracker로 Store·파일 삭제",
            "img": "nb_0105_code_interpreter",
            "cap": "4단계: 일일 과금 방지를 위한 테스트 리소스 삭제"
          }
        ],
        "files": [
          "agent_grounding.py",
          "tests/test_agent_starter.py"
        ]
      }
    ]
  },
  {
    "group_id": "04",
    "label": "OpenAPI Tool · 연결",
    "time": "14:00~15:00",
    "product": "OpenAPI Tool",
    "icon": "azure_openai",
    "warning": "2027-01-08(강의일 사흘 뒤)부터 inline managed_identity 인증이 종료됩니다. anonymous, API key, Managed Identity 모두 처음부터 project_connection 방식으로 통일하세요.",
    "slides": [
      {
        "id": "04-1",
        "short": "시작",
        "layout": "section",
        "theme": "blue",
        "goal": "OpenAPI 3.0/3.1 스펙의 필수 규칙과 3가지 인증 방식을 이해하고, inline MI 종료에 대비한 project_connection 기반 외부 REST API 연동을 설계합니다."
      },
      {
        "id": "04-2",
        "short": "스펙 요건 · 인증 전환",
        "layout": "comparison",
        "title": "OpenAPI Tool 실무 4대 요건과 2027-01-08 인증 전환 공지",
        "subtitle": "기존 사내 REST 스펙을 그대로 올리면 대부분 operationId나 인증 설정에서 실패합니다.",
        "cards": [
          {
            "icon": "vscode",
            "tag": "스펙 필수 규칙",
            "name": "operationId · JSON 본문",
            "desc": "모든 operation에 문자/숫자/-/_만 허용되는 operationId가 필수입니다."
          },
          {
            "icon": "shield",
            "tag": "첫 번째 함정",
            "name": "Anonymous도 연결 필수",
            "desc": "anonymous, API key, project managed identity 모두 project connection 생성이 필수입니다."
          },
          {
            "icon": "azure_monitor",
            "tag": "2027-01-08 종료",
            "name": "Inline MI -> Project Connection",
            "desc": "auth.type: 'managed_identity' 인라인 방식이 종료됩니다."
          },
          {
            "icon": "foundry",
            "tag": "아키텍처 한계",
            "name": "OAuth 사용자 위임 불가",
            "desc": "OpenAPI Tool은 OAuth identity passthrough를 지원하지 않습니다."
          }
        ],
        "scope_note": "자격 증명 원칙: API 키를 스펙 JSON이나 소스 코드에 넣지 말고 project connection에 저장합니다."
      },
      {
        "id": "04-3",
        "short": "연결 파편화 vs Toolbox",
        "layout": "visual-16x9",
        "title": "개별 도구 연결 파편화(Before)에서 중앙 Toolbox 관리로의 전환",
        "img": "arch_toolbox_before",
        "note": "에이전트마다 OpenAPI 스펙과 인증 키를 개별 복제하면 키 로테이션·권한 감사·도구 버전 관리가 급격히 무너집니다. Project Connection에 인증을 격리하고 공유 도구는 Toolbox로 큐레이션해 단일 MCP 엔드포인트로 재사용합니다.",
        "widget": "toolbox-before-after"
      }
    ]
  },
  {
    "group_id": "05",
    "label": "MCP · HITL 승인 경계",
    "time": "15:00~16:00",
    "product": "MCP & Approval",
    "icon": "shield",
    "warning": "allowed_tools를 비우면 원격 MCP 서버의 모든 도구가 노출되어 컨텍스트를 소모하고 프롬프트 인젝션 표면이 넓어집니다. 쓰기·발송·결제 도구에는 절대 require_approval='never'를 쓰지 마세요.",
    "slides": [
      {
        "id": "05-1",
        "short": "시작",
        "layout": "section",
        "theme": "rose",
        "goal": "원격 MCP 서버 연결 구조와 OAuth 동의 흐름을 이해하고, allowed_tools 최소 허용 목록과 HITL(Human-in-the-Loop) 승인 경계를 코드로 강제합니다."
      },
      {
        "id": "05-2",
        "short": "MCP 연결 · 승인 흐름",
        "layout": "visual-16x9",
        "title": "원격 MCP 연결, 허용 목록 및 HITL 승인 경계 아키텍처",
        "img": "diag_mcp_approval",
        "note": "MCP 동기 호출 타임아웃은 100초이며, OAuth 첫 호출 시 반환되는 CONSENT_REQUIRED(-32006)와 consent URL은 장애가 아닌 정상 동의 절차입니다."
      },
      {
        "id": "05-3",
        "short": "실습 3 · OpenAPI & MCP 승인",
        "layout": "practice-split",
        "title": "실습 3 · OpenAPI 연결 규칙 & MCP 허용 목록 · HITL 게이트 검증",
        "lab_img": "nb_0105_hitl_approval",
        "lab_cap": "openapi_spec.json과 approval_gate.py로 project_connection 강제, 빈 allowed_tools 차단, 읽기/쓰기 승인 분기, 10분 만료를 검증합니다.",
        "steps": [
          {
            "t": "OpenAPI 연결 스펙",
            "d": "operationId 규칙 · project_connection 통일",
            "img": "nb_0105_vscode_openapi_mcp",
            "cap": "1단계: openapi_spec.json 규칙과 project_connection 확인"
          },
          {
            "t": "MCP 허용 목록 강제",
            "d": "빈 allowed_tools 차단 · 기본 승인 always",
            "img": "nb_0105_vscode_openapi_mcp",
            "cap": "2단계: approval_gate.py 최소 허용 목록 검증 확인"
          },
          {
            "t": "읽기 vs 쓰기 HITL 분기",
            "d": "읽기 자동 통과 · 쓰기 mcp_approval_request",
            "img": "nb_0105_hitl_approval",
            "cap": "3단계: 부작용 도구 실행 직전 사람 승인 게이트 체험"
          },
          {
            "t": "10분 만료 · pytest 통과",
            "d": "600초 초과 차단 및 단위 테스트 통과",
            "img": "diag_mcp_approval",
            "cap": "4단계: Run 10분 만료 차단과 OpenAPI/MCP 테스트 통과"
          }
        ],
        "files": [
          "openapi_spec.json",
          "approval_gate.py",
          "tests/test_agent_starter.py"
        ]
      }
    ]
  },
  {
    "group_id": "06",
    "label": "Agent Framework · 누적 실습",
    "time": "16:00~17:50",
    "product": "Agent Framework 1.0 GA",
    "icon": "check",
    "warning": "멀티 에이전트가 항상 정답은 아닙니다. 단일 에이전트+좋은 도구로 해결되는 일을 쪼개면 비용·지연·실패 지점만 늘어납니다. 또한 패키지 버전을 고정하지 않으면 builder API 변경으로 예제가 깨질 수 있습니다.",
    "slides": [
      {
        "id": "06-1",
        "short": "시작",
        "layout": "section",
        "theme": "emerald",
        "goal": "Microsoft Agent Framework 1.0 GA의 위치와 Orchestration 5패턴 선택 기준을 익히고, 작성->검토->HITL 승인 누적 업무 처리 에이전트를 완성합니다."
      },
      {
        "id": "06-2",
        "short": "Orchestration 5패턴",
        "layout": "comparison",
        "title": "Agent Framework 1.0 GA: Orchestration 5패턴 선택 기준",
        "subtitle": "Semantic Kernel과 AutoGen(archived)의 공식 후계입니다.",
        "cards": [
          {
            "icon": "check",
            "tag": "실습 핵심 1",
            "name": "Sequential (순차 파이프라인)",
            "desc": "분류->요약->검토->작성처럼 정해진 단계로 앞 출력을 뒤 입력에 전달합니다."
          },
          {
            "icon": "foundry",
            "tag": "실습 핵심 2",
            "name": "Handoff (전문가 이양)",
            "desc": "상담 분류 후 전문 에이전트로 제어권을 넘깁니다. 명확한 이양 조건과 무한 핑퐁 방지 상한이 필수입니다."
          },
          {
            "icon": "azure_openai",
            "tag": "독립 병렬",
            "name": "Concurrent (병렬 집계)",
            "desc": "동일 입력을 여러 관점으로 동시 분석 후 집계합니다. 토큰 비용이 곱셈으로 늘고 결과 충돌 조정 로직이 필요합니다."
          },
          {
            "icon": "foundry_models",
            "tag": "개방형 · 고비용",
            "name": "Group Chat · Magentic",
            "desc": "공유 대화 합의(Group Chat)나 매니저 계획·재계획(Magentic)은 가장 비싸고 예측이 어렵습니다."
          }
        ],
        "scope_note": "API 주의: 2026년 중 builder API가 생성자 파라미터(SequentialBuilder(participants=[...]))로 정리되었습니다."
      },
      {
        "id": "06-3",
        "short": "Sequential · HITL 구조",
        "layout": "visual-16x9",
        "title": "Sequential 오케스트레이션 + HITL 승인 공식 아키텍처",
        "img": "arch_seq_hitl",
        "note": "오전에 구성한 Foundry Toolbox 엔드포인트를 오후 Agent Framework 에이전트에 MCPStreamableHTTPTool로 연결하고, 쓰기 도구는 ApprovalRequiredAIFunction으로 감싸 실행 직전에 사람 승인 요청(ToolApprovalRequestContent)을 받도록 설계합니다.",
        "widget": "seq-hitl-flow"
      },
      {
        "id": "06-4",
        "short": "실습 4 · 누적 업무 에이전트",
        "layout": "practice-split",
        "title": "실습 4 · 누적 실습: 사내 업무 처리 에이전트 통합 & 전체 검증",
        "lab_img": "nb_0105_vscode_sequential",
        "lab_cap": "DraftWriter -> PolicyReviewer -> HITL 승인 경계를 통과하는 통합 파이프라인을 실행하고 7종 단위 테스트를 모두 통과시킵니다.",
        "steps": [
          {
            "t": "Sequential 2-에이전트",
            "d": "DraftWriter -> PolicyReviewer 파이프라인",
            "img": "arch_seq_hitl",
            "cap": "1단계: workflow_sequential.py 순차 파이프라인 확인",
            "widget": "seq-hitl-flow"
          },
          {
            "t": "근거 누락 시 즉시 차단",
            "d": "인용 없으면 BLOCKED_BY_REVIEWER 반환",
            "img": "nb_0105_foundry_filesearch",
            "cap": "2단계: 사내 규정 근거 누락 시 검토 단계 차단 확인"
          },
          {
            "t": "HITL 승인 후 실행",
            "d": "대기 -> 승인 시 EXECUTED_WITH_APPROVAL",
            "img": "nb_0105_hitl_approval",
            "cap": "3단계: 사람 승인 통과 후 최종 실행 완료 확인"
          },
          {
            "t": "pytest 7/7 전체 통과",
            "d": "스타터 킷 전체 패턴 통합 검증 완료",
            "img": "nb_0105_vscode_sequential",
            "cap": "4단계: 01/05 스타터 킷 단위 테스트 7/7 전체 통과"
          }
        ],
        "files": [
          "workflow_sequential.py",
          "approval_gate.py",
          "tools_local.py",
          "agent_grounding.py",
          "tests/test_agent_starter.py"
        ]
      }
    ]
  },
  {
    "group_id": "07",
    "label": "운영 점검 · 회고",
    "time": "17:50~18:30",
    "product": "Ops & Cleanup",
    "icon": "azure_monitor",
    "warning": "수업 종료 전 반드시 에이전트 테스트 버전, File Search vector store, 업로드 파일, conversation을 정리하세요. 정리하지 않으면 스토리지 과금이 매일 누적됩니다.",
    "slides": [
      {
        "id": "07-1",
        "short": "시작",
        "layout": "section",
        "theme": "blue",
        "goal": "현장에서 가장 자주 발생하는 4대 함정과 권한·비용·쿼터 체크리스트를 최종 점검하고, 내일(01/06) 배포·운영·Red Team·AI 기본법 회차로 연결합니다."
      },
      {
        "id": "07-2",
        "short": "현장 함정 · 정리 점검",
        "layout": "comparison",
        "title": "현장 단골 함정 4대 패턴 & 실습 종료 체크리스트",
        "subtitle": "오늘 실습에서 가장 빈번히 막히는 원인과 비용·보안 누수 지점을 4가지로 압축해 점검합니다.",
        "cards": [
          {
            "icon": "foundry",
            "tag": "세대 · 버전 함정",
            "name": "Classic 복사 · API 불일치",
            "desc": "구 threads/runs 코드나 버전 미고정 Agent Framework 예제를 복사하면 실패합니다."
          },
          {
            "icon": "shield",
            "tag": "연결 · 보안 함정",
            "name": "연결 생략 · 전체 도구 노출",
            "desc": "anonymous OpenAPI 연결 생략, operationId 누락, MCP allowed_tools 공란, 쓰기 도구 require_approval='never' 적용을 금지합니다."
          },
          {
            "icon": "foundry_models",
            "tag": "샌드박스 · 스키마 함정",
            "name": "외부 호출 · strict 충돌",
            "desc": "Code Interpreter 안에서 pip install이나 외부 API 호출을 시도하면 실패합니다."
          },
          {
            "icon": "azure_monitor",
            "tag": "비용 · 쿼터 정리",
            "name": "Vector Store 삭제 · 429 방어",
            "desc": "실습 종료 시 vector store와 파일을 삭제하고, 30명 동시 호출 시 429 방지를 위해 조별 순차 실행과 max_rounds 상한을 지킵니다."
          }
        ],
        "scope_note": "핵심 쿼터 기준: File Search store당 10,000파일(에이전트당 1개), Function Calling run 10분 만료, MCP 동기 호출 100초, Code Interpreter 활성 1시간/idle 30분."
      },
      {
        "id": "07-3",
        "short": "마무리 · 다음 회차",
        "layout": "closing",
        "next_label": "Next · 01/06 Azure 배포 · Red Team · AI 기본법",
        "headline_top": "도구와 승인 경계를 갖춘 에이전트,",
        "headline_accent": "이제 프로덕션 운영으로.",
        "desc": "오늘 완성한 업무 처리 에이전트와 HITL 승인 경계를 기반으로, 다음 회차(01/06)에서는 Azure 배포·운영, OpenTelemetry 관측성, Red Teaming 평가 및 AI 기본법 준수 체계를 구축합니다."
      }
    ]
  }
],
  files: {".env.example": "# Microsoft Foundry Agent Service (New Foundry, 무키 인증)\n# API 키를 저장하지 말고 로컬 터미널에서 `az login` 실행 후 사용하세요.\nPROJECT_ENDPOINT=https://<account>.services.ai.azure.com/api/projects/<project>\nDEPLOYMENT_NAME=gpt-5-mini\nOPENAPI_CONNECTION_NAME=weather-anon-conn\nMCP_SERVER_LABEL=learn_docs_mcp\nMCP_SERVER_URL=https://learn.microsoft.com/api/mcp\nMCP_CONNECTION_NAME=mcp-readonly-conn\n", "requirements.txt": "# 2027-01-05 Microsoft Foundry Agent Service & Agent Framework 고정 버전\nazure-ai-projects>=2.0.0,<3.0.0\nazure-identity>=1.19.0\nopenai>=1.70.0\nagent-framework>=1.0.0,<2.0.0\nmcp>=2.2.0,<3.0.0\npydantic>=2.10.0,<3.0.0\npython-dotenv>=1.0.1\npytest>=8.3.0\n", "tools_local.py": "\"\"\"Function Calling 도구 스키마 및 클라이언트 실행 루프 (실습 1).\"\"\"\nfrom __future__ import annotations\n\nimport json\nfrom typing import Any, Callable\n\n\nLEAVE_DB: dict[str, dict[str, Any]] = {\n    \"E1001\": {\"name\": \"김민수\", \"remaining_days\": 8.5, \"pending_requests\": 1},\n    \"E1002\": {\"name\": \"이서연\", \"remaining_days\": 12.0, \"pending_requests\": 0},\n}\n\nROOM_DB: dict[str, list[str]] = {\n    \"2027-01-06\": [\"회의실 A (10:00~11:00)\", \"회의실 B (14:00~15:30)\"],\n    \"2027-01-07\": [\"회의실 A (09:30~10:30)\", \"회의실 C (15:00~17:00)\"],\n}\n\n\ndef get_leave_balance(employee_id: str) -> dict[str, Any]:\n    \"\"\"사번으로 잔여 연차 일수와 대기 중인 휴가 신청 건수를 조회합니다.\"\"\"\n    record = LEAVE_DB.get(employee_id.upper())\n    if not record:\n        raise ValueError(f\"사번 {employee_id}을(를) 찾을 수 없습니다.\")\n    return {\"employee_id\": employee_id.upper(), **record}\n\n\ndef check_meeting_room(date: str, room_name: str | None = None) -> dict[str, Any]:\n    \"\"\"지정 날짜(YYYY-MM-DD)의 예약 가능한 회의실 슬롯을 조회합니다.\"\"\"\n    slots = ROOM_DB.get(date, [])\n    if room_name:\n        slots = [s for s in slots if room_name in s]\n    return {\"date\": date, \"available_slots\": slots, \"count\": len(slots)}\n\n\nFUNCTION_TOOLS: list[dict[str, Any]] = [\n    {\n        \"type\": \"function\",\n        \"name\": \"get_leave_balance\",\n        \"description\": (\n            \"사내 직원의 잔여 연차 일수를 조회할 때 사용합니다. \"\n            \"휴가 규정 원문 질문에는 사용하지 말고 File Search를 사용하세요.\"\n        ),\n        \"strict\": True,\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\n                \"employee_id\": {\n                    \"type\": \"string\",\n                    \"description\": \"직원 사번 (예: E1001)\",\n                }\n            },\n            \"required\": [\"employee_id\"],\n            \"additionalProperties\": False,\n        },\n    },\n    {\n        \"type\": \"function\",\n        \"name\": \"check_meeting_room\",\n        \"description\": (\n            \"특정 날짜의 회의실 예약 가능 시간대를 조회할 때 사용합니다. \"\n            \"실제 예약 확정은 쓰기 도구 승인이 필요하므로 조회만 수행합니다.\"\n        ),\n        \"strict\": True,\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\n                \"date\": {\n                    \"type\": \"string\",\n                    \"description\": \"조회 날짜 (YYYY-MM-DD 형식)\",\n                },\n                \"room_name\": {\n                    \"type\": [\"string\", \"null\"],\n                    \"description\": \"특정 회의실 이름 필터 (선택)\",\n                },\n            },\n            \"required\": [\"date\", \"room_name\"],\n            \"additionalProperties\": False,\n        },\n    },\n]\n\nTOOL_REGISTRY: dict[str, Callable[..., dict[str, Any]]] = {\n    \"get_leave_balance\": get_leave_balance,\n    \"check_meeting_room\": check_meeting_room,\n}\n\n\ndef execute_tool_calls(tool_calls: list[dict[str, Any]]) -> list[dict[str, Any]]:\n    \"\"\"모델이 반환한 병렬 function_call 목록을 앱에서 실행해 function_call_output으로 반환.\n\n    예외 발생 시 스택 트레이스나 내부 비밀번호를 노출하지 않고 안전한 오류 JSON을 반환해\n    모델이 대안을 제시하거나 사용자에게 재입력을 요청하도록 복구합니다.\n    \"\"\"\n    outputs: list[dict[str, Any]] = []\n    for call in tool_calls:\n        call_id = call.get(\"call_id\", \"unknown\")\n        name = call.get(\"name\", \"\")\n        raw_args = call.get(\"arguments\", \"{}\")\n        fn = TOOL_REGISTRY.get(name)\n        if fn is None:\n            payload = {\"ok\": False, \"error\": f\"허용되지 않은 도구 요청: {name}\"}\n        else:\n            try:\n                args = json.loads(raw_args) if isinstance(raw_args, str) else dict(raw_args)\n                result = fn(**args)\n                payload = {\"ok\": True, \"data\": result}\n            except (ValueError, TypeError, json.JSONDecodeError) as exc:\n                payload = {\"ok\": False, \"error\": str(exc)}\n            except Exception:\n                payload = {\"ok\": False, \"error\": \"도구 실행 중 일시적 오류가 발생했습니다.\"}\n\n        outputs.append(\n            {\n                \"type\": \"function_call_output\",\n                \"call_id\": call_id,\n                \"output\": json.dumps(payload, ensure_ascii=False),\n            }\n        )\n    return outputs\n", "agent_grounding.py": "\"\"\"Prompt Agent 생성 (File Search + Code Interpreter) 및 리소스 정리 (실습 2·3).\"\"\"\nfrom __future__ import annotations\n\nimport os\nfrom dataclasses import dataclass, field\nfrom typing import Any\n\n\n@dataclass\nclass ResourceTracker:\n    \"\"\"실습 종료 시 과금 방지를 위해 생성한 리소스 ID를 추적합니다.\n\n    File Search vector store는 $0.11/GB/일(1GB 무료)로 매일 과금되므로\n    실습 후 cleanup_all() 호출을 습관화해야 합니다.\n    \"\"\"\n\n    vector_store_ids: list[str] = field(default_factory=list)\n    file_ids: list[str] = field(default_factory=list)\n    agent_versions: list[tuple[str, str]] = field(default_factory=list)\n\n    def register_vector_store(self, vs_id: str) -> None:\n        if vs_id not in self.vector_store_ids:\n            self.vector_store_ids.append(vs_id)\n\n    def register_file(self, file_id: str) -> None:\n        if file_id not in self.file_ids:\n            self.file_ids.append(file_id)\n\n    def register_agent(self, name: str, version: str) -> None:\n        item = (name, version)\n        if item not in self.agent_versions:\n            self.agent_versions.append(item)\n\n    def summary(self) -> dict[str, int]:\n        return {\n            \"vector_stores\": len(self.vector_store_ids),\n            \"files\": len(self.file_ids),\n            \"agent_versions\": len(self.agent_versions),\n        }\n\n\ndef build_prompt_agent_spec(\n    agent_name: str,\n    model: str,\n    vector_store_id: str | None = None,\n    code_file_ids: list[str] | None = None,\n) -> dict[str, Any]:\n    \"\"\"현재 세대(Prompt Agent + Responses API) 기준 에이전트 정의 딕셔너리를 구성합니다.\n\n    주의: 에이전트당 File Search vector store는 최대 1개만 첨부 가능합니다.\n    \"\"\"\n    tools: list[dict[str, Any]] = []\n    if vector_store_id:\n        tools.append({\"type\": \"file_search\", \"vector_store_ids\": [vector_store_id]})\n    if code_file_ids is not None:\n        tools.append(\n            {\n                \"type\": \"code_interpreter\",\n                \"container\": {\"type\": \"auto\", \"file_ids\": list(code_file_ids)},\n            }\n        )\n    return {\n        \"agent_name\": agent_name,\n        \"model\": model,\n        \"instructions\": (\n            \"당신은 사내 업무 처리 에이전트입니다. 사내 규정 질문은 반드시 File Search 근거와 \"\n            \"인용을 포함해 답하고, 수치 집계와 차트는 Code Interpreter로 검증한 결과를 제시하세요.\"\n        ),\n        \"tools\": tools,\n    }\n\n\ndef extract_container_citations(annotations: list[dict[str, Any]]) -> list[dict[str, str]]:\n    \"\"\"Code Interpreter 응답 annotation에서 다운로드 대상 차트/파일 메타데이터를 추출합니다.\"\"\"\n    citations: list[dict[str, str]] = []\n    for ann in annotations:\n        if ann.get(\"type\") == \"container_file_citation\":\n            citations.append(\n                {\n                    \"container_id\": str(ann.get(\"container_id\", \"\")),\n                    \"file_id\": str(ann.get(\"file_id\", \"\")),\n                    \"filename\": str(ann.get(\"filename\", \"output.png\")),\n                }\n            )\n    return citations\n\n\ndef create_foundry_clients() -> tuple[Any, Any]:\n    \"\"\"DefaultAzureCredential 기반으로 AIProjectClient와 OpenAI 클라이언트를 생성합니다.\"\"\"\n    from azure.ai.projects import AIProjectClient\n    from azure.identity import DefaultAzureCredential\n\n    endpoint = os.environ[\"PROJECT_ENDPOINT\"]\n    project = AIProjectClient(endpoint=endpoint, credential=DefaultAzureCredential())\n    return project, project.get_openai_client()\n", "openapi_spec.json": "{\n  \"openapi\": \"3.0.3\",\n  \"info\": {\n    \"title\": \"Internal Ops Weather & Expense Status API\",\n    \"version\": \"1.0.0\",\n    \"description\": \"Foundry OpenAPI Tool 실습용 최소 스펙 (operationId 및 JSON 본문 규칙 준수)\"\n  },\n  \"servers\": [\n    {\n      \"url\": \"https://wttr.in\"\n    }\n  ],\n  \"paths\": {\n    \"/{location}\": {\n      \"get\": {\n        \"operationId\": \"get_city_weather\",\n        \"summary\": \"도시 이름 기준 현재 날씨 JSON 요약 조회\",\n        \"parameters\": [\n          {\n            \"name\": \"location\",\n            \"in\": \"path\",\n            \"required\": true,\n            \"schema\": {\n              \"type\": \"string\"\n            },\n            \"description\": \"도시 영문명 (예: Seoul)\"\n          },\n          {\n            \"name\": \"format\",\n            \"in\": \"query\",\n            \"required\": true,\n            \"schema\": {\n              \"type\": \"string\",\n              \"enum\": [\n                \"j1\"\n              ]\n            },\n            \"description\": \"JSON 응답 포맷 고정값 j1\"\n          }\n        ],\n        \"responses\": {\n          \"200\": {\n            \"description\": \"날씨 JSON 응답\",\n            \"content\": {\n              \"application/json\": {\n                \"schema\": {\n                  \"type\": \"object\"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}", "approval_gate.py": "\"\"\"OpenAPI 연결, MCP 허용 목록 및 HITL 승인 경계 정책 레이어 (실습 4·5).\"\"\"\nfrom __future__ import annotations\n\nfrom dataclasses import dataclass\nfrom typing import Any\n\n\nWRITE_VERBS = (\"create\", \"update\", \"delete\", \"send\", \"approve\", \"pay\", \"post\", \"submit\")\n\n\ndef build_openapi_tool_config(\n    name: str,\n    spec: dict[str, Any],\n    project_connection_id: str,\n) -> dict[str, Any]:\n    \"\"\"OpenAPI Tool 설정을 생성합니다.\n\n    2027-01-08부터 inline managed_identity 인증이 종료되므로\n    anonymous / API key / MI 모두 project_connection 기반으로 통일합니다.\n    \"\"\"\n    if not project_connection_id.strip():\n        raise ValueError(\"OpenAPI Tool은 anonymous 포함 project_connection_id가 필수입니다.\")\n    return {\n        \"type\": \"openapi\",\n        \"openapi\": {\n            \"name\": name,\n            \"spec\": spec,\n            \"auth\": {\n                \"type\": \"project_connection\",\n                \"security_scheme\": {\"project_connection_id\": project_connection_id},\n            },\n        },\n    }\n\n\ndef build_mcp_tool_config(\n    server_label: str,\n    server_url: str,\n    allowed_tools: list[str],\n    require_approval: str | dict[str, Any] = \"always\",\n    project_connection_id: str | None = None,\n) -> dict[str, Any]:\n    \"\"\"원격 MCP 서버 도구 설정을 생성합니다.\n\n    allowed_tools를 비우면 서버 전체 도구가 노출되므로 최소 1개 이상 명시하도록 강제합니다.\n    \"\"\"\n    if not allowed_tools:\n        raise ValueError(\"보안상 allowed_tools는 비울 수 없습니다. 필요한 도구만 허용하세요.\")\n    cfg: dict[str, Any] = {\n        \"type\": \"mcp\",\n        \"server_label\": server_label,\n        \"server_url\": server_url,\n        \"allowed_tools\": list(allowed_tools),\n        \"require_approval\": require_approval,\n    }\n    if project_connection_id:\n        cfg[\"project_connection_id\"] = project_connection_id\n    return cfg\n\n\ndef is_write_tool(tool_name: str) -> bool:\n    \"\"\"도구 이름 기준으로 외부 부작용(쓰기/발송/결제) 가능성을 판별합니다.\"\"\"\n    lowered = tool_name.lower()\n    return any(verb in lowered for verb in WRITE_VERBS)\n\n\n@dataclass\nclass ApprovalDecision:\n    approved: bool\n    reason: str\n    tool_name: str\n    elapsed_seconds: float\n\n\ndef evaluate_mcp_approval(\n    tool_name: str,\n    read_only_allowlist: set[str],\n    user_approved: bool | None,\n    elapsed_seconds: float = 0.0,\n    run_expiry_seconds: float = 600.0,\n) -> ApprovalDecision:\n    \"\"\"HITL 승인 게이트: 10분 run 만료 초과와 쓰기 도구 미승인을 차단합니다.\"\"\"\n    if elapsed_seconds >= run_expiry_seconds:\n        return ApprovalDecision(\n            approved=False,\n            reason=\"Run 만료(10분 초과)로 도구 실행이 취소되었습니다.\",\n            tool_name=tool_name,\n            elapsed_seconds=elapsed_seconds,\n        )\n    if tool_name in read_only_allowlist and not is_write_tool(tool_name):\n        return ApprovalDecision(\n            approved=True,\n            reason=\"읽기 전용 허용 도구 자동 승인\",\n            tool_name=tool_name,\n            elapsed_seconds=elapsed_seconds,\n        )\n    if user_approved is True:\n        return ApprovalDecision(\n            approved=True,\n            reason=\"사용자 명시 승인 완료\",\n            tool_name=tool_name,\n            elapsed_seconds=elapsed_seconds,\n        )\n    return ApprovalDecision(\n        approved=False,\n        reason=\"쓰기/외부 부작용 도구는 사람 승인(HITL)이 필요합니다.\",\n        tool_name=tool_name,\n        elapsed_seconds=elapsed_seconds,\n    )\n", "workflow_sequential.py": "\"\"\"Microsoft Agent Framework Sequential 2-에이전트 + HITL 승인 워크플로우 (실습 6).\"\"\"\nfrom __future__ import annotations\n\nfrom dataclasses import dataclass\nfrom typing import Any\n\nfrom approval_gate import evaluate_mcp_approval\n\n\n@dataclass\nclass WorkflowResult:\n    draft: str\n    review_passed: bool\n    review_notes: list[str]\n    final_status: str\n    rounds_used: int\n\n\ndef run_sequential_pipeline(\n    request_text: str,\n    evidence_citations: list[str],\n    target_action_tool: str = \"submit_expense_report\",\n    user_approved: bool = False,\n    max_rounds: int = 2,\n) -> WorkflowResult:\n    \"\"\"작성 에이전트(DraftWriter) -> 검토 에이전트(PolicyReviewer) -> HITL 승인 경계.\n\n    실제 Azure 연동 시 agent_framework.orchestrations.SequentialBuilder(\n        participants=[writer_agent, reviewer_agent]\n    ).build() 구조와 동일한 책임을 가집니다.\n    \"\"\"\n    if max_rounds < 1:\n        raise ValueError(\"max_rounds는 1 이상이어야 합니다.\")\n\n    # 1단계: DraftWriter 에이전트 초안 작성\n    citation_block = \", \".join(evidence_citations) if evidence_citations else \"근거 없음\"\n    draft = f\"[업무 초안] 요청: {request_text} | 근거: {citation_block}\"\n\n    # 2단계: PolicyReviewer 에이전트 정책 검토\n    notes: list[str] = []\n    if not evidence_citations:\n        notes.append(\"사내 규정 근거(File Search 인용)가 누락되었습니다.\")\n    if len(request_text.strip()) < 5:\n        notes.append(\"요청 내용이 너무 짧아 실행 의도를 확인할 수 없습니다.\")\n\n    review_passed = len(notes) == 0\n    if not review_passed:\n        return WorkflowResult(\n            draft=draft,\n            review_passed=False,\n            review_notes=notes,\n            final_status=\"BLOCKED_BY_REVIEWER\",\n            rounds_used=1,\n        )\n\n    # 3단계: 부작용 도구 실행 직전 HITL 승인 경계\n    decision = evaluate_mcp_approval(\n        tool_name=target_action_tool,\n        read_only_allowlist={\"get_leave_balance\", \"microsoft_docs_search\"},\n        user_approved=user_approved,\n    )\n    final_status = \"EXECUTED_WITH_APPROVAL\" if decision.approved else \"AWAITING_HUMAN_APPROVAL\"\n    if not decision.approved:\n        notes.append(decision.reason)\n\n    return WorkflowResult(\n        draft=draft,\n        review_passed=True,\n        review_notes=notes,\n        final_status=final_status,\n        rounds_used=min(2, max_rounds),\n    )\n\n\ndef build_agent_framework_snippet() -> str:\n    \"\"\"Agent Framework 1.0 GA Python SequentialBuilder 표준 패턴 요약.\"\"\"\n    return \"\\n\".join([\n        \"from agent_framework import Agent\",\n        \"from agent_framework.orchestrations import SequentialBuilder\",\n        \"workflow = SequentialBuilder(participants=[writer_agent, reviewer_agent]).build()\",\n    ])\n", "tests/test_agent_starter.py": "\"\"\"Azure 호출 없이 01/05 핵심 에이전트 패턴을 검증하는 오프라인 단위 테스트.\"\"\"\nimport json\nimport re\nfrom pathlib import Path\nimport pytest\n\nfrom tools_local import FUNCTION_TOOLS, execute_tool_calls\nfrom agent_grounding import ResourceTracker, build_prompt_agent_spec, extract_container_citations\nfrom approval_gate import build_mcp_tool_config, build_openapi_tool_config, evaluate_mcp_approval\nfrom workflow_sequential import run_sequential_pipeline\n\n\ndef test_function_tool_schemas_are_strict():\n    assert len(FUNCTION_TOOLS) == 2\n    for tool in FUNCTION_TOOLS:\n        assert tool[\"strict\"] is True\n        assert tool[\"parameters\"][\"additionalProperties\"] is False\n        assert len(tool[\"description\"]) >= 20\n\n\ndef test_parallel_function_calls_and_safe_error_recovery():\n    calls = [\n        {\"call_id\": \"c1\", \"name\": \"get_leave_balance\", \"arguments\": '{\"employee_id\": \"E1001\"}'},\n        {\"call_id\": \"c2\", \"name\": \"get_leave_balance\", \"arguments\": '{\"employee_id\": \"E9999\"}'},\n        {\"call_id\": \"c3\", \"name\": \"unknown_tool\", \"arguments\": \"{}\"},\n    ]\n    outs = execute_tool_calls(calls)\n    assert len(outs) == 3\n    p1 = json.loads(outs[0][\"output\"])\n    p2 = json.loads(outs[1][\"output\"])\n    p3 = json.loads(outs[2][\"output\"])\n    assert p1[\"ok\"] is True and p1[\"data\"][\"remaining_days\"] == 8.5\n    assert p2[\"ok\"] is False and \"찾을 수 없습니다\" in p2[\"error\"]\n    assert p3[\"ok\"] is False and \"허용되지 않은 도구\" in p3[\"error\"]\n\n\ndef test_prompt_agent_spec_and_container_citations():\n    spec = build_prompt_agent_spec(\"OpsAgent\", \"gpt-5-mini\", vector_store_id=\"vs_01\", code_file_ids=[\"f_01\"])\n    assert len(spec[\"tools\"]) == 2\n    assert spec[\"tools\"][0][\"vector_store_ids\"] == [\"vs_01\"]\n    cits = extract_container_citations(\n        [{\"type\": \"container_file_citation\", \"container_id\": \"cntr_1\", \"file_id\": \"cfile_9\", \"filename\": \"chart.png\"}]\n    )\n    assert cits == [{\"container_id\": \"cntr_1\", \"file_id\": \"cfile_9\", \"filename\": \"chart.png\"}]\n\n\ndef test_openapi_spec_rules_and_project_connection():\n    spec_path = Path(__file__).resolve().parent.parent / \"openapi_spec.json\"\n    spec = json.loads(spec_path.read_text(encoding=\"utf-8\"))\n    for path_obj in spec[\"paths\"].values():\n        for op in path_obj.values():\n            op_id = op[\"operationId\"]\n            assert re.fullmatch(r\"[A-Za-z0-9_-]+\", op_id)\n    cfg = build_openapi_tool_config(\"weather_api\", spec, \"weather-anon-conn\")\n    assert cfg[\"openapi\"][\"auth\"][\"type\"] == \"project_connection\"\n    with pytest.raises(ValueError):\n        build_openapi_tool_config(\"weather_api\", spec, \"\")\n\n\ndef test_mcp_allowlist_required_and_hitl_gate():\n    with pytest.raises(ValueError):\n        build_mcp_tool_config(\"docs\", \"https://learn.microsoft.com/api/mcp\", [])\n    cfg = build_mcp_tool_config(\"docs\", \"https://learn.microsoft.com/api/mcp\", [\"microsoft_docs_search\"])\n    assert cfg[\"require_approval\"] == \"always\"\n\n    read_ok = evaluate_mcp_approval(\"microsoft_docs_search\", {\"microsoft_docs_search\"}, user_approved=None)\n    assert read_ok.approved is True\n\n    write_blocked = evaluate_mcp_approval(\"submit_expense_report\", {\"microsoft_docs_search\"}, user_approved=False)\n    assert write_blocked.approved is False\n\n    expired = evaluate_mcp_approval(\"microsoft_docs_search\", {\"microsoft_docs_search\"}, user_approved=True, elapsed_seconds=601)\n    assert expired.approved is False\n\n\ndef test_sequential_pipeline_enforces_citations_and_approval():\n    no_cit = run_sequential_pipeline(\"출장비 정산 요청\", evidence_citations=[], user_approved=True)\n    assert no_cit.final_status == \"BLOCKED_BY_REVIEWER\"\n\n    awaiting = run_sequential_pipeline(\"출장비 정산 요청\", evidence_citations=[\"사내여비규정.pdf#p3\"], user_approved=False)\n    assert awaiting.review_passed is True\n    assert awaiting.final_status == \"AWAITING_HUMAN_APPROVAL\"\n\n    approved = run_sequential_pipeline(\"출장비 정산 요청\", evidence_citations=[\"사내여비규정.pdf#p3\"], user_approved=True)\n    assert approved.final_status == \"EXECUTED_WITH_APPROVAL\"\n\n\ndef test_resource_tracker_counts():\n    tracker = ResourceTracker()\n    tracker.register_vector_store(\"vs_1\")\n    tracker.register_file(\"file_1\")\n    tracker.register_agent(\"OpsAgent\", \"1\")\n    assert tracker.summary() == {\"vector_stores\": 1, \"files\": 1, \"agent_versions\": 1}\n", "README.md": "# foundry-agent-starter (2027-01-05 실습 스타터 킷)\n\nMicrosoft Foundry Agent Service(현재 세대: Prompt Agent / Responses API / Toolbox)와\nMicrosoft Agent Framework 1.0 GA 기반 업무 처리 에이전트 실습 스타터 킷입니다.\n\n## 사전 준비 체크리스트\n1. `az login` 실행 후 `.env.example`을 `.env`로 복사해 `PROJECT_ENDPOINT`와 `DEPLOYMENT_NAME` 입력\n2. 권한 확인\n   - 수강생 기본: **Foundry User**\n   - File Search 스토리지: **Storage Blob Data Contributor**\n   - OpenAPI / MCP 연결 생성: **Foundry Project Manager**\n3. 패키지 설치 및 오프라인 검증\n```bash\npip install -r requirements.txt\npytest -q\n```\n\n## 파일 구성\n- `tools_local.py`: Function Calling 스키마(`strict: true`), 병렬 실행 루프, 안전 오류 복구\n- `agent_grounding.py`: File Search + Code Interpreter Prompt Agent 스펙, 차트 인용 추출, 리소스 정리 추적기\n- `openapi_spec.json`: `operationId` 규칙을 준수하는 최소 OpenAPI 3.0.3 스펙\n- `approval_gate.py`: `project_connection` 기반 OpenAPI 설정, MCP `allowed_tools` 강제, 10분 만료·HITL 승인 게이트\n- `workflow_sequential.py`: `DraftWriter -> PolicyReviewer -> HITL` Sequential 워크플로우\n- `tests/test_agent_starter.py`: Azure 호출 없이 핵심 패턴 7종을 검증하는 단위 테스트\n\n## 실습 종료 시 필수 정리 (Cleanup)\n- File Search Vector Store는 `$0.11/GB/일`(1GB 무료) 과금 대상입니다.\n- 실습 종료 후 Vector Store, 업로드 파일, 테스트 에이전트 버전을 반드시 삭제하세요.\n"},
  desc: {".env.example": "무키 인증 기반 PROJECT_ENDPOINT, OpenAPI/MCP 연결 이름 환경변수 템플릿", "requirements.txt": "azure-ai-projects 2.x, agent-framework 1.x, mcp 2.x 버전 고정 파일", "tools_local.py": "Function Calling strict 스키마, 병렬 호출 실행 루프 및 안전 오류 복구 모듈", "agent_grounding.py": "File Search + Code Interpreter Prompt Agent 스펙, 차트 인용 추출, 정리 추적기", "openapi_spec.json": "operationId 규칙과 application/json 본문을 준수하는 최소 OpenAPI 3.0.3 스펙", "approval_gate.py": "project_connection 기반 OpenAPI 설정, MCP allowed_tools 강제 및 10분 만료 HITL 게이트", "workflow_sequential.py": "DraftWriter -> PolicyReviewer -> HITL 승인 경계를 연결하는 Sequential 워크플로우", "tests/test_agent_starter.py": "Azure 호출 없이 핵심 에이전트 패턴 7종을 검증하는 오프라인 단위 테스트", "README.md": "az login, 3대 RBAC 역할 확인, pytest 검증 및 과금 방지 정리(cleanup) 가이드"},
  glossary: {"Prompt Agent": {"cat": "현재 세대", "title": "Prompt Agent (create_version)", "summary": "instructions, model, tools를 선언해 Foundry가 관리 실행하고 이름과 버전으로 관리하는 현재 세대 기본 에이전트입니다.", "why": "Classic(threads/runs)이 2027-03-31 종료 예정이므로 신규 프로젝트는 Prompt Agent와 Responses API 기준으로 구축합니다.", "ex": "project.agents.create_version(agent_name='OpsAgent', definition=...)"}, "Hosted Agent": {"cat": "배포 유형", "title": "Hosted Agent", "summary": "Agent Framework 등 직접 작성한 에이전트 코드를 컨테이너나 zip으로 패키징해 Foundry 관리 런타임에 배포하는 형태입니다.", "why": "Entra ID 인증과 자동 스케일링을 플랫폼에 위임하되, idle 컴퓨트(vCPU/GiB-hour) 과금에 유의해야 합니다.", "ex": "Agent Framework Sequential 워크플로우 -> Foundry Hosted 배포"}, "Foundry Toolbox": {"cat": "도구 거버넌스", "title": "Microsoft Foundry Toolbox", "summary": "File Search, OpenAPI, MCP 등 여러 도구를 중앙에서 큐레이션해 단일 MCP 호환 엔드포인트로 노출하는 계층입니다.", "why": "중앙 인증·버전 관리·tool search를 제공하지만 Function Calling은 포함 불가이며 require_approval은 앱 런타임이 구현해야 합니다.", "ex": "오전 Toolbox 구성 -> 오후 Agent Framework에서 MCP로 소비"}, "Function Calling": {"cat": "실행 루프", "title": "Function Calling (클라이언트 실행)", "summary": "모델이 구조화된 function_call 요청을 반환하면 내 앱이 함수를 실행해 function_call_output으로 제출하는 패턴입니다.", "why": "실행 권한과 예외 복구 책임이 전적으로 앱에 있어 승인(HITL)과 정책 레이어를 가장 확실하게 통제할 수 있습니다.", "ex": "for item in response.output: execute_tool_calls(...)"}, "File Search": {"cat": "관리형 Grounding", "title": "File Search (Vector Store)", "summary": "파일을 업로드하면 Foundry가 청킹·임베딩·벡터 검색을 자동 처리해 근거 인용을 붙여 주는 관리형 도구입니다.", "why": "빠른 grounding에 유리하지만 에이전트당 store 1개 제한과 $0.11/GB/일(1GB 무료) 일일 과금을 반드시 관리해야 합니다.", "ex": "openai.vector_stores.files.upload_and_poll(vector_store_id=..., file=f)"}, "Code Interpreter": {"cat": "샌드박스 실행", "title": "Code Interpreter", "summary": "Hyper-V 격리 샌드박스에서 모델이 작성한 Python 코드를 실행해 CSV 집계와 차트 파일을 생성하는 도구입니다.", "why": "세션당 $0.033 과금, 아웃바운드 네트워크 차단(pip install 불가), container_id 민감 정보 취급 규칙을 지켜야 합니다.", "ex": "container_file_citation(container_id, file_id)으로 차트 PNG 다운로드"}, "OpenAPI Tool": {"cat": "외부 REST", "title": "OpenAPI Tool (project_connection)", "summary": "OpenAPI 3.0/3.1 스펙의 각 operation을 에이전트 도구로 연결해 Foundry가 직접 HTTP 호출을 수행하는 방식입니다.", "why": "operationId 필수, anonymous 포함 project_connection 필수이며 2027-01-08 inline MI 종료에 대비해 연결 기반 MI로 통일합니다.", "ex": "auth: {'type': 'project_connection', 'security_scheme': {...}}"}, "MCP": {"cat": "표준 프로토콜", "title": "Model Context Protocol (MCP)", "summary": "외부 도구 서버의 기능 발견, 호출, OAuth 인증, 승인 흐름을 표준화한 개방형 프로토콜입니다.", "why": "제3자 엔드포인트이므로 allowed_tools 최소화, 읽기/쓰기 분리, require_approval 승인 게이트가 필수 방어선입니다.", "ex": "MCPStreamableHTTPTool / server_label + allowed_tools + require_approval"}, "HITL": {"cat": "승인 경계", "title": "Human-in-the-Loop (사람 승인 게이트)", "summary": "결제·발송·수정 같은 부작용 도구 실행 직전에 사람의 명시적 승인(mcp_approval_response)을 거치게 하는 통제입니다.", "why": "모델의 자율 제안과 실제 외부 변경 사이에 정책 레이어를 두어야 오작동과 프롬프트 인젝션 피해를 차단할 수 있습니다.", "ex": "ApprovalRequiredAIFunction / require_approval='always'"}, "CONSENT_REQUIRED": {"cat": "OAuth 흐름", "title": "CONSENT_REQUIRED (-32006)", "summary": "OAuth 인증을 사용하는 원격 MCP 서버 첫 호출 시 사용자 동의 URL과 함께 반환되는 정상 절차 코드입니다.", "why": "장애로 오해하기 쉽지만 사용자가 동의 링크를 완료하면 이후 정상적으로 위임 토큰이 발급됩니다.", "ex": "에러 코드 -32006 + consent_url -> 사용자 승인 후 재호출"}, "Agent Framework": {"cat": "멀티 에이전트", "title": "Microsoft Agent Framework (1.0 GA)", "summary": "Semantic Kernel의 엔터프라이즈 기능과 AutoGen의 멀티 에이전트 패턴을 통합한 공식 후계 프레임워크입니다.", "why": "AutoGen은 archived(보안 패치 중단), Semantic Kernel은 유지보수 모드이므로 신규 프로젝트는 Agent Framework를 사용합니다.", "ex": "SequentialBuilder(participants=[writer_agent, reviewer_agent]).build()"}, "에이전트 거버넌스": {"cat": "핵심 원칙", "title": "에이전트 거버넌스 (보조: 실행 하네스)", "summary": "도구 허용 목록, 실행 루프(하네스) 타임아웃, HITL 승인 경계, RBAC 최소 권한, 리소스 정리까지 코드로 강제하는 운영 체계입니다.", "why": "도구가 늘어날수록 단일 모델 성능보다 안전한 권한 분리와 실패 복구 설계가 실무 완성도를 결정합니다.", "ex": "allowed_tools -> 읽기/쓰기 분리 -> 10분 만료 방어 -> cleanup"}},
  groupResources: {"00": {"links": [{"label": "Develop AI agents on Azure (공식 학습 경로)", "url": "https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-azure"}, {"label": "Microsoft Foundry Agent Service 개요", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/overview"}], "files": ["README.md", ".env.example", "requirements.txt"]}, "01": {"links": [{"label": "Foundry Agent Service Overview (현재 세대)", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/overview"}, {"label": "Tool Catalog & Foundry Toolbox 개념", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/tool-catalog"}], "files": ["README.md", ".env.example"]}, "02": {"links": [{"label": "How to use Function Calling in Foundry Agents", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/function-calling"}, {"label": "Build and extend AI agents (학습 모듈)", "url": "https://learn.microsoft.com/en-us/training/modules/build-extend-ai-agents"}], "files": ["tools_local.py", "tests/test_agent_starter.py"]}, "03": {"links": [{"label": "How to use File Search tool", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/file-search"}, {"label": "How to use Code Interpreter tool", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/code-interpreter"}], "files": ["agent_grounding.py", "tests/test_agent_starter.py"]}, "04": {"links": [{"label": "How to use OpenAPI specified tools", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/openapi"}, {"label": "Tool Catalog & Project Connections", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/tool-catalog"}], "files": ["openapi_spec.json", "approval_gate.py"]}, "05": {"links": [{"label": "Connect Model Context Protocol (MCP) tools", "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/model-context-protocol"}, {"label": "Agent Framework Tool Approval (HITL)", "url": "https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval"}], "files": ["approval_gate.py", "openapi_spec.json", "tests/test_agent_starter.py"]}, "06": {"links": [{"label": "Agent Framework Workflows & Orchestrations", "url": "https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/"}, {"label": "Sequential Orchestration & HITL", "url": "https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/sequential"}, {"label": "Local & Streamable HTTP MCP Tools", "url": "https://learn.microsoft.com/en-us/agent-framework/agents/tools/local-mcp-tools"}], "files": ["workflow_sequential.py", "approval_gate.py", "tools_local.py", "agent_grounding.py", "tests/test_agent_starter.py"]}, "07": {"links": [{"label": "Foundry Agent Service Pricing", "url": "https://azure.microsoft.com/en-gb/pricing/details/foundry-agent-service/"}, {"label": "AutoGen Migration Guide -> Agent Framework", "url": "https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen"}], "files": ["README.md", "tests/test_agent_starter.py"]}}
};

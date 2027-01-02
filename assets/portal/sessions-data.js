/* Fallback bundle so local file:// preview works without CORS */
window.PORTAL_SESSIONS = {
  "instructorAuth": {
    "algorithm": "SHA-256",
    "salt": "ms-ai-en-instructor-v1",
    "passwordHash": "093fbeaaba71d92306db6428d06928982dac6ccb858d176e9a8d9ccc3619b3ea"
  },
  "courseTitle": "Microsoft AI Engineer",
  "courseSubtitle": "프로젝트 집중형",
  "dayOrder": [
    "1229",
    "1230",
    "1231",
    "0104",
    "0105",
    "0106",
    "0107",
    "0108"
  ],
  "relay": [
    {
      "date": "12.29",
      "day": "화",
      "id": "1229",
      "title": "요구사항 분석 · 평가 설계",
      "interactive": true
    },
    {
      "date": "12.30",
      "day": "수",
      "id": "1230",
      "title": "GitHub Copilot AI 개발 실무",
      "interactive": true
    },
    {
      "date": "12.31",
      "day": "목",
      "id": "1231",
      "title": "Microsoft Foundry LLM 앱 개발",
      "interactive": true
    },
    {
      "date": "01.04",
      "day": "월",
      "id": "0104",
      "title": "회사 문서로 답하는 챗봇 (RAG)",
      "interactive": true
    },
    {
      "date": "01.05",
      "day": "화",
      "id": "0105",
      "title": "Foundry Agent Service 개발",
      "interactive": true
    },
    {
      "date": "01.06",
      "day": "수",
      "id": "0106",
      "title": "Azure AI 배포 · 운영 · 품질 관리",
      "interactive": true
    },
    {
      "date": "01.07",
      "day": "목",
      "id": "0107",
      "title": "SI·컨설팅 제안 실무",
      "interactive": true
    },
    {
      "date": "01.08",
      "day": "금",
      "id": "0108",
      "title": "AI 시대의 명세 · Software Factory",
      "interactive": true
    }
  ],
  "days": {
    "1229": {
      "id": "1229",
      "num": "01.",
      "shortDate": "12.29",
      "fullDate": "2026.12.29 (화)",
      "time": "정규 교과 · 1일차",
      "title": "요구사항 분석 및 평가 설계",
      "shortTitle": "요구사항 분석 · 평가 설계",
      "tagline": "이 챗봇, 손님한테 내보내도 되나?",
      "summary": "9일 전체 지도와 핵심 기술(LLM · DI · RAG · Agent/MCP · Evaluation Harness) 원리, 국내 기업 챗봇 사례를 본 뒤 하버 제안 작업실로 첫 판정 · 질의서 · 원문 근거 · 규칙 · 합격선 · 전후 채점 · 1페이지 제안서까지 파일로 완성합니다.",
      "deliverable": "첫 판정 카드 · 질의서 · 근거 카드 · 챗봇 지시문 · 합격 기준표 · 심문 성적표 · 전후 채점 보고 · 제안서 1장",
      "icon": "azure_app",
      "mark": "azure_cloud",
      "art": "./assets/portal/art/art_1229.webp",
      "chips": [
        [
          "shield",
          "챗봇 사고 3건"
        ],
        [
          "copilot",
          "손님 3명 챗봇"
        ],
        [
          "actions",
          "합격선 · 심문"
        ],
        [
          "pr",
          "1장 제안서"
        ]
      ],
      "status": "ready",
      "url": "./sessions/1229/",
      "slidesCount": 67,
      "filesCount": 9,
      "modules": [
        {
          "id": "00",
          "label": "시작과 핵심 원리",
          "time": "오늘의 질문 · 핵심 기술 원리",
          "startIdx": 0,
          "count": 11
        },
        {
          "id": "01",
          "label": "국내 사례와 첫 챗봇",
          "time": "파트 1 · 국내 사례와 첫 판정",
          "startIdx": 11,
          "count": 7
        },
        {
          "id": "02",
          "label": "빈칸을 찾아 묻는다",
          "time": "파트 2 · 빈칸과 질의서",
          "startIdx": 18,
          "count": 8
        },
        {
          "id": "03",
          "label": "근거를 확인한다",
          "time": "파트 3 · 공식 원문 확인",
          "startIdx": 26,
          "count": 10
        },
        {
          "id": "04",
          "label": "내 챗봇 고치기",
          "time": "파트 4 · 지시문과 규칙",
          "startIdx": 36,
          "count": 8
        },
        {
          "id": "05",
          "label": "합격선을 정한다",
          "time": "파트 5 · 합격 기준과 평가 질문",
          "startIdx": 44,
          "count": 8
        },
        {
          "id": "06",
          "label": "채점하고 고친다",
          "time": "파트 6 · Evaluation Harness와 채점",
          "startIdx": 52,
          "count": 8
        },
        {
          "id": "07",
          "label": "제안서와 최종 판정",
          "time": "파트 7 · 1페이지 제안서와 연결",
          "startIdx": 60,
          "count": 7
        }
      ],
      "metrics": [
        {
          "k": "회신을 규칙으로 넣은 챗봇",
          "v": "10 / 10",
          "pct": 100,
          "sub": "정책 문서만 준 챗봇은 5 / 10 (사람 판정, 각 1회)"
        },
        {
          "k": "블록마다 남는 산출물",
          "v": "8개",
          "pct": 100,
          "sub": "설명 20분 · 같이 15분 · 각자 15분"
        }
      ],
      "theme": {
        "c1": "#2563EB",
        "c2": "#4F46E5",
        "c3": "#38BDF8",
        "rgb1": [
          37,
          99,
          235
        ],
        "rgb2": [
          79,
          70,
          229
        ],
        "rgb3": [
          56,
          189,
          248
        ],
        "deep": "#101A34",
        "beam": "#2563EB"
      }
    },
    "1230": {
      "id": "1230",
      "num": "02.",
      "shortDate": "12.30",
      "fullDate": "2026.12.30 (수)",
      "time": "09:30~18:30",
      "title": "마크다운 규칙 · Linear 기반 AI 업무 실무",
      "shortTitle": "Copilot AI 개발 실무",
      "tagline": "코드를 맡기고, 흐름으로 검증한다",
      "summary": "커스텀 지시 파일로 데이터 권한 경계를 고정하고, 경계 테스트 우선 설계 · PR 이중 리뷰 · GitHub Actions CI 게이트 · 무비밀키 Azure OIDC 자동 배포까지 하루에 완주합니다.",
      "deliverable": "테스트 통과 저장소 · PR 이중 리뷰 기록 · CI & Azure OIDC 배포 파이프라인",
      "icon": "copilot",
      "mark": "copilot",
      "art": "./assets/portal/art/art_1230.webp",
      "theme": {
        "c1": "#6366F1",
        "c2": "#8B5CF6",
        "c3": "#38BDF8",
        "rgb1": [
          99,
          102,
          241
        ],
        "rgb2": [
          139,
          92,
          246
        ],
        "rgb3": [
          56,
          189,
          248
        ],
        "deep": "#171430",
        "beam": "#6D4AFF"
      },
      "chips": [
        [
          "copilot",
          "GitHub Copilot"
        ],
        [
          "vscode",
          "VS Code"
        ],
        [
          "actions",
          "GitHub Actions"
        ],
        [
          "azure_app",
          "Azure App Service"
        ],
        [
          "linear",
          "Linear"
        ]
      ],
      "metrics": [
        {
          "k": "마크다운 권한 · 스킬 설계",
          "v": "3 Layers",
          "pct": 100,
          "sub": "copilot-instructions.md · AGENTS.md · SKILL.md + HITL"
        },
        {
          "k": "Linear 티켓 -> 자동 게이트",
          "v": "8 Labs",
          "pct": 92,
          "sub": "12/29 작업표 연계 · 경계 검증 · 이중 리뷰 · PR/CI 체험"
        }
      ],
      "status": "ready",
      "url": "./sessions/1230/",
      "slidesCount": 48,
      "filesCount": 18,
      "modules": [
        {
          "id": "",
          "label": "시작하기",
          "time": "09:30",
          "startIdx": 0,
          "count": 4
        },
        {
          "id": "",
          "label": "환경 준비",
          "time": "09:30~10:30",
          "startIdx": 4,
          "count": 6
        },
        {
          "id": "",
          "label": "Linear 업무 티켓 워크플로",
          "time": "10:30~11:30",
          "startIdx": 10,
          "count": 4
        },
        {
          "id": "",
          "label": "지시 파일 · 권한 경계 설계",
          "time": "11:30~12:30",
          "startIdx": 14,
          "count": 7
        },
        {
          "id": "",
          "label": "SKILL.md · 권한 승인 분기",
          "time": "13:30~14:30",
          "startIdx": 21,
          "count": 7
        },
        {
          "id": "",
          "label": "Plan · Agent 실행 & 경계 검증",
          "time": "14:30~15:30",
          "startIdx": 28,
          "count": 6
        },
        {
          "id": "",
          "label": "이중 리뷰 · 권한 위반 판정",
          "time": "15:30~16:30",
          "startIdx": 34,
          "count": 3
        },
        {
          "id": "",
          "label": "PR 리뷰와 머지",
          "time": "16:30~17:30",
          "startIdx": 37,
          "count": 5
        },
        {
          "id": "",
          "label": "Azure 배포와 마감",
          "time": "17:30~18:30",
          "startIdx": 42,
          "count": 6
        }
      ],
      "subtitle": "Linear 업무 티켓을 중심으로 AGENTS.md · copilot-instructions.md · SKILL.md 권한 경계와 HITL 승인을 직접 설계하고, Copilot이 실행하는 PR · CI · OIDC 배포를 체험합니다."
    },
    "1231": {
      "id": "1231",
      "num": "03.",
      "shortDate": "12.31",
      "fullDate": "2026.12.31 (목)",
      "time": "09:30~18:30",
      "title": "Microsoft Foundry 기반 LLM 애플리케이션 개발",
      "shortTitle": "Foundry LLM 앱 개발",
      "tagline": "Foundry 안에서 만들고 로컬에서 호출하기",
      "summary": "Microsoft Foundry에서 각자 프로젝트를 만들고, gpt-5.6-luna를 한 번 배포하고, 그 배포로 에이전트를 구성합니다. 권한 규칙을 지시문으로 옮겨 공격 시험과 파일 검색으로 확인하고, 로컬 코드로 같은 에이전트를 호출합니다.",
      "deliverable": "본인 배포 · 공통 에이전트 · 공격 시험 기록 · 본인 에이전트와 로컬 호출 결과",
      "icon": "foundry",
      "mark": "foundry",
      "art": "./assets/portal/art/art_1231.webp",
      "theme": {
        "c1": "#2563EB",
        "c2": "#0EA5E9",
        "c3": "#818CF8",
        "rgb1": [
          37,
          99,
          235
        ],
        "rgb2": [
          14,
          165,
          233
        ],
        "rgb3": [
          129,
          140,
          248
        ],
        "deep": "#0D1B38",
        "beam": "#2563EB"
      },
      "chips": [
        [
          "foundry",
          "Microsoft Foundry"
        ],
        [
          "foundry_models",
          "Foundry Models"
        ],
        [
          "azure_openai",
          "Responses API"
        ],
        [
          "vscode",
          "SDK 2.x"
        ],
        [
          "shield",
          "Entra ID RBAC"
        ]
      ],
      "metrics": [
        {
          "k": "에이전트 모델",
          "v": "gpt-5.6-luna",
          "pct": 100,
          "sub": "전원 같은 모델로 지시문 효과 비교"
        },
        {
          "k": "본인 배포 TPM",
          "v": "30,000",
          "pct": 100,
          "sub": "gpt-5.6-luna 30,000, 각자 1개 배포"
        }
      ],
      "status": "ready",
      "url": "./sessions/1231/",
      "slidesCount": 41,
      "filesCount": 9,
      "modules": [
        {
          "id": "00",
          "label": "시작하기",
          "time": "09:30~09:40",
          "startIdx": 0,
          "count": 3
        },
        {
          "id": "01",
          "label": "프로젝트 만들기",
          "time": "09:40~10:10",
          "startIdx": 3,
          "count": 4
        },
        {
          "id": "02",
          "label": "모델 배포와 비교",
          "time": "10:10~11:20",
          "startIdx": 7,
          "count": 7
        },
        {
          "id": "03",
          "label": "에이전트 만들기",
          "time": "11:20~12:30",
          "startIdx": 14,
          "count": 5
        },
        {
          "id": "04",
          "label": "지시문 시험과 공격",
          "time": "13:30~14:20",
          "startIdx": 19,
          "count": 3
        },
        {
          "id": "05",
          "label": "다듬기, 파일 검색, 가드레일",
          "time": "14:20~15:40",
          "startIdx": 22,
          "count": 6
        },
        {
          "id": "06",
          "label": "로컬 호출과 추적",
          "time": "15:40~16:40",
          "startIdx": 28,
          "count": 5
        },
        {
          "id": "07",
          "label": "본인 에이전트 완성",
          "time": "16:40~18:10",
          "startIdx": 33,
          "count": 4
        },
        {
          "id": "08",
          "label": "마무리, 비용, 삭제",
          "time": "18:10~18:30",
          "startIdx": 37,
          "count": 4
        }
      ]
    },
    "0104": {
      "id": "0104",
      "num": "04.",
      "shortDate": "01.04",
      "fullDate": "2027.01.04 (월)",
      "time": "09:30~18:30",
      "title": "Azure AI Search 기반 RAG 아키텍처 구현",
      "shortTitle": "Azure AI Search · RAG 아키텍처",
      "tagline": "챗봇이 틀리는 장면에서 기술을 하나씩 배웁니다",
      "summary": "매 시간 챗봇이 실제로 틀리는 장면 하나로 시작해 RAG, 임베딩, 청킹, Document Intelligence, 하이브리드 검색, 지식 나누기, 질문 고쳐 쓰기로 고칩니다. 마지막 시간에는 혼자 처음부터 챗봇 하나를 만들어 링크로 나눕니다. 코드는 쓰지 않습니다.",
      "deliverable": "근거를 대는 챗봇 · 이름표를 단 규정집 · 혼자 만든 챗봇과 공유 링크",
      "icon": "azure_openai",
      "mark": "rag_search",
      "art": "./assets/portal/art/art_0104.webp",
      "chips": [
        [
          "azure_openai",
          "Azure AI Search"
        ],
        [
          "foundry",
          "Foundry IQ"
        ],
        [
          "azure_openai",
          "Document Intelligence"
        ],
        [
          "shield",
          "출처 인용"
        ]
      ],
      "metrics": [
        {
          "k": "쓰는 코드",
          "v": "0줄",
          "pct": 100,
          "sub": "포털에서 누르고 문서를 넣어 만듭니다"
        },
        {
          "k": "배우는 기술",
          "v": "7가지",
          "pct": 100,
          "sub": "한 시간에 하나씩, 틀리는 장면에서 시작합니다"
        }
      ],
      "status": "planned",
      "url": "./sessions/0104/",
      "slidesCount": 86,
      "filesCount": 3,
      "modules": [
        {
          "id": "00",
          "label": "시작",
          "time": "들어오면서",
          "startIdx": 0,
          "count": 3
        },
        {
          "id": "01",
          "label": "RAG와 출처 인용",
          "time": "문서를 펴고 답하기",
          "startIdx": 3,
          "count": 11
        },
        {
          "id": "02",
          "label": "임베딩과 인덱스",
          "time": "뜻으로 찾기",
          "startIdx": 14,
          "count": 10
        },
        {
          "id": "03",
          "label": "청킹",
          "time": "조각과 이름표",
          "startIdx": 24,
          "count": 11
        },
        {
          "id": "04",
          "label": "Document Intelligence",
          "time": "사진을 글자로",
          "startIdx": 35,
          "count": 11
        },
        {
          "id": "05",
          "label": "하이브리드 검색과 시맨틱 랭커",
          "time": "섞고, 다시 줄 세우기",
          "startIdx": 46,
          "count": 10
        },
        {
          "id": "06",
          "label": "지식 나누기",
          "time": "누가 볼 문서인가",
          "startIdx": 56,
          "count": 10
        },
        {
          "id": "07",
          "label": "질문 고쳐 쓰기와 답 설계",
          "time": "찾으러 가게 만들기",
          "startIdx": 66,
          "count": 11
        },
        {
          "id": "08",
          "label": "RAG 한 바퀴",
          "time": "혼자 처음부터",
          "startIdx": 77,
          "count": 9
        }
      ]
    },
    "0105": {
      "id": "0105",
      "num": "05.",
      "shortDate": "01.05",
      "fullDate": "2027.01.05 (화)",
      "time": "09:30~18:30",
      "title": "Microsoft Foundry Agent Service AI 에이전트 개발",
      "shortTitle": "Foundry 에이전트 · MCP",
      "tagline": "에이전트에게 도구를 쥐여주고 승인 경계를 세운다",
      "summary": "2027-03-31 은퇴하는 Classic 세대를 넘어 최신 Prompt Agent와 Toolbox 기준으로 Function Calling, File Search, Code Interpreter, OpenAPI, 원격 MCP 승인 흐름과 멀티 에이전트 체인을 구현합니다.",
      "deliverable": "Foundry Toolbox · MCP 승인 연동 · 작성-검토 Sequential 업무 처리 에이전트",
      "icon": "foundry_agent",
      "mark": "foundry_agent",
      "art": "./assets/portal/art/art_0105.webp",
      "theme": {
        "c1": "#0D9488",
        "c2": "#0EA5E9",
        "c3": "#2DD4BF",
        "rgb1": [
          13,
          148,
          136
        ],
        "rgb2": [
          14,
          165,
          233
        ],
        "rgb3": [
          45,
          212,
          191
        ],
        "deep": "#092228",
        "beam": "#14B8A6"
      },
      "chips": [
        [
          "foundry_agent",
          "Foundry Agent Service"
        ],
        [
          "foundry",
          "Foundry Toolbox"
        ],
        [
          "cpu",
          "Code Interpreter"
        ],
        [
          "branch",
          "Agent Framework"
        ],
        [
          "shield",
          "MCP & HITL"
        ]
      ],
      "metrics": [
        {
          "k": "통합 도구 연결 계층",
          "v": "5 Tooling",
          "pct": 92,
          "sub": "Function · File Search · Code · OpenAPI · MCP"
        },
        {
          "k": "부작용 차단 통제율",
          "v": "HITL Gate",
          "pct": 100,
          "sub": "allowed_tools 최소 노출 + require_approval"
        }
      ],
      "status": "planned",
      "url": "./sessions/0105/",
      "slidesCount": 28,
      "filesCount": 9,
      "modules": [
        {
          "id": "",
          "label": "시작하기",
          "time": "09:30",
          "startIdx": 0,
          "count": 4
        },
        {
          "id": "",
          "label": "에이전트 지형 · 도구 지도",
          "time": "09:30~10:30",
          "startIdx": 4,
          "count": 4
        },
        {
          "id": "",
          "label": "Function Calling · 루프",
          "time": "10:30~11:30",
          "startIdx": 8,
          "count": 3
        },
        {
          "id": "",
          "label": "File Search · Code Interpreter",
          "time": "11:30~13:00",
          "startIdx": 11,
          "count": 4
        },
        {
          "id": "",
          "label": "OpenAPI Tool · 연결",
          "time": "14:00~15:00",
          "startIdx": 15,
          "count": 3
        },
        {
          "id": "",
          "label": "MCP · HITL 승인 경계",
          "time": "15:00~16:00",
          "startIdx": 18,
          "count": 3
        },
        {
          "id": "",
          "label": "Agent Framework · 누적 실습",
          "time": "16:00~17:50",
          "startIdx": 21,
          "count": 4
        },
        {
          "id": "",
          "label": "운영 점검 · 회고",
          "time": "17:50~18:30",
          "startIdx": 25,
          "count": 3
        }
      ]
    },
    "0106": {
      "id": "0106",
      "num": "06.",
      "shortDate": "01.06",
      "fullDate": "2027.01.06 (수)",
      "time": "09:30~18:30",
      "title": "Azure AI 배포 · 운영 · 품질 관리",
      "shortTitle": "Azure 배포 · 운영 · 품질",
      "tagline": "관측 · 오류 분석 · 평가 게이트 · 다층 방어 · 버전 고정 릴리스로 신뢰를 증명한다",
      "summary": "공용 하버소프트웨어 에이전트를 대상으로 추적·모니터링 읽기, AI slop 오류 분석, 골든셋 평가 게이트, 가드레일과 앱 계층 다층 방어, 안정 엔드포인트 버전 고정·롤백, 토큰 비용 추정과 1페이지 운영 기록까지 완주합니다.",
      "deliverable": "오류 분석 · 골든셋 평가 게이트 · 다층 방어 · 버전 고정 릴리스 검증 & 1페이지 운영 기록",
      "icon": "azure_monitor",
      "mark": "azure_monitor",
      "art": "./assets/portal/art/art_0106.webp",
      "theme": {
        "c1": "#1D4ED8",
        "c2": "#3B82F6",
        "c3": "#F59E0B",
        "rgb1": [
          29,
          78,
          216
        ],
        "rgb2": [
          59,
          130,
          246
        ],
        "rgb3": [
          245,
          158,
          11
        ],
        "deep": "#101829",
        "beam": "#D97706"
      },
      "chips": [
        [
          "app_insights",
          "Tracing · Monitor"
        ],
        [
          "foundry",
          "AI slop · 오류 분석"
        ],
        [
          "check",
          "골든셋 Eval Gate"
        ],
        [
          "shield",
          "다층 방어 · 가드레일"
        ],
        [
          "azure_app",
          "버전 고정 · 롤백"
        ]
      ],
      "metrics": [
        {
          "k": "골든셋 릴리스 게이트",
          "v": "85%+ · 공격 100%",
          "pct": 92,
          "sub": "전체 통과율 85% 이상 · 공격 문항 100% · 호출 오류 0건"
        },
        {
          "k": "운영 관측 SLO 경계",
          "v": "95% · 10s",
          "pct": 95,
          "sub": "실행 성공률 95% 이상 · P95 지연 10초 이하 · 버전 고정 롤백"
        }
      ],
      "status": "planned",
      "url": "./sessions/0106/",
      "slidesCount": 27,
      "filesCount": 14,
      "modules": [
        {
          "id": "",
          "label": "시작하기",
          "time": "09:30~09:50",
          "startIdx": 0,
          "count": 3
        },
        {
          "id": "",
          "label": "운영 기록 읽기 · 추적과 모니터링",
          "time": "09:50~10:50",
          "startIdx": 3,
          "count": 4
        },
        {
          "id": "",
          "label": "나쁜 답 정의하기 · 품질 기준과 AI slop",
          "time": "10:50~12:30",
          "startIdx": 7,
          "count": 4
        },
        {
          "id": "",
          "label": "반복 측정하기 · 골든셋과 평가 게이트",
          "time": "13:30~14:50",
          "startIdx": 11,
          "count": 4
        },
        {
          "id": "",
          "label": "공격과 방어 · 가드레일과 레드팀",
          "time": "14:50~16:00",
          "startIdx": 15,
          "count": 4
        },
        {
          "id": "",
          "label": "내보내기와 되돌리기 · 버전 고정 릴리스",
          "time": "16:10~17:20",
          "startIdx": 19,
          "count": 4
        },
        {
          "id": "",
          "label": "비용과 운영 기록, 마무리",
          "time": "17:20~18:30",
          "startIdx": 23,
          "count": 4
        }
      ]
    },
    "0107": {
      "id": "0107",
      "num": "07.",
      "shortDate": "01.07",
      "fullDate": "2027.01.07 (목)",
      "time": "09:30~18:30",
      "title": "SI·컨설팅 프로젝트 수행 절차와 제안 실무",
      "shortTitle": "SI·컨설팅 프로젝트 수행 절차",
      "tagline": "하나를 정하면 금액과 날짜가 같이 움직입니다",
      "summary": "고객의 부탁을 받아 안 적힌 것을 묻고, 견적 계산기를 만들고, 며칠 버틸 수 있는지 세고, 40일 안에 끝나는 일정을 짭니다. 오후에는 고객 자료로 돌아가는 화면과 직접 잰 숫자의 제안서를 만들고, 변경 요청을 합의서로 남깁니다. 마지막 시간에는 처음 보는 회사에 혼자 한 장을 제안합니다.",
      "deliverable": "질의서와 전제 · 견적 계산기 · 예산안 · 일정표 · 시제품 · 제안서 · 변경 합의서",
      "icon": "foundry_models",
      "mark": "finetune",
      "art": "./assets/portal/art/art_0107.webp",
      "chips": [
        [
          "check",
          "질의와 전제"
        ],
        [
          "foundry",
          "견적과 예산안"
        ],
        [
          "branch",
          "WBS와 주공정"
        ],
        [
          "azure_openai",
          "시제품과 제안서"
        ]
      ],
      "metrics": [
        {
          "k": "직접 만져 보는 판",
          "v": "5개",
          "pct": 100,
          "sub": "누르면 금액과 날짜가 바로 바뀝니다"
        },
        {
          "k": "손에 남는 것",
          "v": "8개",
          "pct": 100,
          "sub": "한 시간에 하나씩, 프로젝트에서 그대로 씁니다"
        }
      ],
      "status": "planned",
      "url": "./sessions/0107/",
      "slidesCount": 83,
      "filesCount": 3,
      "modules": [
        {
          "id": "00",
          "label": "시작",
          "time": "들어오면서",
          "startIdx": 0,
          "count": 3
        },
        {
          "id": "01",
          "label": "질의",
          "time": "안 적힌 것 묻기",
          "startIdx": 3,
          "count": 11
        },
        {
          "id": "02",
          "label": "견적",
          "time": "9,000만 원 안에 넣기",
          "startIdx": 14,
          "count": 10
        },
        {
          "id": "03",
          "label": "예산안",
          "time": "얼마가 남나",
          "startIdx": 24,
          "count": 10
        },
        {
          "id": "04",
          "label": "WBS와 주공정",
          "time": "40일 안에 끝내기",
          "startIdx": 34,
          "count": 11
        },
        {
          "id": "05",
          "label": "시제품",
          "time": "고객 자료로 돌아가는 화면",
          "startIdx": 45,
          "count": 10
        },
        {
          "id": "06",
          "label": "제안서",
          "time": "잰 숫자로 약속하기",
          "startIdx": 55,
          "count": 9
        },
        {
          "id": "07",
          "label": "변경 요청",
          "time": "9,000만 원 그대로 지키기",
          "startIdx": 64,
          "count": 11
        },
        {
          "id": "08",
          "label": "약식 제안서",
          "time": "처음 보는 회사에 한 장",
          "startIdx": 75,
          "count": 8
        }
      ]
    },
    "0108": {
      "id": "0108",
      "num": "08.",
      "shortDate": "01.08",
      "fullDate": "2027.01.08 (금)",
      "time": "09:30~18:30",
      "title": "AI 시대의 명세와 Software Factory",
      "shortTitle": "명세 · Software Factory",
      "tagline": "코드는 싸졌다, 명세와 검증이 일이 된다",
      "summary": "1/6 운영·품질 기록을 이어받아 Pickle AI 공개 사례로 조사(리버스·타사), PRD·ADR·BDD, Software Factory, AI Slop 리뷰 게이트, 데이터 관리까지 완주하고 팀 프로젝트 저장소에 바로 이식합니다.",
      "deliverable": "조사 보고서 · PRD · ADR · BDD 시나리오 · 3단 티켓 · AI Slop 리뷰 체크리스트 · 데이터 대장",
      "icon": "copilot",
      "mark": "copilot",
      "art": "./assets/portal/art/art_0108.webp",
      "theme": {
        "c1": "#EA580C",
        "c2": "#F97316",
        "c3": "#EC4899",
        "rgb1": [
          234,
          88,
          12
        ],
        "rgb2": [
          249,
          115,
          22
        ],
        "rgb3": [
          236,
          72,
          153
        ],
        "deep": "#261009",
        "beam": "#EA580C"
      },
      "chips": [
        [
          "vscode",
          "리버스 · 타사 조사"
        ],
        [
          "check",
          "PRD · ADR · BDD"
        ],
        [
          "copilot",
          "Software Factory"
        ],
        [
          "shield",
          "AI Slop · 리뷰 게이트"
        ],
        [
          "foundry",
          "데이터 · 평가셋 대장"
        ]
      ],
      "metrics": [
        {
          "k": "명세 · 팩토리 템플릿",
          "v": "7 Templates",
          "pct": 100,
          "sub": "조사 · PRD · ADR · BDD · 티켓 · 리뷰 · 데이터 대장"
        },
        {
          "k": "오프라인 게이트 검증",
          "v": "6 Tests",
          "pct": 100,
          "sub": "PRD · ADR · BDD · 대장 · 승인 가드 자동 검증"
        }
      ],
      "status": "planned",
      "url": "./sessions/0108/",
      "slidesCount": 34,
      "filesCount": 8,
      "modules": [
        {
          "id": "00",
          "label": "시작하기",
          "time": "09:30~09:50",
          "startIdx": 0,
          "count": 4
        },
        {
          "id": "01",
          "label": "조사 · 리버스 엔지니어링과 타사 조사",
          "time": "09:50~10:50",
          "startIdx": 4,
          "count": 4
        },
        {
          "id": "02",
          "label": "AI와 함께 쓰는 PRD",
          "time": "10:50~12:30",
          "startIdx": 8,
          "count": 4
        },
        {
          "id": "03",
          "label": "ADR · 결정과 이유를 남기기",
          "time": "13:30~14:20",
          "startIdx": 12,
          "count": 3
        },
        {
          "id": "04",
          "label": "BDD · 요구를 실행 가능한 시나리오로",
          "time": "14:20~15:20",
          "startIdx": 15,
          "count": 4
        },
        {
          "id": "05",
          "label": "작업 분해와 Software Factory",
          "time": "15:20~16:30",
          "startIdx": 19,
          "count": 4
        },
        {
          "id": "06",
          "label": "AI Slop 판별과 리뷰 게이트",
          "time": "16:30~17:20",
          "startIdx": 23,
          "count": 4
        },
        {
          "id": "07",
          "label": "데이터 · 평가셋 관리",
          "time": "17:20~18:00",
          "startIdx": 27,
          "count": 3
        },
        {
          "id": "08",
          "label": "팀 킥오프와 정리",
          "time": "18:00~18:30",
          "startIdx": 30,
          "count": 4
        }
      ]
    }
  }
};

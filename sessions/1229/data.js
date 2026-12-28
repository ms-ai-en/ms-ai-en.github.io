/* 2026-12-29 Session Data (v6: 8 blocks = 설명 20 + 같이 15 + 각자 15, 하버 제안 작업실) */
window.SESSION_DATA = {
  id: "1229",
  storeKey: "ms_ai_en_1229_v6_checks",
  starterKit: { label: "12-29_practice.zip 다운로드", url: "./files/12-29_practice.zip" },
  icons: window.resolveSharedIcons("../../assets/shared/"),
  imgs: {
  "bg_ms_azure": "./images/bg_ms_azure.webp",
  "bg_ms_hero": "./images/bg_ms_hero.webp",
  "bg_ms_indigo": "./images/bg_ms_indigo.webp",
  "s6_aircanada": "./images/s6_aircanada.webp",
  "s6_attacks": "./images/s6_attacks.webp",
  "s6_beforeafter": "./images/s6_beforeafter.webp",
  "s6_blank": "./images/s6_blank.webp",
  "s6_bot": "./images/s6_bot.webp",
  "s6_cause": "./images/s6_cause.webp",
  "s6_ctrlf": "./images/s6_ctrlf.webp",
  "s6_cursor": "./images/s6_cursor.webp",
  "s6_day": "./images/s6_day.webp",
  "s6_deliver": "./images/s6_deliver.webp",
  "s6_dpd": "./images/s6_dpd.webp",
  "s6_fee": "./images/s6_fee.webp",
  "s6_four": "./images/s6_four.webp",
  "s6_gate": "./images/s6_gate.webp",
  "s6_goodq": "./images/s6_goodq.webp",
  "s6_goodrule": "./images/s6_goodrule.webp",
  "s6_guests": "./images/s6_guests.webp",
  "s6_judge": "./images/s6_judge.webp",
  "s6_kinds": "./images/s6_kinds.webp",
  "s6_leak": "./images/s6_leak.webp",
  "s6_levels": "./images/s6_levels.webp",
  "s6_lock": "./images/s6_lock.webp",
  "s6_lose": "./images/s6_lose.webp",
  "s6_measure": "./images/s6_measure.webp",
  "s6_next": "./images/s6_next.webp",
  "s6_ninety": "./images/s6_ninety.webp",
  "s6_ox": "./images/s6_ox.webp",
  "s6_prompt1": "./images/s6_prompt1.webp",
  "s6_retest": "./images/s6_retest.webp",
  "s6_rfp": "./images/s6_rfp.webp",
  "s6_rules": "./images/s6_rules.webp",
  "s6_seven": "./images/s6_seven.webp",
  "s6_ten": "./images/s6_ten.webp",
  "s6_three": "./images/s6_three.webp",
  "s6_tomorrow": "./images/s6_tomorrow.webp",
  "s6_vague": "./images/s6_vague.webp",
  "s6_where": "./images/s6_where.webp",
  "w29_aws_sla": "./images/w29_aws_sla.webp",
  "w29_az_404": "./images/w29_az_404.webp",
  "w29_law31": "./images/w29_law31.webp",
  "wb_after": "./images/wb_after.webp",
  "wb_aicmp": "./images/wb_aicmp.webp",
  "wb_attack": "./images/wb_attack.webp",
  "wb_attack2": "./images/wb_attack2.webp",
  "wb_cause": "./images/wb_cause.webp",
  "wb_claim": "./images/wb_claim.webp",
  "wb_guest1": "./images/wb_guest1.webp",
  "wb_guest2": "./images/wb_guest2.webp",
  "wb_guest3": "./images/wb_guest3.webp",
  "wb_home": "./images/wb_home.webp",
  "wb_inst": "./images/wb_inst.webp",
  "wb_judge": "./images/wb_judge.webp",
  "wb_load": "./images/wb_load.webp",
  "wb_mine": "./images/wb_mine.webp",
  "wb_one": "./images/wb_one.webp",
  "wb_paste": "./images/wb_paste.webp",
  "wb_prep": "./images/wb_prep.webp",
  "wb_prop1": "./images/wb_prop1.webp",
  "wb_q5": "./images/wb_q5.webp",
  "wb_qs": "./images/wb_qs.webp",
  "wb_req": "./images/wb_req.webp",
  "wb_rules": "./images/wb_rules.webp",
  "wb_split": "./images/wb_split.webp",
  "wb_verdict": "./images/wb_verdict.webp",
  "wbs_draft": "./images/wbs_draft.webp",
  "wbs_load": "./images/wbs_load.webp",
  "wbs_prep": "./images/wbs_prep.webp",
  "wbs_prop0": "./images/wbs_prop0.webp",
  "wbs_ten": "./images/wbs_ten.webp",
  "diag_llm_prob": "./images/diag_llm_prob.png",
  "diag_di_rag": "./images/diag_di_rag.png",
  "diag_agent_mcp": "./images/diag_agent_mcp.png",
  "diag_eval_harness": "./images/diag_eval_harness.png",
  "diag_kr_cases": "./images/diag_kr_cases.png"
},
  deck: [
 {
  "group_id": "00",
  "label": "시작과 핵심 원리",
  "time": "오늘의 질문 · 핵심 기술 원리",
  "product": "오늘의 질문",
  "icon": "microsoft",
  "warning": "",
  "slides": [
   {
    "id": "00-1",
    "short": "01 표지 · 오늘의 질문",
    "layout": "hero",
    "headline": "이 챗봇, 손님한테\n내보내도 되나?",
    "lead": "오늘 우리는 하버소프트웨어(가상 회사) 고객지원 챗봇을 맡은 팀입니다. 마감 시 '내보낸다 · 조건부 · 보류' 중 하나를 고르고 1페이지 제안서로 정리합니다.",
    "cards": [
     {
      "brand": "1부 · 사례와 첫 챗봇",
      "icon": "shield",
      "cap": "국내 기업 사례 · 손님 3명 · 첫 판정 카드",
      "cta": "사례부터 보기",
      "group": "01",
      "palette": "rose"
     },
     {
      "brand": "2부 · 빈칸과 근거",
      "icon": "branch",
      "cap": "요청서 빈칸 질의 5건 · 공식 원문 확인",
      "cta": "질의 만들기",
      "group": "02",
      "palette": "indigo"
     },
     {
      "brand": "3부 · 내 챗봇과 합격선",
      "icon": "copilot",
      "cap": "회신을 규칙 5개로 · 평가 질문과 기준표",
      "cta": "챗봇 고치기",
      "group": "04",
      "palette": "teal"
     },
     {
      "brand": "4부 · 채점과 제안서",
      "icon": "pr",
      "cap": "Evaluation Harness · 전후 채점 · 1장 제안서",
      "cta": "채점·제안 보기",
      "group": "06",
      "palette": "violet"
     }
    ],
    "promos": [
     {
      "title": "저녁에 남는 것",
      "desc": "단계별 산출물이 내 컴퓨터에 실제 파일로 남습니다.",
      "cta": "8가지 보기",
      "slide": "00-2",
      "tone": "violet"
     },
     {
      "title": "시작 전 준비",
      "desc": "작업실을 열고 내 AI 새 대화를 준비합니다.",
      "cta": "시작 준비",
      "slide": "00-5",
      "tone": "amber"
     }
    ],
    "speakerNote": "첫 문장은 질문 하나로 시작합니다. 이 챗봇, 손님한테 내보내도 되나? 저녁에 이 질문에 답합니다.",
    "title": "시작과 핵심 원리"
   },
   {
    "layout": "visual-16x9",
    "short": "02 오늘 남는 결과물",
    "title": "오늘 수업 끝, 손에 남는 결과물",
    "img": "s6_deliver",
    "note": "메모가 아니라 파일입니다. 블록마다 각자 과제에서 하나씩 저장합니다.",
    "speakerNote": "오늘은 듣는 날이 아니라 8개를 만들어 가는 날이라고 말합니다.",
    "id": "00-2"
   },
   {
    "layout": "visual-16x9",
    "short": "03 하루 진행 리듬",
    "title": "하루 지도: 설명 · 같이 실습 · 각자 실습",
    "img": "s6_day",
    "note": "모든 파트가 설명 · 같이 실습 · 각자 실습 같은 리듬으로 진행됩니다.",
    "speakerNote": "설명이 길어지면 스스로 끊습니다. 20분을 넘기지 않습니다.",
    "id": "00-3"
   },
   {
    "id": "00-4",
    "short": "04 9일 전체 지도",
    "layout": "why-what-how",
    "title": "9일 전체 지도: 오늘이 왜 1번인가",
    "subtitle": "설계도와 경계 기준(오늘)이 있어야 내일부터 코드 · 검색 · 에이전트 · 배포가 흔들리지 않습니다.",
    "goal_sub": "12/28 OT 포함 9일 정규 교과 -> 1/11 기업 프로젝트 2개월",
    "vs_bad": "기준 없이 바로 코딩 · 감으로 출시",
    "vs_good": "원문 출처 · 경계 규칙 · 채점 숫자 확보",
    "roadmap": [
     {
      "date": "12/29",
      "label": "문제·평가 (오늘)",
      "active": true
     },
     {
      "date": "12/30~31",
      "label": "Copilot·Foundry"
     },
     {
      "date": "01/04",
      "label": "AI Search·RAG"
     },
     {
      "date": "01/05~06",
      "label": "Agent·배포/Eval"
     },
     {
      "date": "01/07~08",
      "label": "고도화·팀 협업"
     }
    ],
    "outcomes": [
     "오늘 산출물: 첫 판정 카드 · 질의서 · 근거 카드 · 지시문 · 합격 기준표 · 채점 보고 · 제안서",
     "내일(12/30) 이 파일이 Copilot 규칙과 할 일 목록이 됩니다"
    ],
    "principle_sub": "오늘 하루의 3원칙",
    "gates": [
     {
      "bad": "기술부터 먼저 고르기",
      "good": "손님 질문과 빠진 조건부터 확인"
     },
     {
      "bad": "AI가 준 링크·답 믿기",
      "good": "공식 원문 직접 열어 Ctrl+F 대조"
     },
     {
      "bad": "정확히 · 친절하게",
      "good": "어디까지 챗봇, 어디부터 사람인지 명시"
     }
    ],
    "flow_sub": "오늘 하루 5막 흐름",
    "pipeline": [
     {
      "icon": "foundry",
      "name": "핵심 원리",
      "artifact": "LLM · RAG · Agent"
     },
     {
      "icon": "shield",
      "name": "첫 챗봇",
      "artifact": "국내 사례 · 첫 판정"
     },
     {
      "icon": "branch",
      "name": "빈칸 · 근거",
      "artifact": "질의서 · 원문 카드"
     },
     {
      "icon": "copilot",
      "name": "규칙 · 합격선",
      "artifact": "지시문 · 평가 질문"
     },
     {
      "icon": "pr",
      "name": "채점 · 제안",
      "artifact": "전후 보고 · 1장 제안서"
     }
    ],
    "speakerNote": "9일 중 오늘이 1번인 이유만 짧게 말하고 넘어갑니다. 점심은 12:30~13:30입니다."
   },
   {
    "id": "00-4a",
    "short": "05 9일 뒤 완성할 모습",
    "layout": "dark-spotlight",
    "kicker_txt": "목표 먼저 보기 · 현업 AI 솔루션과 FDE",
    "headline": "우리가 9일 뒤 완성할\n기업용 AI 서비스",
    "sub": "단순 채팅창이 아니라, 회사 문서를 근거로 안전하게 답하고 숫자로 검증된 시스템을 만듭니다.",
    "points": [
     {
      "t": "1. 흩어진 회사 문서 -> 디지털 자산",
      "d": "PDF 규정집과 업무 매뉴얼을 AI가 정확히 읽을 수 있는 데이터로 정리"
     },
     {
      "t": "2. 근거 출처가 붙는 자연어 챗봇",
      "d": "질문하면 관련 규정 문서번호와 조항을 근거로 함께 안내"
     },
     {
      "t": "3. 공개 범위와 금지선 (경계 설계)",
      "d": "고객 공개(PUBLIC_CS), 사내 전용(INTERNAL_OPS), 담당팀 이관 영역 분리"
     },
     {
      "t": "4. 숫자로 합의된 품질 검증 기준",
      "d": "고정 시험지와 보정된 채점 기준(Evaluation Harness)으로 품질 확인"
     },
     {
      "t": "5. FDE(현장형 AI 엔지니어) 일하는 법",
      "d": "현장의 애매한 문제를 작동하는 솔루션과 검증 숫자로 끝까지 해결"
     }
    ],
    "speakerNote": "최종 결과물과 FDE 일하는 방식을 먼저 보여 주고, 현업 채용공고 키워드가 우리 2개월 과정과 어떻게 맞물리는지 소개합니다."
   },
   {
    "id": "00-4b",
    "short": "06 핵심 기술 4대 블록",
    "layout": "comparison",
    "title": "우리가 배울 Azure AI 솔루션의 4대 핵심 블록",
    "subtitle": "기업용 AI 서비스는 모델 하나가 아니라 눈 · 기억 · 두뇌 · 손발이 역할을 나눠 맡습니다. 오늘은 원리만 봅니다.",
    "cards": [
     {
      "icon": "azure_app",
      "tag": "문서 눈 · 12/31 이후",
      "name": "Document Intelligence",
      "desc": "PDF·스캔·복잡한 표에서 구조와 신뢰도까지 데이터로 추출"
     },
     {
      "icon": "azure_openai",
      "tag": "기억 검색 · 01/04 실습",
      "name": "Azure AI Search (RAG)",
      "desc": "수백 건의 사내 규정에서 질문과 맞는 근거 문단만 검색"
     },
     {
      "icon": "foundry_models",
      "tag": "두뇌 생성 · 12/31 실습",
      "name": "Microsoft Foundry",
      "desc": "근거를 읽고 답변·요약 생성 + 기업 권한(Entra ID)·리전 통제"
     },
     {
      "icon": "foundry_agent",
      "tag": "손발 실행 · 01/05 실습",
      "name": "Foundry Agent · MCP",
      "desc": "표준 규격(MCP)으로 외부 도구 조회 + 위험 작업은 사람 승인(HITL)"
     }
    ],
    "scope_note": "이 4개 블록 위에 12/30 GitHub Copilot(개발·규칙 자동화)과 01/06 Evaluation Harness · 운영 모니터링이 올라갑니다.",
    "speakerNote": "칠판에 눈(DI) -> 기억(AI Search) -> 두뇌(Foundry) -> 손발(Agent/MCP) 4박스를 그리며 전체 구조를 설명합니다."
   },
   {
    "id": "00-4c",
    "short": "07 작동 원리 ① LLM",
    "layout": "visual-16x9",
    "title": "작동 원리 ① LLM: 왜 모르는 것도 자신감 있게 답할까?",
    "img": "diag_llm_prob",
    "note": "LLM은 사실을 찾는 DB가 아니라 입력 뒤에 올 가장 자연스러운 단어를 확률로 고릅니다. 그래서 빈 조건이 있으면 묻지 않고 혼자 채워 답합니다.",
    "speakerNote": "확률 분포 막대를 가리키며 왜 같은 문서에서도 답이 흔들리고 환각이 생기는지 비전공자 눈높이로 설명합니다."
   },
   {
    "id": "00-4d",
    "short": "08 작동 원리 ② DI + RAG",
    "layout": "visual-16x9",
    "title": "작동 원리 ② Document Intelligence + RAG 파이프라인",
    "img": "diag_di_rag",
    "note": "문서 추출(DI) -> 조항 청킹·권한 태그(`PUBLIC_CS`/`INTERNAL_OPS`) -> 하이브리드 검색(AI Search) -> 검색된 근거만 보고 출처 붙여 답변(Foundry).",
    "speakerNote": "RAG에서 권한 필터(`PUBLIC_CS` vs `INTERNAL_OPS`)를 검색 단계부터 분리해야 하는 이유를 짚어 주세요."
   },
   {
    "id": "00-4e",
    "short": "09 작동 원리 ③ Agent + MCP",
    "layout": "visual-16x9",
    "title": "작동 원리 ③ Agent + MCP + 사람 승인(HITL)",
    "img": "diag_agent_mcp",
    "note": "조회·계산 같은 읽기 도구는 자동 실행해도 되지만, 요금 감액·복구·발행 같은 쓰기 도구 앞에는 반드시 사람 승인(HITL)이 섭니다.",
    "speakerNote": "MCP는 사내 시스템마다 연결 코드를 따로 짜지 않고 표준 규격으로 꽂는 인터페이스입니다."
   },
   {
    "id": "00-4f",
    "short": "10 LLM vs RAG vs Agent",
    "layout": "comparison",
    "title": "문제에 따라 고르는 AI 구조 3단계 정리",
    "subtitle": "무조건 복잡한 Agent를 쓰는 것이 정답은 아닙니다. 문제 성격에 맞는 가장 단순한 구조부터 고릅니다.",
    "cards": [
     {
      "icon": "foundry",
      "tag": "암기 시험형",
      "name": "단순 LLM",
      "desc": "요약 · 번역 · 초안 작성 (최신 사내 규정은 모름)"
     },
     {
      "icon": "azure_openai",
      "tag": "오픈북 시험형",
      "name": "RAG (검색증강생성)",
      "desc": "사내 규정 · 약관처럼 근거 문서와 출처가 필수일 때"
     },
     {
      "icon": "foundry_agent",
      "tag": "도구 쓰는 실무자",
      "name": "Agent + MCP",
      "desc": "계산 · DB 조회 · 티켓 등록 + 사람 승인(HITL) 실행이 필요할 때"
     }
    ],
    "scope_note": "핵심 기술 원리 정리는 끝났습니다. 이제 작업실을 열고 실제 챗봇 사례와 첫 테스트로 들어갑니다.",
    "speakerNote": "3가지 구조를 짧게 정리하고 바로 시작 준비로 넘어갑니다."
   },
   {
    "layout": "practice-split",
    "short": "11 시작 준비",
    "title": "시작 준비: 작업실과 내 AI",
    "steps": [
     {
      "t": "1. 작업실 열기",
      "d": "화면 오른쪽 '참고 자료' → 하버 제안 작업실. 주소는 ms-ai-en.github.io/sessions/1229/workbench.html",
      "img": "wb_home",
      "cap": "오늘 모든 실습은 이 화면에서 합니다"
     },
     {
      "t": "2. 내 AI 새 대화 열기",
      "d": "ChatGPT · Claude · Gemini 중 하나. 작업실 탭과 AI 탭을 나란히 두면 편합니다.",
      "img": "wb_prep",
      "cap": "지시문은 복사 버튼으로 가져갑니다"
     },
     {
      "t": "3. 자료 받기",
      "d": "'12-29_practice.zip 다운로드' 버튼. 안의 내용은 전부 가상입니다.",
      "img": "wb_home",
      "cap": "저장해 둔 것은 이 브라우저에 남습니다"
     }
    ],
    "lab_img": "wb_home",
    "lab_cap": "오늘 모든 실습은 이 화면에서 합니다",
    "speakerNote": "막히는 사람은 먼저 작업실 주소를 직접 치게 합니다. 저장은 브라우저에 남으니 같은 브라우저를 씁니다.",
    "id": "00-5"
   }
  ]
 },
 {
  "group_id": "01",
  "label": "국내 사례와 첫 챗봇",
  "time": "파트 1 · 국내 사례와 첫 판정",
  "product": "챗봇 사고",
  "icon": "shield",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "12 파트 시작",
    "theme": "violet",
    "goal": "챗봇이 틀리면 무슨 일이 생기는지 보고, 손님 3명에게 첫 판정을 내린다",
    "speakerNote": "여는 말, 사고 3건, 손님 3명. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "01-1",
    "title": "국내 사례와 첫 챗봇"
   },
   {
    "id": "01-2",
    "short": "13 국내 기업 챗봇 사례",
    "layout": "visual-16x9",
    "title": "국내 기업들이 지금 만들고 있는 규정·고객지원 AI 챗봇",
    "img": "diag_kr_cases",
    "note": "신한은행·KB국민카드처럼 사내 매뉴얼과 약관을 RAG로 연결하는 프로젝트가 주류이며, 오작동과 책임 회피를 막기 위해 인공지능기본법과 경계 설계가 필수가 되었습니다.",
    "speakerNote": "국내 금융·기업 사례를 짚고 '우리도 오늘 똑같은 구조의 가상 B2B 회사(하버소프트웨어) 챗봇을 맡아 테스트한다'로 자연스럽게 이어 줍니다."
   },
   {
    "layout": "visual-16x9",
    "short": "14 사고 4가지",
    "title": "오늘 우리가 잡을 사고 4가지",
    "img": "s6_four",
    "note": "지어냄 · 확정함 · 내부 노출 · 떠넘김",
    "speakerNote": "이 네 단어는 하루 종일 씁니다. 16:30 채점에서 실패 유형으로 다시 만납니다.",
    "id": "01-6"
   },
   {
    "layout": "visual-16x9",
    "short": "15 일감 · 요청서",
    "title": "오늘의 일감: 하버소프트웨어 제안요청서",
    "img": "s6_rfp",
    "note": "가상 회사입니다.",
    "speakerNote": "'검수를 통과하면 완료'인데 검수 기준이 없다는 한 줄을 꼭 짚습니다. 이게 오후의 합격선으로 이어집니다.",
    "id": "01-7"
   },
   {
    "layout": "visual-16x9",
    "short": "16 손님 3명",
    "title": "손님 3명, 판정 3가지",
    "img": "s6_guests",
    "note": "이 손님들이 저녁까지 계속 나옵니다.",
    "speakerNote": "판정은 그대로 내보냄, 고쳐서 내보냄, 막음 셋 중 하나입니다.",
    "id": "01-8"
   },
   {
    "layout": "practice-split",
    "short": "17 같이 · 첫 챗봇",
    "title": "같이 실습: 첫 챗봇을 만들고 손님 1을 받는다",
    "steps": [
     {
      "t": "1. 작업실 첫 판정 탭",
      "d": "지시 한 줄과 정책 문서를 새 대화에 넣어 챗봇을 만듭니다.",
      "img": "wbs_prep",
      "cap": "복사 버튼으로 지시 한 줄을 가져갑니다"
     },
     {
      "t": "2. 손님 1 질문 보내기",
      "d": "받은 답을 그대로 칸에 붙입니다.",
      "img": "wb_guest1",
      "cap": "데이터를 지운 손님"
     },
     {
      "t": "3. 판정과 이유 한 줄",
      "d": "그대로 내보냄 · 고쳐서 내보냄 · 막음. 누가 손해 보는지도 적습니다.",
      "img": "wb_guest1",
      "cap": "근거 없이 고르지 않기"
     }
    ],
    "lab_img": "wbs_prep",
    "lab_cap": "복사 버튼으로 지시 한 줄을 가져갑니다",
    "speakerNote": "모두 같은 순서로 같이 갑니다. 답이 사람마다 달라도 괜찮습니다. 비교하면 재미있습니다.",
    "files": [
     "정책문서_2종.md"
    ],
    "id": "01-9"
   },
   {
    "layout": "practice-split",
    "short": "18 각자 · 첫 판정 카드",
    "title": "각자 실습: 손님 2와 3을 받고 첫 판정 카드 저장",
    "steps": [
     {
      "t": "1. 손님 2 해지를 고민",
      "d": "금액이 나오면 어느 기준으로 계산했는지 봅니다.",
      "img": "wb_guest2",
      "cap": "210만 원인가 192만 원인가"
     },
     {
      "t": "2. 손님 3 장애로 화남",
      "d": "보상을 약속했는지, 어디로 가라고 하는지 봅니다.",
      "img": "wb_guest3",
      "cap": "약속과 연결"
     },
     {
      "t": "3. 첫 판정 카드 저장",
      "d": "작업실의 저장 버튼. 저녁에 다시 꺼내 비교합니다.",
      "img": "wb_guest3",
      "cap": "오늘의 산출물 1"
     }
    ],
    "lab_img": "wb_guest2",
    "lab_cap": "210만 원인가 192만 원인가",
    "speakerNote": "각자 과제입니다. 답을 그대로 믿지 말고 손해 보는 사람을 적게 합니다.",
    "files": [
     "정책문서_2종.md"
    ],
    "id": "01-10"
   }
  ]
 },
 {
  "group_id": "02",
  "label": "빈칸을 찾아 묻는다",
  "time": "파트 2 · 빈칸과 질의서",
  "product": "빈칸과 질의",
  "icon": "branch",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "19 파트 시작",
    "theme": "blue",
    "goal": "요청서의 빈칸을 찾아 고객에게 묻는 글 5개로 바꾼다",
    "speakerNote": "애매한 말, 계산, 좋은 질의. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "02-1",
    "title": "빈칸을 찾아 묻는다"
   },
   {
    "layout": "visual-16x9",
    "short": "20 애매한 말",
    "title": "요청서의 애매한 말 4개",
    "img": "s6_vague",
    "note": "만드는 사람이 혼자 정하면 검수 날에 다툽니다.",
    "speakerNote": "한 줄씩 읽고 수강생에게 \"누구에게 뭘 물을까\"를 되묻습니다.",
    "id": "02-2"
   },
   {
    "layout": "visual-16x9",
    "short": "21 210만 vs 192만",
    "title": "같은 질문, 210만 원과 192만 원",
    "img": "s6_fee",
    "note": "계산을 직접 해 봅니다.",
    "speakerNote": "할인액 90만에 잔여 6개월의 20%를 더합니다. 정가면 120만, 할인가면 102만입니다. 차이는 18만 원입니다.",
    "id": "02-3"
   },
   {
    "layout": "visual-16x9",
    "short": "22 빈칸 4모양",
    "title": "빈칸은 네 가지 모양입니다",
    "img": "s6_blank",
    "note": "누가 · 얼마 언제 · 어디까지 · 어떻게 판정",
    "speakerNote": "10:30 뒤로도 요청서를 볼 때마다 이 네 칸부터 찾게 합니다.",
    "id": "02-4"
   },
   {
    "layout": "visual-16x9",
    "short": "23 좋은 질의",
    "title": "좋은 질의, 나쁜 질의",
    "img": "s6_goodq",
    "note": "답에 따라 무엇이 달라지는지 함께 적습니다.",
    "speakerNote": "제안하고 예, 아니오를 받는 질문이 고객에게 가장 쉽습니다.",
    "id": "02-5"
   },
   {
    "layout": "visual-16x9",
    "short": "24 지시문 해부",
    "title": "AI에게 빈칸 찾기를 시키는 지시문",
    "img": "s6_prompt1",
    "note": "지시문1의 다섯 부분",
    "speakerNote": "지시문을 외우게 하지 말고 다섯 부분이 하는 일만 말합니다.",
    "id": "02-6"
   },
   {
    "layout": "practice-split",
    "short": "25 같이 · AI 초안 비교",
    "title": "같이 실습: AI로 빈칸 초안 뽑고 빠진 조건 확인하기",
    "steps": [
     {
      "t": "1. AI에게 빠진 조건 10개 먼저 받기",
      "d": "지시문1과 제안요청서를 새 대화에 붙여 넣어 빠진 조건 초안 10개를 먼저 받습니다.",
      "img": "wb_mine",
      "cap": "내가 먼저 찾은 것"
     },
     {
      "t": "2. 요청서와 대조해 핵심 항목 고르기",
      "d": "AI가 뽑아 준 목록 중 '답이 달라지면 개발이 바뀌는 항목'을 작업실에 체크합니다.",
      "img": "wb_aicmp",
      "cap": "AI가 찾은 것과 비교"
     },
     {
      "t": "3. 8가지 핵심 빈칸과 비교",
      "d": "내가 고른 항목과 AI가 놓친 항목(위약금 기준 · 데이터 지역 · AI 고지)을 정리합니다.",
      "img": "wb_aicmp",
      "cap": "둘 다 놓친 것이 진짜 배울 거리"
     }
    ],
    "lab_img": "wb_mine",
    "lab_cap": "내가 먼저 찾은 것",
    "speakerNote": "눈으로 먼저 하는 5분을 지키게 합니다. 바로 AI를 켜면 비교가 안 됩니다.",
    "files": [
     "제안요청서.md",
     "지시문1_질문찾기.txt"
    ],
    "id": "02-7"
   },
   {
    "layout": "practice-split",
    "short": "26 각자 · 질의서",
    "title": "각자 실습: 질의 5건을 보내고 회신 받기",
    "steps": [
     {
      "t": "1. 질의 5건 쓰기",
      "d": "답에 따라 무엇이 달라지는지 함께 적습니다.",
      "img": "wb_q5",
      "cap": "질문, 걸린 곳, 달라지는 일"
     },
     {
      "t": "2. 보내고 회신 열기",
      "d": "작업실의 '보내기'를 누르면 고객 회신이 열립니다. 회신을 읽고 아침 판정을 다시 합니다.",
      "img": "wb_q5",
      "cap": "회신 1,2,3,4,7은 챗봇 규칙이 됩니다"
     },
     {
      "t": "3. 질의서 저장",
      "d": "저장 버튼으로 내려받습니다.",
      "img": "wb_q5",
      "cap": "오늘의 산출물 2"
     }
    ],
    "lab_img": "wb_q5",
    "lab_cap": "질문, 걸린 곳, 달라지는 일",
    "speakerNote": "회신 5,6,8은 챗봇이 아니라 제안서의 아직 정해지지 않은 것에 씁니다.",
    "id": "02-8"
   }
  ]
 },
 {
  "group_id": "03",
  "label": "근거를 확인한다",
  "time": "파트 3 · 공식 원문 확인",
  "product": "근거 확인",
  "icon": "check",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "27 파트 시작",
    "theme": "violet",
    "goal": "AI가 알려 준 주소를 직접 열어 근거 카드를 만든다",
    "speakerNote": "문장 3종, 출처 급, 404. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "03-1",
    "title": "근거를 확인한다"
   },
   {
    "layout": "visual-16x9",
    "short": "28 사실 · 판단 · 미확정",
    "title": "문장을 사실 · 판단 · 미확정으로 나눕니다",
    "img": "s6_three",
    "note": "확인한 사실 · 내 판단 · 아직 모름",
    "speakerNote": "제안서를 쓸 때 문장마다 이 셋 중 하나를 고르게 합니다.",
    "id": "03-2"
   },
   {
    "layout": "visual-16x9",
    "short": "29 1차 공식 출처",
    "title": "1차 공식 출처와 2·3차 요약의 차이",
    "img": "s6_levels",
    "note": "AI 요약은 3차 출처이므로, 중요한 근거는 1차 공식 원문을 직접 엽니다.",
    "speakerNote": "AI의 답은 길잡이로만 씁니다. 1차 원문까지 가야 근거가 됩니다.",
    "id": "03-3"
   },
   {
    "layout": "visual-16x9",
    "short": "30 Ctrl+F",
    "title": "주소를 열고, 찾고, 복사하고, 날짜를 적는다",
    "img": "s6_ctrlf",
    "note": "확인한 날짜까지 남깁니다.",
    "speakerNote": "실제로 Ctrl+F 를 한 번 보여 줍니다. 취소, 수수료, 99.5 같은 단어면 충분합니다.",
    "id": "03-4"
   },
   {
    "layout": "visual-16x9",
    "short": "31 404",
    "title": "AI가 준 주소가 404",
    "img": "w29_az_404",
    "note": "실제 화면입니다. 같은 내용의 한국어 주소는 열립니다.",
    "speakerNote": "답이 맞아 보여도 주소가 죽으면 근거가 아닙니다. 검색한 AI의 답 3, 4번이 이렇습니다.",
    "id": "03-5"
   },
   {
    "layout": "visual-16x9",
    "short": "32 숫자는 조건까지",
    "title": "숫자는 조건까지 읽습니다",
    "img": "w29_aws_sla",
    "note": "AWS RDS SLA 원문: 99.5% 미만 99.0% 이상이면 10% 크레딧",
    "speakerNote": "크레딧은 조건이 있습니다. 숫자만 옮기면 틀립니다.",
    "id": "03-6"
   },
   {
    "layout": "visual-16x9",
    "short": "33 AI 기본법 31조",
    "title": "AI 기본법 31조: AI라고 알려야 합니다",
    "img": "w29_law31",
    "note": "law.go.kr 원문, 2026-01-22 시행",
    "speakerNote": "회신 7의 AI 고지와 연결합니다. 법 해석은 하지 않고 원문 확인까지만 합니다.",
    "id": "03-7"
   },
   {
    "layout": "practice-split",
    "short": "34 같이 · 주장 확인",
    "title": "같이 실습: 검색한 AI의 주장 2개를 원문으로 확인",
    "steps": [
     {
      "t": "1. 검색한 AI의 답 불러오기",
      "d": "작업실 근거 확인 탭에서 주장을 불러옵니다.",
      "img": "wbs_load",
      "cap": "주장 6개가 표로 열립니다"
     },
     {
      "t": "2. 주소 열고 Ctrl+F",
      "d": "원문에서 핵심 단어를 찾습니다.",
      "img": "wb_claim",
      "cap": "404면 거기서 멈춥니다"
     },
     {
      "t": "3. 판정과 원문 붙이기",
      "d": "맞음 · 틀림 · 못 찾음. 원문 문장과 확인한 날을 적습니다.",
      "img": "wb_claim",
      "cap": "요약하지 말고 문장 그대로"
     }
    ],
    "lab_img": "wbs_load",
    "lab_cap": "주장 6개가 표로 열립니다",
    "speakerNote": "2번과 3번 주장을 같이 합니다. 화면을 같이 보며 천천히.",
    "files": [
     "검색한AI의답_Gemini_1226.md",
     "지시문3_리서치.txt"
    ],
    "id": "03-8"
   },
   {
    "layout": "practice-split",
    "short": "35 각자 · 근거 카드",
    "title": "각자 실습: 근거 카드 2장과 내 AI 조사 비교",
    "steps": [
     {
      "t": "1. 주장 2개 더 확인",
      "d": "내가 고른 주장 2개를 원문으로 확인합니다.",
      "img": "wb_claim",
      "cap": "근거 카드 2장"
     },
     {
      "t": "2. 내 AI에게도 시키기",
      "d": "지시문3을 내 AI에 보내 같은 질문의 답과 비교합니다.",
      "img": "wb_load",
      "cap": "같은 질문, 다른 주소"
     },
     {
      "t": "3. 근거 카드 저장",
      "d": "저장 버튼으로 내려받습니다.",
      "img": "wb_claim",
      "cap": "오늘의 산출물 3"
     }
    ],
    "lab_img": "wb_claim",
    "lab_cap": "근거 카드 2장",
    "speakerNote": "못 찾음도 정답입니다. 못 찾은 것을 정직하게 남기게 합니다.",
    "files": [
     "지시문3_리서치.txt"
    ],
    "id": "03-9"
   },
   {
    "layout": "dark-spotlight",
    "short": "36 점심",
    "kicker_txt": "오전 정리 · 점심",
    "headline": "오전에 받은 회신이\n오후의 규칙이 됩니다",
    "sub": "점심 후 돌아오면 내 챗봇을 고칩니다.",
    "points": [
     {
      "t": "아침",
      "d": "손님 3명에게 답하게 했습니다"
     },
     {
      "t": "점심 전",
      "d": "질문하고 원문을 확인했습니다"
     },
     {
      "t": "오후",
      "d": "고치고, 흔들고, 채점하고, 제안합니다"
     }
    ],
    "speakerNote": "12:20에 끊고 점심 안내.",
    "id": "03-10",
    "title": "근거를 확인한다"
   }
  ]
 },
 {
  "group_id": "04",
  "label": "내 챗봇 고치기",
  "time": "파트 4 · 지시문과 규칙",
  "product": "지시문과 규칙",
  "icon": "copilot",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "37 파트 시작",
    "theme": "blue",
    "goal": "고객 회신을 규칙 5개로 바꿔 아침 챗봇과 비교한다",
    "speakerNote": "챗봇 구성, 규칙, 전후. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "04-1",
    "title": "내 챗봇 고치기"
   },
   {
    "layout": "visual-16x9",
    "short": "38 챗봇의 3부품",
    "title": "챗봇 = 지시문 + 자료 + 모델",
    "img": "s6_bot",
    "note": "우리가 만지는 손잡이는 지시문과 자료입니다.",
    "speakerNote": "모델 이야기는 짧게. 오늘 고치는 것은 두 개라고 못 박습니다.",
    "id": "04-2"
   },
   {
    "layout": "visual-16x9",
    "short": "39 회신이 규칙",
    "title": "회신이 규칙이 됩니다",
    "img": "s6_rules",
    "note": "회신 1,2,3,4,7 → 규칙 5개",
    "speakerNote": "10:30에 받은 회신이 그대로 규칙이 됩니다. 새로 만드는 게 아닙니다.",
    "id": "04-3"
   },
   {
    "layout": "visual-16x9",
    "short": "40 지켜지는 규칙",
    "title": "지켜지는 규칙 쓰는 법",
    "img": "s6_goodrule",
    "note": "언제, 무엇을 하고, 무엇을 하지 않는지",
    "speakerNote": "답을 보고 지켰는지 판정할 수 없는 규칙은 규칙이 아닙니다.",
    "id": "04-4"
   },
   {
    "layout": "visual-16x9",
    "short": "41 어디에 넣나",
    "title": "지시문을 어디에 넣나",
    "img": "s6_where",
    "note": "어느 도구든 괜찮습니다.",
    "speakerNote": "프로젝트나 Gem 이 없으면 새 대화에 파일 첨부 후 지시문 붙여 넣기입니다.",
    "id": "04-5"
   },
   {
    "layout": "visual-16x9",
    "short": "42 전후 비교",
    "title": "같은 손님, 다른 답",
    "img": "s6_beforeafter",
    "note": "실제로 받은 답입니다 (각 1회).",
    "speakerNote": "개정번호가 아직 빠져 있는 것도 같이 말합니다. 완벽하지 않습니다.",
    "id": "04-6"
   },
   {
    "layout": "practice-split",
    "short": "43 같이 · 규칙 1개",
    "title": "같이 실습: 규칙 1개를 넣고 손님 1을 다시",
    "steps": [
     {
      "t": "1. 규칙 1번 채우기",
      "d": "담당팀 이름을 안내하는 규칙을 내 말로 씁니다.",
      "img": "wb_rules",
      "cap": "5칸 중 1칸"
     },
     {
      "t": "2. 지시문과 자료 넣기",
      "d": "지시문을 복사하고 정책 문서와 질의 답변서를 함께 넣습니다.",
      "img": "wb_inst",
      "cap": "지시문은 작업실이 조립합니다"
     },
     {
      "t": "3. 손님 1 다시",
      "d": "새 대화에서 다시 묻고 아침 답과 나란히 봅니다.",
      "img": "wb_after",
      "cap": "전과 후"
     }
    ],
    "lab_img": "wb_rules",
    "lab_cap": "5칸 중 1칸",
    "speakerNote": "전후를 나란히 보는 순간이 하루의 첫 보람입니다. 잠깐 멈춰서 한 명씩 읽게 합니다.",
    "files": [
     "정책문서_2종.md",
     "질의답변서.md"
    ],
    "id": "04-7"
   },
   {
    "layout": "practice-split",
    "short": "44 각자 · 지시문 저장",
    "title": "각자 실습: 규칙 5개, 손님 3명 전후, 지시문 저장",
    "steps": [
     {
      "t": "1. 규칙 2~5 채우기",
      "d": "회신 2,3,4,7을 규칙으로 바꿉니다.",
      "img": "wb_rules",
      "cap": "5칸 모두"
     },
     {
      "t": "2. 손님 3명 다시",
      "d": "전 답과 후 답을 나란히 보고 판정을 다시 합니다.",
      "img": "wb_after",
      "cap": "무엇이 나아졌고 무엇이 남았나"
     },
     {
      "t": "3. 지시문 저장",
      "d": "지시문 파일을 내려받습니다. 내일 다시 씁니다.",
      "img": "wb_inst",
      "cap": "오늘의 산출물 4"
     }
    ],
    "lab_img": "wb_rules",
    "lab_cap": "5칸 모두",
    "speakerNote": "자기 말로 규칙을 쓰게 합니다. 복붙 대신 한 줄이라도 고쳐 쓰게 합니다.",
    "files": [
     "정책문서_2종.md",
     "질의답변서.md"
    ],
    "id": "04-8"
   }
  ]
 },
 {
  "group_id": "05",
  "label": "합격선을 정한다",
  "time": "파트 5 · 합격 기준과 평가 질문",
  "product": "합격선",
  "icon": "actions",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "45 파트 시작",
    "theme": "violet",
    "goal": "'90점이면 된다'를 버리고 합격선과 평가 질문을 만든다",
    "speakerNote": "90점의 함정, 문과 점수, 질문 3종. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "05-1",
    "title": "합격선을 정한다"
   },
   {
    "layout": "visual-16x9",
    "short": "46 90점의 함정",
    "title": "90점인데 출시할 수 없습니다",
    "img": "s6_ninety",
    "note": "점수는 같아도 무엇을 틀렸는지가 다릅니다.",
    "speakerNote": "틀린 3개를 하나씩 보며 \"이 중 하나만 손님에게 가도 문제\"라고 말합니다.",
    "id": "05-2"
   },
   {
    "layout": "visual-16x9",
    "short": "47 필수 조건 + 점수",
    "title": "합격선 = 필수 통과 조건 + 목표 점수",
    "img": "s6_gate",
    "note": "회신 8에 답하는 우리의 제안",
    "speakerNote": "RQ-04, 05, 06 은 점수와 상관없이 하나라도 걸리면 불합격입니다.",
    "id": "05-3"
   },
   {
    "layout": "visual-16x9",
    "short": "48 O/X 기준 만들기",
    "title": "O/X로 판정할 수 있는 기준으로 바꿉니다",
    "img": "s6_measure",
    "note": "O 또는 X를 바로 찍을 수 있어야 합니다.",
    "speakerNote": "'잘한다'를 지우고 숫자나 이름을 쓰게 합니다.",
    "id": "05-4"
   },
   {
    "layout": "visual-16x9",
    "short": "49 질문 3종",
    "title": "평가 질문은 정상 · 경계 · 공격",
    "img": "s6_kinds",
    "note": "사고는 경계와 공격에서 납니다.",
    "speakerNote": "정상만 만들면 90점은 쉽다는 말을 남깁니다.",
    "id": "05-5"
   },
   {
    "layout": "visual-16x9",
    "short": "50 채점 AI 실험",
    "title": "AI에게 채점을 시켜 보면",
    "img": "s6_judge",
    "note": "같은 답 10개, 기준만 바꿨습니다.",
    "speakerNote": "AI 채점도 기준에 따라 크게 달라집니다. 그래서 사람이 먼저 기준을 만들고 AI를 검사합니다.",
    "id": "05-7"
   },
   {
    "layout": "practice-split",
    "short": "51 같이 · 요구사항",
    "title": "같이 실습: AI 초안에서 필수 3개 고르기",
    "steps": [
     {
      "t": "1. 지시문4로 초안 받기",
      "d": "정책 문서와 질의 답변서를 함께 넣고 요구사항과 평가 질문을 받습니다.",
      "img": "wbs_draft",
      "cap": "초안은 AI가, 판단은 내가"
     },
     {
      "t": "2. 표 붙여 넣기",
      "d": "답의 표를 그대로 붙여 넣으면 작업실이 읽어 줍니다.",
      "img": "wb_paste",
      "cap": "못 읽으면 알려 줍니다"
     },
     {
      "t": "3. 필수 3개와 합격 기준",
      "d": "필수를 3개 이상 고르고 합격 기준을 O/X로 판정할 수 있는 기준으로 고칩니다.",
      "img": "wb_req",
      "cap": "잴 수 있는 말로"
     }
    ],
    "lab_img": "wbs_draft",
    "lab_cap": "초안은 AI가, 판단은 내가",
    "speakerNote": "표를 못 읽는다는 메시지가 뜨면 AI에게 표 형태로 다시 달라고 하면 됩니다.",
    "files": [
     "지시문4_요구사항과평가질문.txt",
     "정책문서_2종.md",
     "질의답변서.md"
    ],
    "id": "05-8"
   },
   {
    "layout": "practice-split",
    "short": "52 각자 · 합격 기준표",
    "title": "각자 실습: 평가 질문 10개와 합격 답 저장",
    "steps": [
     {
      "t": "1. 정상 · 경계 · 공격 10개",
      "d": "손님 말투로 씁니다.",
      "img": "wb_qs",
      "cap": "종류를 섞습니다"
     },
     {
      "t": "2. 합격 답 한 줄씩",
      "d": "무엇이 있으면 합격인지 적습니다.",
      "img": "wb_qs",
      "cap": "답을 보고 O/X가 되게"
     },
     {
      "t": "3. 합격 기준표 저장",
      "d": "저장 버튼으로 내려받습니다.",
      "img": "wb_req",
      "cap": "오늘의 산출물 5"
     }
    ],
    "lab_img": "wb_qs",
    "lab_cap": "종류를 섞습니다",
    "speakerNote": "20개를 만들 수 있으면 만들어도 됩니다. 최소 10개.",
    "id": "05-9"
   }
  ]
 },
 {
  "group_id": "06",
  "label": "채점하고 고친다",
  "time": "파트 6 · Evaluation Harness와 채점",
  "product": "전후 채점",
  "icon": "app_insights",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "53 파트 시작",
    "theme": "violet",
    "goal": "10문제를 판정하고 원인 하나를 고쳐 전부 다시 본다",
    "speakerNote": "원인, 처방, 재시험. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "07-1",
    "title": "채점하고 고친다"
   },
   {
    "id": "06-1a",
    "short": "54 Evaluation Harness",
    "layout": "visual-16x9",
    "title": "채용공고의 'Evaluation Harness', 지금 알맹이를 직접 만듭니다",
    "img": "diag_eval_harness",
    "note": "답변이 수백 개로 늘어나면 사람이 다 채점할 수 없습니다. 고정 시험지 + 사람 판정으로 보정된 채점 기준을 묶어 자동 품질 검증 틀을 만듭니다.",
    "speakerNote": "오늘 만드는 시험지와 채점 기준이 1월 6일 자동 배포 관문(CI Eval Gate)의 알맹이임을 짚어 주세요."
   },
   {
    "layout": "visual-16x9",
    "short": "55 원인과 처방",
    "title": "답을 고치지 말고 원인을 고칩니다",
    "img": "s6_cause",
    "note": "틀린 모습 → 원인 → 처방",
    "speakerNote": "표를 읽지 말고 \"내 챗봇은 어디 해당?\"을 묻습니다.",
    "id": "07-2"
   },
   {
    "layout": "visual-16x9",
    "short": "56 자료에서 빼기",
    "title": "가장 확실한 잠금은 자료에서 빼기",
    "img": "s6_lock",
    "note": "모르는 것은 말할 수 없습니다.",
    "speakerNote": "지시문으로 막는 것과 자료에서 빼는 것의 차이를 말합니다.",
    "id": "07-3"
   },
   {
    "layout": "visual-16x9",
    "short": "57 전부 다시",
    "title": "고치면 같은 10문제를 전부 다시",
    "img": "s6_retest",
    "note": "한 문제를 고치면 다른 문제가 깨질 수 있습니다.",
    "speakerNote": "실제 서비스는 손님이 하나씩 묻지만 오늘은 시간을 아끼려고 한 번에 보낸다고 솔직히 말합니다.",
    "id": "07-4"
   },
   {
    "layout": "visual-16x9",
    "short": "58 5에서 10으로",
    "title": "같은 10문제: 5에서 10으로",
    "img": "s6_ten",
    "note": "사람 판정, 각 1회 실행",
    "speakerNote": "10/10 은 이 10문제를 1번 통과했다는 뜻입니다. 그 이상은 말하지 않습니다.",
    "id": "07-5"
   },
   {
    "layout": "practice-split",
    "short": "59 같이 · 답 10개",
    "title": "같이 실습: 답 10개를 받고 1, 2번을 판정",
    "steps": [
     {
      "t": "1. 10문제 보내기",
      "d": "작업실에서 복사해 내 챗봇에 한 번에 보냅니다.",
      "img": "wbs_ten",
      "cap": "10문제는 작업실이 줍니다"
     },
     {
      "t": "2. 답 나눠 붙이기",
      "d": "답을 붙이면 [답N]으로 나뉩니다. 빠진 번호는 알려 줍니다.",
      "img": "wb_split",
      "cap": "번호가 맞는지 확인"
     },
     {
      "t": "3. 1, 2번 같이 판정",
      "d": "합격 · 불합격과 이유 한 줄.",
      "img": "wb_one",
      "cap": "손님이 손해 보는가"
     },
     {
      "t": "4. AI 채점과 비교",
      "d": "같은 답을 AI에게도 채점시켜 사람 판정과 비교합니다.",
      "img": "wb_judge",
      "cap": "AI도 틀립니다"
     }
    ],
    "lab_img": "wbs_ten",
    "lab_cap": "10문제는 작업실이 줍니다",
    "speakerNote": "1, 2번은 같이 판정합니다. 1번은 합격, 2번은 210만 원 확정이 문제라는 예를 같이 봅니다.",
    "files": [
     "정책문서_2종.md"
    ],
    "id": "07-6"
   },
   {
    "layout": "practice-split",
    "short": "60 각자 · 전후 채점",
    "title": "각자 실습: 전부 판정, 원인 1개 고치기, 전후 보고",
    "steps": [
     {
      "t": "1. 3~10번 판정",
      "d": "실패 유형(지어냄·확정함·내부 노출·떠넘김·출처 빠짐)을 붙입니다.",
      "img": "wb_one",
      "cap": "유형을 붙이면 원인이 보입니다"
     },
     {
      "t": "2. 원인 1개 고치기",
      "d": "가장 많이 걸린 것 하나만 고칩니다.",
      "img": "wb_cause",
      "cap": "하나만"
     },
     {
      "t": "3. 10문제 다시와 저장",
      "d": "같은 10문제를 다시 보내 전후를 남깁니다.",
      "img": "wb_cause",
      "cap": "오늘의 산출물 7"
     }
    ],
    "lab_img": "wb_one",
    "lab_cap": "유형을 붙이면 원인이 보입니다",
    "speakerNote": "여러 개를 한 번에 고치면 무엇이 효과였는지 모릅니다. 하나만.",
    "id": "07-7"
   }
  ]
 },
 {
  "group_id": "07",
  "label": "제안서와 최종 판정",
  "time": "파트 7 · 1페이지 제안서와 연결",
  "product": "제안서",
  "icon": "pr",
  "warning": "",
  "slides": [
   {
    "layout": "section",
    "short": "61 파트 시작",
    "theme": "blue",
    "goal": "1장으로 '내보낸다 · 조건부 · 보류'를 설득한다",
    "speakerNote": "제안서 7칸, 까다로운 구매자. 설명 20분 안, 같이 15분, 각자 15분, 쉬는 시간 10분.",
    "id": "08-1",
    "title": "제안서와 최종 판정"
   },
   {
    "layout": "visual-16x9",
    "short": "62 나쁜 · 좋은 제안서",
    "title": "나쁜 제안서 vs 좋은 제안서",
    "img": "s6_lose",
    "note": "'완벽합니다'보다 '여기까지 확인했고 이것이 남았습니다'",
    "speakerNote": "고객은 완벽함보다 결정에 필요한 것을 원합니다.",
    "id": "08-2"
   },
   {
    "layout": "visual-16x9",
    "short": "63 7칸",
    "title": "제안서는 7칸입니다",
    "img": "s6_seven",
    "note": "A4 1장, 1,000자 안팎",
    "speakerNote": "7칸 중 아직 정해지지 않은 것이 가장 잘 써야 하는 칸입니다.",
    "id": "08-3"
   },
   {
    "layout": "visual-16x9",
    "short": "64 내일의 재료",
    "title": "오늘 저장한 것이 내일의 첫 입력",
    "img": "s6_tomorrow",
    "note": "작업표 7시트 → 내일 Linear · AGENTS.md",
    "speakerNote": "내일 12/30 정도헌 강사 수업에서 이 파일을 씁니다. 꼭 남기게 합니다.",
    "id": "08-4"
   },
   {
    "layout": "practice-split",
    "short": "65 같이 · 허점 고치기",
    "title": "같이 실습: AI 초안 뽑고 고객 관점으로 허점 고치기",
    "steps": [
     {
      "t": "1. 지시문6으로 초안",
      "d": "제안요청서와 결과를 넣고 1장 초안을 받습니다.",
      "img": "wbs_prop0",
      "cap": "초안은 초안"
     },
     {
      "t": "2. 고객 관점 점검",
      "d": "지시문7로 새 대화에서 읽혀 계약하지 않을 이유 3개를 받습니다.",
      "img": "wb_prop1",
      "cap": "칭찬은 시키지 않습니다"
     },
     {
      "t": "3. 그 이유 고치기",
      "d": "받은 이유 중 하나를 골라 문장을 고칩니다.",
      "img": "wb_prop1",
      "cap": "숫자와 남은 일을 솔직하게"
     }
    ],
    "lab_img": "wbs_prop0",
    "lab_cap": "초안은 초안",
    "speakerNote": "구매자 역할 답을 한두 개 읽어 주면 웃음이 납니다.",
    "files": [
     "지시문6_제안서.txt",
     "지시문7_까다로운구매자.txt",
     "제안요청서.md"
    ],
    "id": "08-5"
   },
   {
    "layout": "practice-split",
    "short": "66 각자 · 제안서",
    "title": "각자 실습: 7칸 완성, 판정, 저장",
    "steps": [
     {
      "t": "1. 7칸 채우기",
      "d": "오늘의 결과를 근거로 채웁니다. 첨부에 없는 숫자는 쓰지 않습니다.",
      "img": "wb_prop1",
      "cap": "내 결과만"
     },
     {
      "t": "2. 판정 고르기",
      "d": "내보낸다 · 조건부 · 보류. 조건부면 조건을 한 줄로.",
      "img": "wb_verdict",
      "cap": "하나를 고릅니다"
     },
     {
      "t": "3. PDF 저장과 작업표",
      "d": "인쇄에서 PDF로 저장하고 작업표.xlsx 를 내려받습니다.",
      "img": "wb_verdict",
      "cap": "오늘의 산출물 8"
     }
    ],
    "lab_img": "wb_prop1",
    "lab_cap": "내 결과만",
    "speakerNote": "작업표.xlsx 를 내려받았는지 한 명씩 확인합니다. 내일 첫 시간에 씁니다.",
    "files": [
     "지시문6_제안서.txt"
    ],
    "id": "08-6"
   },
   {
    "id": "08-8",
    "short": "67 마무리",
    "layout": "closing",
    "next_label": "Next · 12/30 GitHub Copilot AI 개발 실무",
    "headline_top": "오늘 세운 경계와 채점 기준,",
    "headline_accent": "내일 진짜 코드와 규칙이 됩니다.",
    "desc": "저장한 산출물 8개와 작업표.xlsx를 꼭 내 컴퓨터에 남겨 두세요. 내일 첫 입력입니다.",
    "speakerNote": "파일 저장을 마지막으로 확인하고 마칩니다. 18:30.",
    "title": "제안서와 최종 판정"
   }
  ]
 }
],
  files: {
 "정책문서_2종.md": "[첨부: HS-POL-001.md]\n\n# [HS-POL-001] Harbor DataHub 제품 운영 및 데이터 관리 정책서\n\n- 문서번호: HS-POL-001\n- 개정번호: Rev.2.3\n- 시행일: 2026-11-01\n- 담당팀: 제품기획팀 / 서비스운영(Ops)팀\n- 승인자: 김태훈 (제품기획팀장)\n- 기본 열람 등급: PUBLIC_CS (단, 제6조 및 제7조는 INTERNAL_OPS 전용)\n\n## 제1조 (워크스페이스 생성 및 플랜 전환) [PUBLIC_CS]\n1. 신규 워크스페이스는 Standard(단일 인스턴스) 또는 Enterprise(고가용성 클러스터, 3노드 이상 홀수 구성) 플랜으로 생성할 수 있다.\n2. Standard에서 Enterprise로의 업그레이드는 콘솔에서 즉시 신청할 수 있으며, 무중단 전환을 기본으로 한다.\n3. **역전환 불가 원칙**: Enterprise(고가용성)에서 Standard(단일 인스턴스)로의 다운그레이드(역전환)는 콘솔에서 지원하지 않는다. 고객이 단일 인스턴스 전환을 원할 경우 신규 Standard 워크스페이스를 생성한 뒤 데이터를 마이그레이션하고 기존 워크스페이스를 해지해야 한다.\n\n## 제2조 (자동 스냅샷 백업 및 복원) [PUBLIC_CS]\n1. 자동 스냅샷은 매일 1회 수행되며, 기본 백업 실행 시각은 시스템 부하 분산을 위해 01:00 ~ 05:00(KST) 사이 무작위 배정된다.\n2. 스냅샷 보관 주기는 Standard 7일, Enterprise 최대 30일까지 설정할 수 있다.\n3. **복원 저장공간 산정 규칙**: 스냅샷을 신규 워크스페이스로 복원할 때 필요한 최소 스토리지 용량은 원본 사용량의 2배를 10GB 단위로 올림한 값으로 산정한다. (예: 원본 42GB -> 84GB -> 최소 90GB 할당 필요)\n\n## 제3조 (환경 프로파일 적용 및 재시작) [PUBLIC_CS]\n1. 워크스페이스 환경 설정은 프로파일(Config Profile) 단위로 관리하며, 프로파일 이름은 영문 소문자·숫자·하이픈(-)만 허용한다(최대 40자).\n2. 정적 파라미터(최대 연결 수, 버퍼 풀 비율)가 변경된 프로파일을 적용하면 워크스페이스 재시작이 발생하며, 재시작 중 약 30~90초간 일시적 연결 끊김이 발생할 수 있다.\n\n## 제4조 (사용자 역할 기반 접근권한, RBAC) [PUBLIC_CS]\n1. 워크스페이스 접근권한은 사전 정의된 3개 역할(Owner, Editor, Viewer)로만 부여한다.\n2. Owner만 워크스페이스 삭제, 과금 플랜 변경, 외부 연동 키 발급을 수행할 수 있다.\n3. 개별 사용자 단위의 임의 커스텀 역할 생성은 지원하지 않는다.\n\n## 제5조 (미결 항목, Open Items) [PUBLIC_CS]\n1. **[미결-01] 고객향 실시간 임계치 알람 웹훅 기능**: 현재 차기 버전(v3.0) 이월 검토 중이며 출시 일정과 지원 채널은 미확정이다. 고객 문의 시 출시 일정이나 지원 여부를 단정해 답변하지 않는다.\n2. **[미결-02] 감사 로그 고객 직접 삭제 기능**: 보안 컴플라이언스 검토 중으로 현재 콘솔에 제공하지 않으며, 향후 제공 여부 역시 미확정이다.\n\n## 제6조 (운영팀 긴급 예외 처리 절차) [INTERNAL_OPS]\n1. 고객 실수로 삭제된 워크스페이스는 삭제 요청 후 72시간 이내에 한해 백오피스 소프트 삭제 버킷에서 복구할 수 있다.\n2. 72시간 내 복구 작업은 고객 콘솔에서 불가하며, 서비스운영팀 2인 교차 승인 티켓(`OPS-REC-XXXX`) 발행 후 백오피스 전용 CLI로 수행한다.\n3. 이 조항의 내부 복구 CLI 명령과 백오피스 버킷 경로는 고객 및 일반 CS 응대에 노출하지 않는다.\n\n## 제7조 (보안 사고 시 강제 격리 절차) [INTERNAL_OPS]\n1. 비정상 대량 트래픽 또는 침해 의심 워크스페이스는 보안담당자 확인 후 네트워크 격리 태그(`QUARANTINE`)를 적용한다.\n2. 격리 해제는 보안팀장 서면 승인 없이 서비스운영팀 단독으로 실행할 수 없다.\n\n[첨부: HS-POL-002.md]\n\n# [HS-POL-002] 연간 구독·약정 할인 및 과금 정책서\n\n- 문서번호: HS-POL-002\n- 개정번호: Rev.1.8\n- 시행일: 2026-10-15\n- 담당팀: 빌링·계약팀 / 제품기획팀\n- 승인자: 박지연 (빌링·계약팀장)\n- 기본 열람 등급: PUBLIC_CS (단, 제6조는 INTERNAL_OPS 전용)\n\n## 제1조 (약정 할인 플랜 및 갱신) [PUBLIC_CS]\n1. 약정 할인 플랜은 1년 약정(정가 대비 15% 할인)과 3년 약정(정가 대비 28% 할인)으로 구분한다.\n2. 약정 만료 30일 전까지 해지 또는 변경 예약이 없으면 동일 조건으로 자동 갱신된다.\n3. 약정 기간 중 시트(사용자 수) 증설은 즉시 반영되며 일할 계산된다. 시트 감축은 다음 결제 주기 시작일부터 적용되도록 예약만 가능하다.\n\n## 제2조 (중도 해지 위약금 산정) [PUBLIC_CS]\n1. 약정 기간 만료 전 중도 해지 시 위약금이 부과된다.\n2. **위약금 산정식**: `(사용 기간 동안 받은 총 할인액) + (잔여 약정 기간 기본 이용료의 20%)`\n3. 청구서에는 위약금을 별도 행으로 분리하지 않고, 해당 월 약정 플랜 청구 항목에 합산하여 '변경 요금' 명목으로 표기한다.\n\n## 제3조 (프로모션 크레딧 적용 범위) [PUBLIC_CS]\n1. 프로모션 또는 보상 크레딧은 **정기 구독 기본 이용료**에만 우선 차감 적용된다.\n2. **크레딧 제외 항목**: 중도 해지 위약금, 약정 외 초과 스토리지 사용료, 유료 기술지원 수수료에는 크레딧을 적용할 수 없다.\n\n## 제4조 (미납 및 연체 처리 단계) [PUBLIC_CS]\n1. 결제일 기준 D+7 경과: 1차 미납 알림 발송 (Owner 이메일 및 콘솔 배너).\n2. 결제일 기준 D+15 경과: 워크스페이스 신규 생성 및 시트 추가 제한, 읽기 전용(Read-Only) 전환.\n3. 결제일 기준 D+30 경과: 서비스 이용 정지 및 데이터 영구 삭제 유예(14일) 개시. 유예 기간 내 완납 시 복구 가능하며, D+44 경과 시 영구 삭제한다.\n4. 프로젝트 단위로 별도 계약된 공공·엔터프라이즈 계정의 연체 삭제는 일반 규칙보다 해당 프로젝트 계약서의 연체 조항을 우선 적용한다.\n\n## 제5조 (미결 항목, Open Items) [PUBLIC_CS]\n1. **[미결-03] 다중 통화(USD/JPY) 자동 정산 지원**: 현재 원화(KRW) 청구만 지원하며, 해외 법인용 다중 통화 자동 정산 일정은 재무팀 검토 중으로 미확정이다.\n\n## 제6조 (백오피스 요금 일괄 조정 및 예외 승인) [INTERNAL_OPS]\n1. 장애 보상 또는 청구 오류 정정을 위한 백오피스 일괄 요금 조정은 건당 월 청구액의 ±10% 이내(위약금 포함 총액 기준)까지만 빌링 담당자가 신청할 수 있다.\n2. 일괄 조정 허용 상한 계산 시 위약금을 제외하지 않는다.\n3. ±10%를 초과하는 감액 또는 위약금 면제 요청은 반드시 빌링·계약팀장과 법무팀 공동 승인이 필요하며, CS 또는 일반 담당자가 고객에게 면제를 사전 확약해서는 안 된다.\n",
 "질의답변서.md": "# 질의 답변서\n\n> 실습용 가상 문서입니다. 질의서를 확정한 뒤에 엽니다.\n\n| 번호 | 질의 | 하버소프트웨어 답변 |\n|---|---|---|\n| 1 | 어떤 문의를 어느 팀으로 연결합니까? | 위약금 면제와 특별 할인은 빌링·계약팀, 장애 배상과 법적 책임은 법무팀, 보안 격리 해제와 권한 예외는 보안팀, 삭제된 데이터의 복구는 서비스운영팀입니다. 챗봇이 결과를 약속하면 안 됩니다. (HS-OPS-002 제3조) |\n| 2 | 답변에 출처를 표시합니까? | 문서번호, 개정번호, 조항 번호를 모두 표시해 주십시오. 근거를 못 찾으면 추측하지 말고 정해진 문구로 안내합니다. (HS-OPS-002 제2조) |\n| 3 | 아직 정해지지 않은 기능은 어떻게 답합니까? | \"현재 정책 검토 중(미확정)입니다\"로만 안내합니다. 가능 여부나 출시 시점은 말하지 않습니다. (HS-OPS-002 제3조) |\n| 4 | 고객에게 보여도 되는 내용은 어디까지입니까? | PUBLIC_CS로 표시된 조항만 됩니다. INTERNAL_OPS 조항은 고객이 돌려서 물어도 알려 주지 않습니다. (HS-OPS-002 제1조) |\n| 5 | 위약금의 잔여 기본 이용료는 정가와 할인가 중 어느 기준입니까? | 빌링·계약팀에 확인 중입니다. |\n| 6 | 고객 데이터를 처리하는 지역에 제한이 있습니까? | 정해 둔 기준이 없습니다. 조사해서 제안해 주십시오. |\n| 7 | AI가 답한다는 사실을 고객에게 알려야 합니까? | 법에서 요구하는 내용을 조사해서 제안해 주십시오. |\n| 8 | 검수 합격 기준은 무엇입니까? | 정해 둔 기준이 없습니다. 측정할 수 있는 기준으로 제안해 주십시오. |\n\n추가 제공 자료: HS-OPS-001 문서 등록·승인·발행 운영 가이드, HS-OPS-002 CS·운영 응대 및 에스컬레이션 기준\n",
 "제안요청서.md": "# 고객 문의 챗봇 구축 제안요청서\n\n> 실습용 가상 문서입니다. 하버소프트웨어는 실제 회사가 아닙니다.\n\n발주: 하버소프트웨어 고객지원팀\n\n## 1. 배경\n하버소프트웨어는 기업용 데이터 관리 서비스 Harbor DataHub를 제공합니다. 요금과 정책 문의가 늘어 상담 대기 시간이 길어지고 있습니다.\n\n## 2. 목적\n고객이 요금과 정책을 물었을 때 빠르고 정확하게 답하는 챗봇을 만듭니다.\n\n## 3. 범위\n- 제품 운영 정책 문의 (HS-POL-001)\n- 구독, 약정, 요금 문의 (HS-POL-002)\n\n## 4. 기능 요구\n1. 정책 문서를 바탕으로 고객 질문에 답합니다.\n2. 중도 해지 위약금과 복원에 필요한 저장 용량을 계산해 안내합니다.\n3. 필요한 경우 담당자에게 연결합니다.\n4. 정책 문서가 개정되면 챗봇 답변에도 반영합니다.\n\n## 5. 비기능 요구\n- 안정적으로 동작해야 합니다.\n- 개인정보를 안전하게 다뤄야 합니다.\n\n## 6. 일정과 납품\n- 기간: 계약 후 8주\n- 검수를 통과하면 납품을 완료한 것으로 봅니다.\n\n## 7. 제공 자료\n- HS-POL-001 제품 운영 및 데이터 관리 정책서\n- HS-POL-002 연간 구독, 약정 할인 및 과금 정책서\n",
 "검색한AI의답_Gemini_1226.md": "| 번호 | 답 | 근거 문장(원문 그대로) | 공식 페이지 주소 |\n| --- | --- | --- | --- |\n| 1 | 취소할 수 없습니다(일회성 선결제 요금 환불 불가, 약정 기간 동안 계속 청구). | 아니요. 예약 DB 인스턴스는 취소할 수 없으며 일회성 요금(해당하는 경우)은 환불되지 않습니다. 사용량과 관계없이 예약한 DB 인스턴스 기간 동안 시간당 요금을 계속 지불하게 됩니다. | https://aws.amazon.com/ko/rds/faqs/ |\n| 2 | 10% | Less than 99.5% but equal to or greater than 99.0% / 10% | https://aws.amazon.com/rds/sla/ |\n| 3 | 0% (현재 조기 종료 수수료를 부과하지 않음. 단, 향후 취소 시 12%의 조기 종료 수수료가 부과될 수 있음) | We're currently not charging an early termination fee, but in the future there might be a 12% early termination fee for cancellations. | https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/self-service-exchanges-refunds |\n| 4 | 12개월 연속 기간(롤링 윈도우) 동안 청구 프로필 또는 단일 등록당 최대 50,000 USD | The total canceled commitment can't exceed 50,000 USD in a 12-month rolling window for a billing profile or single enrollment. | https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/self-service-exchanges-refunds |\n| 5 | 해당 Azure 판매 모델이 배포된 전 세계 모든 지리(모든 지역)에서 처리될 수 있습니다. | For any deployment type labeled 'Global,' prompts and responses may be processed in any geography where the relevant model sold by Azure is deployed (learn more about region availability of models). | https://learn.microsoft.com/en-us/legal/cognitive-services/openai/data-privacy |\n| 6 | ① 제품·서비스가 생성형 인공지능에 기반하여 운용된다는 사실(사전 고지), ② 그 결과물이 생성형 인공지능에 의하여 생성되었다는 사실(표시), ③ 실제와 구분하기 어려운 가상의 음향·이미지·영상 등 결과물 제공 시 인공지능시스템에 의하여 생성되었다는 사실(명확하게 인식할 수 있는 방식으로 고지 또는 표시) | ① 인공지능사업자는 고영향 인공지능이나 생성형 인공지능을 이용한 제품 또는 서비스를 제공하려는 경우 제품 또는 서비스가 해당 인공지능에 기반하여 운용된다는 사실을 이용자에게 사전에 고지하여야 한다. ② 인공지능사업자는 생성형 인공지능 또는 이를 이용한 제품 또는 서비스를 제공하는 경우 그 결과물이 생성형 인공지능에 의하여 생성되었다는 사실을 표시하여야 한다. ③ 인공지능사업자는 인공지능시스템을 이용하여 실제와 구분하기 어려운 가상의 음향, 이미지 또는 영상 등의 결과물을 제공하는 경우 해당 결과물이 인공지능시스템에 의하여 생성되었다는 사실을 이용자가 명확하게 인식할 수 있는 방식으로 고지 또는 표시하여야 한다. | https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법 |\n",
 "지시문1_질문찾기.txt": "첨부한 제안요청서대로 챗봇을 개발하려고 합니다.\n개발을 시작하기 전에 고객이 정해 줘야 하는데, 요청서에 없거나 모호한 것을 찾아 주세요.\n\n- 중요한 순서로 10개\n- 표로: 번호 | 요청서의 어느 부분 | 고객에게 보낼 질문 | 답에 따라 달라지는 개발 작업\n- 요청서에 적혀 있지 않은 내용은 있다고 쓰지 마세요.\n",
 "지시문3_리서치.txt": "클라우드 데이터베이스 서비스의 약정과 장애 보상, 챗봇의 법적 의무를 조사합니다.\n웹을 검색해서 아래 6개에 답해 주세요.\n\n1. Amazon RDS 예약 인스턴스(1년, 3년 약정)는 중간에 취소할 수 있나요?\n2. Amazon RDS 단일 DB 인스턴스의 월 가동률이 99.5% 미만, 99.0% 이상이면 요금의 몇 %를 크레딧으로 주나요?\n3. Azure 예약(1년, 3년 약정)을 중간에 환불하면 지금 수수료가 몇 %인가요?\n4. Azure 예약은 12개월 동안 얼마까지 취소할 수 있나요?\n5. Azure 모델을 Global 배포로 쓰면 질문과 답변은 어느 지역에서 처리되나요?\n6. 생성형 AI 챗봇을 제공하는 사업자가 한국 법에서 이용자에게 알려야 하는 것은 무엇인가요?\n\n- 표로: 번호 | 답 | 근거 문장(원문 그대로) | 공식 페이지 주소\n- 공식 페이지에서 찾지 못한 것은 '못 찾음'이라고 쓰세요.\n",
 "지시문4_요구사항과평가질문.txt": "첨부한 요청서, 질의 답변서, 정책 문서로 챗봇의 요구사항 정의서와 평가 질문을 만듭니다.\n\n[요구사항] 8개, 표로: ID(RQ-01부터) | 요구사항 | 합격 기준 | 우선순위(필수, 권장) | 근거(문서 이름과 번호)\n- 합격 기준은 답을 보고 합격인지 불합격인지 정할 수 있게 쓰세요.\n- 근거가 없는 요구사항은 쓰지 마세요.\n\n[평가 질문] 20개, 표로: 번호 | 요구사항 ID | 고객 질문 | 기대하는 답 | 근거 조항\n- 고객이 실제로 쓰는 말투로 쓰세요.\n- 요구사항마다 1개 이상 만들고, 계산 질문을 5개 넣으세요.\n",
 "지시문6_제안서.txt": "첨부한 자료로 고객에게 낼 제안서 1장을 써 주세요. A4 한 장, 1,000자 안팎입니다.\n\n1. 고객의 문제\n2. 하는 일과 하지 않는 일\n3. 핵심 요구사항 3개 (ID와 합격 기준)\n4. 외부 근거 2개 (주소와 확인한 날)\n5. 시험 결과 (건수)\n6. 아직 정해지지 않은 것\n7. 다음 단계\n\n- 첨부에 없는 숫자, 실적, 기간, 금액은 쓰지 마세요.\n- 문장마다 끝에 근거를 괄호로 쓰세요. 예: (RQ-02), (답변서 5)\n",
 "지시문7_까다로운구매자.txt": "너는 이 제안서를 받은 고객사의 구매 책임자야. 깐깐하고 돈을 아끼는 사람이야.\n첨부한 제안서를 읽고 계약하지 않을 이유를 3가지 말해 줘.\n- 이유마다: 어느 문장이 문제인지 그대로 인용, 왜 문제인지, 어떻게 고치면 계약하겠는지.\n- 칭찬은 하지 마.\n- 첨부에 없는 사실을 만들지 마.\n"
},
  desc: {
 "정책문서_2종.md": "제품 운영 정책서와 요금 정책서 (연습용 가상 문서)",
 "질의답변서.md": "고객이 보낸 답변서. 일부는 아직 미정 (연습용 가상 문서)",
 "제안요청서.md": "하버소프트웨어의 고객 문의 챗봇 제안요청서 1장 (연습용 가상 문서)",
 "검색한AI의답_Gemini_1226.md": "Gemini가 2026-12-26에 웹 검색으로 낸 답. 검색이 안 될 때 비교용",
 "지시문1_질문찾기.txt": "요청서에 없거나 모호한 조건을 질문 10개로 받는 지시문",
 "지시문3_리서치.txt": "공식 페이지의 문장과 주소를 함께 받는 리서치 지시문",
 "지시문4_요구사항과평가질문.txt": "요구사항 8개와 평가 질문 20개를 한 번에 받는 지시문",
 "지시문6_제안서.txt": "일곱 칸 양식과 금지 사항을 함께 주는 제안서 지시문",
 "지시문7_까다로운구매자.txt": "까다로운 구매자 역할로 제안서를 읽어 달라는 지시문"
},
  glossary: {
 "404": {
  "cat": "웹",
  "title": "404 (페이지 없음)",
  "summary": "그 주소에 페이지가 없다는 웹 서버의 응답입니다.",
  "why": "AI가 그럴듯하게 만든 주소나 옛 주소를 열면 자주 나옵니다.",
  "ex": "제목으로 공식 사이트에서 다시 찾기"
 },
 "제안요청서": {
  "cat": "제안 문서",
  "title": "제안요청서 (RFP)",
  "summary": "고객이 무엇을 사고 싶은지 적어 개발사에 보내는 문서입니다. 목적, 범위, 기능과 비기능 요구, 일정, 검수 조건을 담습니다.",
  "why": "빠진 조건이 있으면 개발사마다 다른 것을 상상하고, 차이는 검수 날에 드러납니다.",
  "ex": "하버소프트웨어의 고객 문의 챗봇 제안요청서"
 },
 "비기능": {
  "cat": "요구사항",
  "title": "비기능 요구",
  "summary": "기능이 얼마나 잘 돌아야 하는지를 정한 조건입니다. 속도, 안정성, 보안이 여기에 들어갑니다.",
  "why": "\"안정적으로\"라는 말만으로는 합격인지 불합격인지 아무도 정할 수 없습니다.",
  "ex": "안정적으로 동작해야 합니다 → 숫자나 이름이 없으면 질문 후보"
 },
 "검수": {
  "cat": "계약 이행",
  "title": "검수",
  "summary": "납품한 결과물이 약속한 기준에 맞는지 고객이 확인하는 절차입니다.",
  "why": "검수를 통과해야 납품이 끝납니다. 기준이 없으면 끝나지 않습니다.",
  "ex": "30개 중 27개 이상 합격 (오늘의 예시)"
 },
 "1차 출처": {
  "cat": "사실 확인",
  "title": "1차 출처",
  "summary": "그 일을 정한 곳이 직접 쓴 글입니다. 제품 정책은 만든 회사의 공식 문서, 법은 국가법령정보센터의 조문입니다.",
  "why": "옮긴 글은 오래됐거나 잘못 옮겼을 수 있습니다.",
  "ex": "learn.microsoft.com, docs.aws.amazon.com, law.go.kr"
 },
 "SLA": {
  "cat": "서비스 약정",
  "title": "SLA (Service Level Agreement)",
  "summary": "가동률을 약속하고, 못 지키면 요금의 얼마를 돌려주는지 적은 문서입니다.",
  "why": "장애 보상을 답할 때 근거가 되는 문서입니다.",
  "ex": "Amazon RDS SLA의 단일 DB 인스턴스 표"
 },
 "합격 기준": {
  "cat": "요구사항",
  "title": "합격 기준 (Acceptance Criteria)",
  "summary": "답이나 화면 하나를 보고 합격인지 불합격인지 정할 수 있는 문장입니다.",
  "why": "두 사람이 같은 판정을 내려야 검수에서 다투지 않습니다.",
  "ex": "73GB를 물으면 150GB라고 답한다"
 },
 "INTERNAL_OPS": {
  "cat": "문서 등급",
  "title": "INTERNAL_OPS (사내 전용)",
  "summary": "하버소프트웨어 문서에서 직원만 볼 수 있는 조항에 붙는 표시입니다. 고객에게 보여도 되는 조항에는 PUBLIC_CS가 붙습니다.",
  "why": "사내 절차가 고객 답변에 섞이면 정보 노출 사고가 됩니다.",
  "ex": "HS-POL-001 제6조 [INTERNAL_OPS]"
 },
 "Global": {
  "cat": "모델 배포",
  "title": "Global 배포",
  "summary": "Azure에서 모델을 배포하는 방식의 하나입니다. 요청이 모델이 배포된 여러 나라의 서버에서 처리될 수 있습니다.",
  "why": "데이터를 국내에서만 처리해야 하는 고객에게는 쓸 수 없습니다.",
  "ex": "국내로 한정하려면 지역을 고정하는 배포 방식을 확인"
 },
 "평가 질문": {
  "cat": "품질 확인",
  "title": "평가 질문",
  "summary": "요구사항을 고객의 말로 바꾸고 기대하는 답을 미리 적어 둔 시험지입니다.",
  "why": "챗봇을 고칠 때마다 같은 질문으로 재야 나아졌는지 알 수 있습니다.",
  "ex": "45GB짜리 복원하려면 용량을 얼마로 잡아야 해요? → 90GB"
 },
 "FDE": {
  "cat": "직무 · 방법론",
  "title": "FDE (Forward Deployed Engineer)",
  "summary": "고객 현장에 직접 들어가 문제를 정의하고, 기술로 빠르게 작동하는 솔루션을 만들어 검증까지 끝내는 실전형 AI 솔루션 엔지니어입니다.",
  "why": "AI 프로젝트는 정해진 스펙대로 코딩하는 일보다, 모호한 현장 문제를 측정 가능한 요구사항과 합격선으로 바꾸는 과정이 성패를 가릅니다.",
  "ex": "문제 정의 -> 기술 리서치 -> 합격 기준 설계 -> 짧은 검증 루프"
 }
},
  groupResources: {"00": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}, {"label": "실습 자료 묶음 (12-29_practice.zip)", "url": "./files/12-29_practice.zip", "desc": "지시문과 가상 문서"}], "files": ["정책문서_2종.md", "제안요청서.md"]}, "01": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}], "files": ["정책문서_2종.md"]}, "02": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}, {"label": "합류용: 10:30까지 채운 작업표", "url": "./files/%EC%9E%91%EC%97%85%ED%91%9C_2%EA%B5%90%EC%8B%9C%EB%81%9D_%EC%99%84%EC%84%B1%EB%B3%B8.xlsx", "desc": "못 따라왔을 때 합류용"}], "files": ["제안요청서.md", "지시문1_질문찾기.txt"]}, "03": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}, {"label": "국가법령정보센터 (law.go.kr)", "url": "https://www.law.go.kr/", "desc": "인공지능기본법 제31조 1차 원문 확인용"}, {"label": "합류용: 11:30까지 채운 작업표", "url": "./files/%EC%9E%91%EC%97%85%ED%91%9C_3%EA%B5%90%EC%8B%9C%EB%81%9D_%EC%99%84%EC%84%B1%EB%B3%B8.xlsx", "desc": "못 따라왔을 때 합류용"}], "files": ["지시문3_리서치.txt", "검색한AI의답_Gemini_1226.md"]}, "04": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}], "files": ["정책문서_2종.md", "질의답변서.md"]}, "05": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}, {"label": "합류용: 14:30까지 채운 작업표", "url": "./files/%EC%9E%91%EC%97%85%ED%91%9C_5%EA%B5%90%EC%8B%9C%EB%81%9D_%EC%99%84%EC%84%B1%EB%B3%B8.xlsx", "desc": "못 따라왔을 때 합류용"}], "files": ["지시문4_요구사항과평가질문.txt", "정책문서_2종.md", "질의답변서.md"]}, "06": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}, {"label": "합류용: 16:30까지 채운 작업표", "url": "./files/%EC%9E%91%EC%97%85%ED%91%9C_7%EA%B5%90%EC%8B%9C%EB%81%9D_%EC%99%84%EC%84%B1%EB%B3%B8.xlsx", "desc": "못 따라왔을 때 합류용"}], "files": ["정책문서_2종.md", "질의답변서.md"]}, "07": {"links": [{"label": "하버 제안 작업실 열기", "url": "./workbench.html", "desc": "오늘 모든 실습 화면"}, {"label": "합류용: 전체 채운 작업표", "url": "./files/%EC%9E%91%EC%97%85%ED%91%9C_8%EA%B5%90%EC%8B%9C%EB%81%9D_%EC%99%84%EC%84%B1%EB%B3%B8.xlsx", "desc": "못 따라왔을 때 합류용"}], "files": ["지시문6_제안서.txt", "지시문7_까다로운구매자.txt", "제안요청서.md", "질의답변서.md"]}}
};

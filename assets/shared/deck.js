(function () {
  const SESSION = window.SESSION_DATA;
  if (!SESSION) { console.error('SESSION_DATA is missing'); return; }
  const DECK = SESSION.deck || [];
  const FILES = SESSION.files || {};
  const DESC = SESSION.desc || {};
  const IMGS = SESSION.imgs || {};
  const ICONS = SESSION.icons || {};
  const GLOSSARY = SESSION.glossary || {};
  const GROUP_RESOURCES = SESSION.groupResources || {};

const FLAT = [];
DECK.forEach((g, gi) => {
  g.slides.forEach((s, si) => {
    FLAT.push({ gi, si, group: g, slide: s, idx: FLAT.length });
  });
});

const STORE_KEY = SESSION.storeKey || ("ms_ai_en_" + (SESSION.id || "session") + "_checks");
let st = { idx: 0, present: false, checks: {} };
try { const raw = localStorage.getItem(STORE_KEY); if (raw) st.checks = JSON.parse(raw) || {}; } catch (e) {}

function saveChecks() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st.checks)); } catch (e) {} }
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }

// Build single regex for longest-first glossary term matching
const GLOSS_KEYS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const GLOSS_RE = new RegExp("(" + GLOSS_KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "g");

function glossify(safe) {
  if (!GLOSS_KEYS.length) return safe;
  return safe.replace(GLOSS_RE, m => `<span class="gloss-term" tabindex="0" data-term="${esc(m)}">${m}</span>`);
}

function enrich(str) {
  const safe = esc(str);
  // Markdown-style `code` spans in prose render as <code> instead of literal backticks.
  if (!safe.includes("`")) return glossify(safe);
  return safe.split(/(`[^`\n]+`)/g).map(part =>
    part.length > 2 && part.startsWith("`") && part.endsWith("`")
      ? `<code class="inl-code">${glossify(part.slice(1, -1))}</code>`
      : glossify(part)
  ).join("");
}

function copyText(text, btn) {
  const ok = () => { const old = btn.textContent; btn.textContent = "복사됨"; setTimeout(() => btn.textContent = old, 1400); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(ok).catch(() => fbCopy(text, ok));
  } else fbCopy(text, ok);
}
function fbCopy(text, cb) {
  const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta); cb();
}

// ===== HOVER GLOSSARY POPOVER LOGIC =====
let gpTimer = null;
const glossPop = document.getElementById("glossPop");

function showGlossary(el) {
  clearTimeout(gpTimer);
  const key = el.dataset.term;
  const item = GLOSSARY[key];
  if (!item) return;
  glossPop.innerHTML = `
    <div class="gp-top"><span class="gp-cat">${esc(item.cat)}</span></div>
    <h4 class="gp-title">${esc(item.title)}</h4>
    <p class="gp-sum">${enrich(item.summary)}</p>
    <p class="gp-why"><b>왜 알아야 하나요?</b> ${enrich(item.why)}</p>
    <pre class="gp-ex">${esc(item.ex)}</pre>
  `;
  glossPop.classList.add("open");
  glossPop.setAttribute("aria-hidden", "false");

  const r = el.getBoundingClientRect();
  const pw = glossPop.offsetWidth;
  const ph = glossPop.offsetHeight;
  let left = r.left + (r.width / 2) - (pw / 2);
  left = Math.max(12, Math.min(window.innerWidth - pw - 12, left));
  let top = r.bottom + 10;
  if (top + ph > window.innerHeight - 12) {
    top = Math.max(12, r.top - ph - 10);
  }
  glossPop.style.left = left + "px";
  glossPop.style.top = top + "px";
}

function hideGlossarySoon() {
  clearTimeout(gpTimer);
  gpTimer = setTimeout(() => {
    glossPop.classList.remove("open");
    glossPop.setAttribute("aria-hidden", "true");
  }, 180);
}

glossPop.addEventListener("mouseenter", () => clearTimeout(gpTimer));
glossPop.addEventListener("mouseleave", hideGlossarySoon);

function renderLnb() {
  const cur = FLAT[st.idx];
  const homeBtn = document.getElementById("lnbHome");
  if (homeBtn) {
    homeBtn.classList.toggle("active", st.idx === 0);
    homeBtn.onclick = () => goTo(0);
  }
  const tree = document.getElementById("lnbTree");
  tree.innerHTML = "";
  DECK.forEach((g, gi) => {
    const visibleSlides = g.slides
      .map((s, si) => ({ s, si }))
      .filter(() => true);
    if (visibleSlides.length === 0) return;

    const isAct = cur.gi === gi;
    const wrap = document.createElement("div");
    wrap.className = "lnb-grp" + (isAct ? " open" : "");

    const gBtn = document.createElement("button");
    gBtn.type = "button";
    gBtn.className = "grp-btn" + (isAct ? " active" : "");
    gBtn.innerHTML = `<span class="grp-lbl">${esc(g.label)}</span>`;
    const firstVisibleFlat = FLAT.find(f => f.gi === gi && f.si === visibleSlides[0].si).idx;
    gBtn.addEventListener("click", () => goTo(firstVisibleFlat));
    wrap.appendChild(gBtn);

    const sub = document.createElement("div");
    sub.className = "sub-list" + (isAct ? " open" : "");
    visibleSlides.forEach(({ s, si }) => {
      const fIdx = FLAT.find(f => f.gi === gi && f.si === si).idx;
      const sb = document.createElement("button");
      sb.type = "button";
      sb.className = "sub-btn" + (st.idx === fIdx ? " on" : "");
      sb.innerHTML = `<span>${esc(s.short)}</span>`;
      sb.addEventListener("click", () => goTo(fIdx));
      sub.appendChild(sb);
    });
    wrap.appendChild(sub);
    tree.appendChild(wrap);
  });
}

function renderSlideHtml(entry) {
  const { group: g, slide: s } = entry;

  if (s.layout === "hero") {
    const goGroup = (gid) => {
      const f = FLAT.find(x => x.group.group_id === gid);
      return f ? f.idx : 0;
    };
    const goSlide = (sid) => {
      const f = FLAT.find(x => x.slide.id === sid);
      return f ? f.idx : 0;
    };
    if (s.cards && s.cards.length) {
      const ART_MAP = {
        indigo: "../../assets/portal/art/art_1230.webp",
        cobalt: "../../assets/portal/art/art_1229.webp",
        teal: "../../assets/portal/art/art_1231.webp",
        rose: "../../assets/portal/art/art_0106.webp",
        azure: "../../assets/portal/art/art_0105.webp",
        emerald: "../../assets/portal/art/art_0108.webp",
        violet: "../../assets/portal/art/art_0104.webp",
        slate: "../../assets/portal/art/art_0107.webp"
      };
      const ART_FALLBACK = [
        "../../assets/portal/art/art_1229.webp",
        "../../assets/portal/art/art_1230.webp",
        "../../assets/portal/art/art_1231.webp",
        "../../assets/portal/art/art_0105.webp",
        "../../assets/portal/art/art_0106.webp",
        "../../assets/portal/art/art_0108.webp"
      ];
      const hCards = s.cards.map((c, ci) => {
        const artSrc = ART_MAP[c.palette] || ART_FALLBACK[ci % ART_FALLBACK.length];
        const icSrc = ICONS[c.icon] || ICONS.foundry;
        return {
          brand: c.brand, icon: c.icon, cap: c.cap, cta: c.cta,
          target: c.group ? goGroup(c.group) : goSlide(c.slide || "00-2"),
          art: `<img class="st-art st-art-img" src="${artSrc}" alt="" aria-hidden="true"><div class="st-scrim" aria-hidden="true"></div><div class="st-center-emblem" aria-hidden="true"><img src="${icSrc}" alt=""></div>`
        };
      });
      const promos = s.promos || [];
      const h1Html = esc(s.headline || "").split(String.fromCharCode(10)).join("<br>");
      return `
        <div class="slide ly-stripe">
          <div class="st-head">
            <div class="st-head-l">
              <h1>${h1Html}</h1>
              <button class="st-cta" data-go-idx="${goSlide("00-2")}" type="button"><span>시작하기</span><span class="chev">›</span></button>
            </div>
            <div class="st-head-r">
              <p>${esc(s.lead || "")}</p>
              <div class="st-nav">
                <button class="st-nav-btn" id="stPrev" type="button" aria-label="이전 카드"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg></button>
                <button class="st-nav-btn" id="stNext" type="button" aria-label="다음 카드"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg></button>
              </div>
            </div>
          </div>
          <div class="st-track" id="stTrack">
            ${hCards.map((c, idx) => `
              <button class="st-card" style="--i:${idx}" data-go-idx="${c.target}" type="button">
                <div class="st-vis">${c.art}<div class="st-brand"><span class="st-brand-ic"><img src="${ICONS[c.icon] || ICONS.foundry}" alt="${esc(c.brand)}"></span><span>${esc(c.brand)}</span></div></div>
                <p class="st-cap">${esc(c.cap)}</p>
                <span class="st-link"><span>${esc(c.cta)}</span><span class="chev">›</span></span>
              </button>
            `).join("")}
          </div>
          <div class="st-bottom">
            ${promos.map((pr, pi) => `
              <button class="st-promo" data-go-idx="${goSlide(pr.slide)}" type="button">
                <div class="st-promo-txt"><p><strong>${esc(pr.title)}</strong> ${esc(pr.desc)}</p></div>
                <span class="st-link"><span>${esc(pr.cta)}</span><span class="chev">›</span></span>
                <svg class="st-prism" viewBox="0 0 220 120" preserveAspectRatio="none" aria-hidden="true">
                  <defs><linearGradient id="prh${pi}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${pr.tone === 'amber' ? '#FDE047' : '#A855F7'}"/><stop offset="55%" stop-color="${pr.tone === 'amber' ? '#F59E0B' : '#635BFF'}"/><stop offset="100%" stop-color="${pr.tone === 'amber' ? '#F97316' : '#EC4899'}"/></linearGradient></defs>
                  <polygon points="75,0 220,0 220,120 18,120" fill="url(#prh${pi})"/>
                </svg>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
    const cards = [
      {
        brand: "GitHub Copilot",
        icon: "copilot",
        cap: "Ask · Plan · Agent 모드를 작업 범위와 크레딧 기준으로 분기합니다.",
        cta: "지형도 보기",
        target: goGroup("01"),
        art: `<svg class="st-art" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="g1a" cx="50%" cy="44%" r="54%">
              <stop offset="0%" stop-color="#FF7A59"/><stop offset="45%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#0B0F1A"/>
            </radialGradient>
            <radialGradient id="g1b" cx="50%" cy="44%" r="36%">
              <stop offset="0%" stop-color="#FDE047" stop-opacity=".85"/><stop offset="60%" stop-color="#EC4899" stop-opacity=".55"/><stop offset="100%" stop-color="transparent"/>
            </radialGradient>
            <filter id="blur1"><feGaussianBlur stdDeviation="12"/></filter>
          </defs>
          <rect width="320" height="340" fill="#0B0F1A"/>
          <g filter="url(#blur1)">
            <circle cx="160" cy="112" r="46" fill="url(#g1a)"/>
            <circle cx="204" cy="146" r="46" fill="url(#g1a)"/>
            <circle cx="186" cy="196" r="46" fill="url(#g1a)"/>
            <circle cx="134" cy="196" r="46" fill="url(#g1a)"/>
            <circle cx="116" cy="146" r="46" fill="url(#g1a)"/>
            <circle cx="160" cy="158" r="36" fill="url(#g1b)"/>
          </g>
        </svg>`
      },
      {
        brand: "VS Code",
        icon: "vscode",
        cap: "지시 파일과 Plan 모드로 권한 경계와 설계 기준을 먼저 고정합니다.",
        cta: "지시 체계 보기",
        target: goGroup("02"),
        art: `<svg class="st-art" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="g2bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1E3A8A"/><stop offset="52%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#0F172A"/>
            </linearGradient>
            <radialGradient id="g2glow" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stop-color="#FF5E7E"/><stop offset="55%" stop-color="#7C3AED" stop-opacity=".75"/><stop offset="100%" stop-color="transparent"/>
            </radialGradient>
          </defs>
          <rect width="320" height="340" fill="url(#g2bg)"/>
          <rect x="44" y="34" width="210" height="128" rx="12" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.22)"/>
          <rect x="64" y="58" width="110" height="10" rx="5" fill="rgba(255,255,255,.32)"/>
          <rect x="64" y="80" width="150" height="8" rx="4" fill="rgba(255,255,255,.18)"/>
          <rect x="64" y="98" width="128" height="8" rx="4" fill="rgba(255,255,255,.18)"/>
          <circle cx="160" cy="215" r="118" fill="url(#g2glow)"/>
          <path d="M0 250 Q160 190 320 250 L320 340 L0 340 Z" fill="#0B1226" opacity=".68"/>
        </svg>`
      },
      {
        brand: "GitHub PR",
        icon: "pr",
        cap: "AI 1차 스크리닝과 사람 설계 승인의 이중 리뷰로 결함을 걸러냅니다.",
        cta: "PR 리뷰 보기",
        target: goGroup("04"),
        art: `<svg class="st-art" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="g3bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0F2C33"/><stop offset="55%" stop-color="#1E5B63"/><stop offset="100%" stop-color="#0A1E24"/>
            </linearGradient>
            <linearGradient id="g3w" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#5EEAD4" stop-opacity=".18"/><stop offset="50%" stop-color="#E2E8F0" stop-opacity=".32"/><stop offset="100%" stop-color="#38BDF8" stop-opacity=".12"/>
            </linearGradient>
          </defs>
          <rect width="320" height="340" fill="url(#g3bg)"/>
          <path d="M-20 80 C80 40 200 130 340 70 L340 160 C210 210 90 120 -20 170 Z" fill="url(#g3w)"/>
          <path d="M-20 175 C90 130 220 230 340 165 L340 255 C210 300 100 210 -20 255 Z" fill="url(#g3w)" opacity=".75"/>
          <g fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".92">
            <circle cx="116" cy="116" r="18"/><circle cx="116" cy="216" r="18"/><circle cx="204" cy="216" r="18"/>
            <path d="M116 134 V198"/><path d="M150 116 H184 C195 116 204 125 204 136 V198"/>
          </g>
        </svg>`
      },
      {
        brand: "GitHub Actions",
        icon: "actions",
        cap: "pytest와 정책 발행 게이트를 PR마다 자동 검증해 병합을 통제합니다.",
        cta: "CI 게이트 보기",
        target: goGroup("06"),
        art: `<svg class="st-art" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="g4glow" cx="56%" cy="48%" r="48%">
              <stop offset="0%" stop-color="#FB7185"/><stop offset="50%" stop-color="#9D174D" stop-opacity=".55"/><stop offset="100%" stop-color="#0D0D14"/>
            </radialGradient>
            <pattern id="g4dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <rect x="4" y="4" width="3.5" height="3.5" rx="1" fill="#A855F7" opacity=".45"/>
            </pattern>
          </defs>
          <rect width="320" height="340" fill="#0D0D14"/>
          <rect width="320" height="340" fill="url(#g4dots)"/>
          <circle cx="176" cy="160" r="145" fill="url(#g4glow)"/>
          <path d="M176 92 C178 136 196 154 240 156 C196 158 178 176 176 220 C174 176 156 158 112 156 C156 154 174 136 176 92 Z" fill="#FFFFFF"/>
        </svg>`
      },
      {
        brand: "Azure OIDC",
        icon: "azure_app",
        cap: "장기 비밀키 없이 Entra ID 단기 토큰으로 App Service에 자동 배포합니다.",
        cta: "OIDC 배포 보기",
        target: goGroup("07"),
        art: `<svg class="st-art" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="g5bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#071A33"/><stop offset="55%" stop-color="#0C4A6E"/><stop offset="100%" stop-color="#082F49"/>
            </linearGradient>
            <linearGradient id="g5beam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity=".85"/><stop offset="100%" stop-color="#2563EB" stop-opacity=".1"/>
            </linearGradient>
          </defs>
          <rect width="320" height="340" fill="url(#g5bg)"/>
          <polygon points="40,340 165,65 245,65 135,340" fill="url(#g5beam)"/>
          <polygon points="150,340 245,120 315,120 225,340" fill="#7DD3FC" opacity=".28"/>
          <circle cx="185" cy="145" r="46" fill="none" stroke="#E0F2FE" stroke-width="2" opacity=".45"/>
        </svg>`
      },
      {
        brand: "Linear",
        icon: "linear",
        cap: "이슈부터 PR·CI·배포까지 연결된 팀 협업 규칙을 확정하고 마무리합니다.",
        cta: "협업 규칙 보기",
        target: goGroup("08"),
        art: `<svg class="st-art" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="g6glow" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stop-color="#34D399" stop-opacity=".75"/><stop offset="55%" stop-color="#4F46E5" stop-opacity=".45"/><stop offset="100%" stop-color="#111322"/>
            </radialGradient>
          </defs>
          <rect width="320" height="340" fill="#111322"/>
          <circle cx="160" cy="154" r="135" fill="url(#g6glow)"/>
          <g stroke="rgba(255,255,255,.22)" stroke-width="1.5">
            <line x1="0" y1="90" x2="320" y2="210"/><line x1="0" y1="130" x2="320" y2="250"/><line x1="0" y1="170" x2="320" y2="290"/>
          </g>
        </svg>`
      }
    ];

    return `
      <div class="slide ly-stripe">
        <div class="st-head">
          <div class="st-head-l">
            <h1>코드를 맡기고,<br>흐름으로 검증한다</h1>
            <button class="st-cta" data-go-idx="${goSlide("00-2")}" type="button">
              <span>시작하기</span><span class="chev">›</span>
            </button>
          </div>
          <div class="st-head-r">
            <p>GitHub Copilot과 Azure로 이슈 설계부터 코드 리뷰, CI 게이트, 무비밀키 배포까지 하나의 검증 흐름으로 연결합니다.</p>
            <div class="st-nav">
              <button class="st-nav-btn" id="stPrev" type="button" aria-label="이전 카드">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
              </button>
              <button class="st-nav-btn" id="stNext" type="button" aria-label="다음 카드">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div class="st-track" id="stTrack">
          ${cards.map((c, idx) => `
            <button class="st-card" style="--i:${idx}" data-go-idx="${c.target}" type="button">
              <div class="st-vis">
                ${c.art}
                <div class="st-brand">
                  <span class="st-brand-ic"><img src="${ICONS[c.icon]}" alt="${esc(c.brand)}"></span>
                  <span>${esc(c.brand)}</span>
                </div>
              </div>
              <p class="st-cap">${esc(c.cap)}</p>
              <span class="st-link"><span>${esc(c.cta)}</span><span class="chev">›</span></span>
            </button>
          `).join("")}
        </div>

        <div class="st-bottom">
          <button class="st-promo" data-go-idx="${goSlide("00-2")}" type="button">
            <div class="st-promo-txt">
              <p><strong>에이전트 거버넌스.</strong> AI 도입 53.9% 대비 이익 기여 6%의 간극을 메우는 4단계 통제 체계를 확인합니다.</p>
            </div>
            <span class="st-link"><span>살펴보기</span><span class="chev">›</span></span>
            <svg class="st-prism" viewBox="0 0 220 120" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pr1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#A855F7"/><stop offset="55%" stop-color="#635BFF"/><stop offset="100%" stop-color="#EC4899"/>
                </linearGradient>
              </defs>
              <polygon points="75,0 220,0 220,120 18,120" fill="url(#pr1)"/>
              <polygon points="118,0 220,0 220,120 68,120" fill="#4F46E5" opacity=".32"/>
            </svg>
          </button>

          <button class="st-promo" data-go-idx="${goSlide("00-3")}" type="button">
            <div class="st-promo-txt">
              <p><strong>전체 흐름 요약.</strong> Linear 이슈에서 Copilot, PR 리뷰, Actions CI, Azure OIDC까지 이어지는 구조를 한눈에 봅니다.</p>
            </div>
            <span class="st-link"><span>요약 보기</span><span class="chev">›</span></span>
            <svg class="st-prism" viewBox="0 0 220 120" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pr2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#FDE047"/><stop offset="55%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#F97316"/>
                </linearGradient>
              </defs>
              <polygon points="72,0 220,0 220,120 20,120" fill="url(#pr2)"/>
              <polygon points="115,0 220,0 220,120 155,120" fill="#EA580C" opacity=".35"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }

  if (s.layout === "why-what-how") {
    const arrSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>`;
    const pipeHtml = s.pipeline.map((p, i) => `
      <div class="pipe-node">
        <div class="pipe-ic"><img src="${ICONS[p.icon]}" alt="${esc(p.name)}"></div>
        <div class="pipe-name">${enrich(p.name)}</div>
        <div class="pipe-art">${enrich(p.artifact)}</div>
      </div>
      ${i < s.pipeline.length - 1 ? `<div class="pipe-arr">${arrSvg}</div>` : ""}
    `).join("");

    return `
      <div class="slide ly-why">
        <div class="ly-why-head">
          <h1>${esc(s.title)}</h1>
          <p>${esc(s.subtitle)}</p>
        </div>
        <div class="why-bento">
          <div class="why-top">
            <div class="wb-box">
              <div class="wb-hdr">
                <span class="wb-tag">목표</span>
                <span class="wb-sub">${esc(s.goal_sub || "5일 프로젝트의 기준 뼈대")}</span>
              </div>
              <div class="why-vs">
                <div class="vs-pill bad"><span class="vs-ic">✕</span><span>${esc(s.vs_bad || "빠른 코드 생성")}</span></div>
                <div class="g-arr">${arrSvg}</div>
                <div class="vs-pill good"><span class="vs-ic">✓</span><span>${esc(s.vs_good || "이슈·PR·배포 이력")}</span></div>
              </div>
              ${(s.roadmap && s.roadmap.length) ? `<div class="rm-track">${s.roadmap.map(r => `<div class="rm-node ${r.active ? "on" : ""}"><span class="rm-date">${esc(r.date)}</span><span class="rm-lbl">${esc(r.label)}</span></div>`).join("")}</div>` : ""}${(s.outcomes && s.outcomes.length) ? `<div class="wb-outcomes">${s.outcomes.map((oc, oi) => `<div class="wb-oc-row"><span class="wb-oc-num">0${oi+1}</span><span>${esc(oc)}</span></div>`).join("")}</div>` : ""}
              </div>

            <div class="wb-box">
              <div class="wb-hdr">
                <span class="wb-tag">원칙</span>
                <span class="wb-sub">${esc(s.principle_sub || "3대 안전 게이트")}</span>
              </div>
              <div class="gate-list">
                ${s.gates.map(gt => `
                  <div class="gate-row">
                    <div class="g-bad">${enrich(gt.bad)}</div>
                    <div class="g-arr">${arrSvg}</div>
                    <div class="g-good">${enrich(gt.good)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="wb-box">
            <div class="wb-hdr">
              <span class="wb-tag">흐름</span>
              <span class="wb-sub">${esc(s.flow_sub || "실습용 가상 데이터 1사이클 파이프라인")}</span>
            </div>
            <div class="pipe-row">${pipeHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  if (s.layout === "toc") {
    const periods = DECK.filter(x => x.group_id !== "00");
    return `
      <div class="slide ly-toc">
        <div class="toc-left">
          <h1>목차</h1>
          <p>각 파트는 섹션 브레이크, 개념 시각화, 실제 UI 화면, 실습용 가상 데이터 기반 실습 미션으로 구성됩니다.</p>
        </div>
        <div class="toc-grid">
          ${periods.map(p => {
            const target = FLAT.find(f => f.group.group_id === p.group_id).idx;
            return `
              <button class="toc-item" data-go-idx="${target}" type="button">
                
                <span class="toc-txt">
                  <div class="toc-t">${esc(p.label)}</div>
                  <div class="toc-s"><img src="${ICONS[p.icon]}" alt="${esc(p.product)}"><span>${esc(p.time)}</span></div>
                </span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  if (s.layout === "comparison") {
    const n = s.cards.length;
    const cls = n === 5 ? "c5" : (n === 4 ? "c4" : "c3");
    return `
      <div class="slide ly-comp">
        <div class="ly-comp-head">
          <h1>${esc(s.title)}</h1>
          <p>${enrich(s.subtitle)}</p>
        </div>
        <div class="comp-row ${cls}">
          ${s.cards.map(c => `
            <div class="c-card">
              <div class="c-ic"><img src="${ICONS[c.icon]}" alt="${esc(c.name)}"></div>
              <span class="c-tag">${esc(c.tag)}</span>
              <h3>${esc(c.name)}</h3>
              <p>${enrich(c.desc)}</p>
            </div>
          `).join("")}
        </div>
        ${s.scope_note ? `<div class="scope-strip">${enrich(s.scope_note)}</div>` : ""}
      </div>
    `;
  }

  if (s.layout === "section") {
    const bgKey = (s.theme === "violet") ? "bg_ms_indigo" : "bg_ms_azure";
    const subButtons = g.slides.slice(1).map((sub, i) => {
      const fIdx = FLAT.find(f => f.slide.id === sub.id).idx;
      return `<button class="sec-jump-btn" data-go-idx="${fIdx}" type="button"><span>${esc(sub.short)}</span><span>→</span></button>`;
    }).join("");
    return `
      <div class="slide ly-section th-${esc(s.theme || "blue")}">
        <img class="sec-bg" src="${IMGS[bgKey]}" alt="" aria-hidden="true">
        <div class="sec-scrim" aria-hidden="true"></div>
        <div class="sec-left">
          <div class="sec-meta-row">
            <div class="sec-chip"><img src="${ICONS[g.icon]}" alt="${esc(g.product)}"><span>${esc(g.product)}</span></div>
            <span class="sec-time">${esc(g.time)}</span>
          </div>
          <h1>${esc(g.label)}</h1>
          <p class="goal">${enrich(s.goal)}</p>
        </div>
        <div class="sec-right">
          <div class="sec-jumps-lbl">이 파트 구성</div>
          <div class="sec-jumps">${subButtons}</div>
        </div>
      </div>
    `;
  }

  if (s.layout === "visual-16x9") {
    const stageInner = s.widget
      ? renderInteractiveWidget(s.widget, false)
      : `<img loading="lazy" src="${IMGS[s.img]}" alt="${esc(s.title)}" data-zoom="1">`;
    return `
      <div class="slide ly-visual">
        <div class="vis-head">
          <div><h1>${enrich(s.title)}</h1></div>
        </div>
        <div class="vis-stage${s.widget ? " is-widget" : ""}">
          ${stageInner}
        </div>
        <div class="vis-note">${enrich(s.note)}</div>
      </div>
    `;
  }

  if (s.layout === "ax-governance") {
    const ORG_SVGS = {
      mckinsey: `<svg viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="5" fill="#051C2C"/><path d="M5 17V7l4.2 6.2L13.4 7v10h-2V11.2L9.2 14.5 7 11.2V17H5zm10.6 0V7H19v1.8h-1.4v8.2h-2z" fill="#fff"/></svg>`,
      gartner: `<svg viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="5" fill="#002856"/><path d="M12.4 11.2h6.1v5.8h-1.8l-.3-1.4a5.4 5.4 0 0 1-4.2 1.7c-3.5 0-6-2.5-6-5.8s2.5-5.8 6.1-5.8c2.6 0 4.6 1.2 5.4 3.2l-2 .8c-.5-1.2-1.7-2-3.4-2-2.3 0-3.9 1.6-3.9 3.8s1.6 3.8 3.9 3.8c1.9 0 3.3-1 3.6-2.5h-3.5v-1.6z" fill="#fff"/></svg>`,
      bok: `<svg viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="5" fill="#1E3A8A"/><path d="M12 5L4.5 9h15L12 5zm-5.5 5.5v6h2v-6h-2zm4.5 0v6h2v-6h-2zm4.5 0v6h2v-6h-2zM4.5 18v1.5h15V18h-15z" fill="#fff"/></svg>`,
      kef: `<svg viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="5" fill="#334155"/><path d="M5 18V8l5-2.5V18H5zm7 0V10l7-3v11h-7z" fill="#fff" opacity=".92"/></svg>`,
      axyz: `<svg viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="5" fill="#2563EB"/><path d="M6 17l4.5-10h3L18 17h-2.3l-.9-2.2H9.2L8.3 17H6zm4-4.2h4l-2-4.8-2 4.8z" fill="#fff"/></svg>`
    };
    const renderIco = (key, alt="") => {
      if (ICONS[key]) return `<img src="${ICONS[key]}" alt="${esc(alt)}">`;
      if (ORG_SVGS[key]) return ORG_SVGS[key];
      return `<img src="${ICONS.shield}" alt="">`;
    };
    const titleHtml = esc(s.title).replace("에이전트 거버넌스", "<em>에이전트 거버넌스</em>");
    return `
      <div class="slide ly-ax">
        <div class="ly-ax-head">
          <h1>${titleHtml}</h1>
          <p>${esc(s.subtitle)}</p>
        </div>
        <div class="ax-grid">
          <div class="ax-panel">
            <div class="ax-panel-hdr">
              <span class="ax-kicker">${esc(s.kicker_left || "2026 AX REALITY GAP")}</span>
              <span class="ax-panel-sub">${esc(s.sub_left || "도입은 급증, 실질 이익은 6%")}</span>
            </div>
            ${s.chart_type === "cost-collapse" ? `
            <div class="ax-custom-chart">
              <svg class="ax-svg-viz" viewBox="0 0 460 184" role="img" aria-label="2년간 동일 성능 추론 비용 1/169 하락 곡선">
                <defs>
                  <linearGradient id="costGrad1231" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#635BFF" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="#635BFF" stop-opacity="0.02"/>
                  </linearGradient>
                </defs>
                <line x1="44" y1="24" x2="436" y2="24" stroke="#CBD5E1" stroke-dasharray="4 4"/>
                <line x1="44" y1="84" x2="436" y2="84" stroke="#E2E8F0" stroke-dasharray="4 4"/>
                <line x1="44" y1="144" x2="436" y2="144" stroke="#94A3B8"/>
                <text x="36" y="28" text-anchor="end" font-size="11" fill="#64748B" font-weight="600">100%</text>
                <text x="36" y="88" text-anchor="end" font-size="11" fill="#64748B" font-weight="600">50%</text>
                <text x="36" y="148" text-anchor="end" font-size="11" fill="#64748B" font-weight="600">0%</text>
                <path d="M 68 26 C 142 36, 178 122, 240 134 C 302 142, 355 143, 412 143 L 412 144 L 68 144 Z" fill="url(#costGrad1231)"/>
                <path d="M 68 26 C 142 36, 178 122, 240 134 C 302 142, 355 143, 412 143" fill="none" stroke="#635BFF" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="68" cy="26" r="5.5" fill="#0F172A" stroke="#fff" stroke-width="2"/>
                <circle cx="240" cy="134" r="5.5" fill="#4F46E5" stroke="#fff" stroke-width="2"/>
                <circle cx="412" cy="143" r="6" fill="#0A2540" stroke="#fff" stroke-width="2"/>
                <rect x="82" y="12" width="76" height="22" rx="11" fill="#0F172A"/>
                <text x="120" y="27" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">기준 100%</text>
                <rect x="192" y="96" width="96" height="24" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
                <text x="240" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4F46E5">7.7% (1/13)</text>
                <rect x="318" y="102" width="110" height="26" rx="13" fill="#FFFFFF" stroke="#0A2540"/>
                <text x="373" y="119" text-anchor="middle" font-size="12" font-weight="800" fill="#0A2540">0.6% (1/169)</text>
                <text x="68" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">기준 시점</text>
                <text x="240" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1년 후</text>
                <text x="412" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0A2540">2년 후 (현재)</text>
              </svg>
              <div class="ax-shift-strip">
                <div class="ax-shift-card">
                  <div class="ax-shift-tag">과거 전략</div>
                  <div class="ax-shift-txt">단일 고가 모델 고정 호출 · 프롬프트 수동 실험</div>
                </div>
                <div class="ax-shift-card new">
                  <div class="ax-shift-tag">2026+ 실무 전환</div>
                  <div class="ax-shift-txt">소형·라우팅 모델 + 스키마 · 쿼터 거버넌스</div>
                </div>
              </div>
            </div>
            ` : s.chart_type === "agent-ecosystem" ? `
            <div class="ax-custom-chart">
              <svg class="ax-svg-viz" viewBox="0 0 460 116" role="img" aria-label="MCP 월 7억 다운로드 및 M365 에이전트 15배 확산 추이">
                <defs>
                  <linearGradient id="ecoGrad0105" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#0EA5E9"/>
                    <stop offset="60%" stop-color="#4F46E5"/>
                    <stop offset="100%" stop-color="#7C3AED"/>
                  </linearGradient>
                  <linearGradient id="ecoFill0105" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#4F46E5" stop-opacity="0.24"/>
                    <stop offset="100%" stop-color="#4F46E5" stop-opacity="0.02"/>
                  </linearGradient>
                </defs>
                <rect x="28" y="80" width="32" height="18" rx="4" fill="#CBD5E1"/>
                <rect x="78" y="68" width="32" height="30" rx="4" fill="#93C5FD"/>
                <rect x="128" y="50" width="32" height="48" rx="4" fill="#60A5FA"/>
                <rect x="178" y="28" width="32" height="70" rx="4" fill="#4F46E5"/>
                <path d="M 244 92 C 288 88, 336 62, 424 18 L 424 98 L 244 98 Z" fill="url(#ecoFill0105)"/>
                <path d="M 244 92 C 288 88, 336 62, 424 18" fill="none" stroke="url(#ecoGrad0105)" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="424" cy="18" r="5.5" fill="#4F46E5" stroke="#fff" stroke-width="2"/>
                <rect x="26" y="10" width="142" height="24" rx="12" fill="#0F172A"/>
                <text x="97" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">MCP 월 7억 다운로드</text>
                <rect x="280" y="10" width="132" height="24" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
                <text x="346" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">M365 에이전트 15x</text>
                <text x="118" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">표준 도구 생태계 폭발</text>
                <text x="334" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">기업 업무 에이전트 확산</text>
              </svg>
              <div class="ax-gate-matrix">
                <div class="ax-gate-row">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">읽기 전용 도구 (File Search · Docs MCP)</span>
                    <span class="ax-gate-sub">allowed_tools 최소 허용 목록 · 근거 인용</span>
                  </div>
                  <span class="ax-gate-pill ok">자동 허용</span>
                </div>
                <div class="ax-gate-row">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">로컬 함수 (Function Calling)</span>
                    <span class="ax-gate-sub">내 앱 실행 · 안전 오류 복구 · 10분 만료 방어</span>
                  </div>
                  <span class="ax-gate-pill mid">앱 통제 실행</span>
                </div>
                <div class="ax-gate-row warn">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">쓰기 · 발송 · 결제 도구 (Write MCP / API)</span>
                    <span class="ax-gate-sub">부작용 직전 mcp_approval_request 중단</span>
                  </div>
                  <span class="ax-gate-pill block">HITL 승인 필수</span>
                </div>
              </div>
            </div>
            ` : s.chart_type === "ops-reliability" ? `
            <div class="ax-custom-chart">
              <svg class="ax-svg-viz" viewBox="0 0 460 118" role="img" aria-label="프로덕션 AI 3대 운영 SLO 및 레드팀 차단 기준">
                <rect x="14" y="10" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2"/>
                <text x="82" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F6CBD">RUN SUCCESS SLO</text>
                <text x="82" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#0F172A">&gt;= 95%</text>
                <text x="82" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">미달 시 Canary 롤백</text>

                <rect x="162" y="10" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2"/>
                <text x="230" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">P95 LATENCY</text>
                <text x="230" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#0F172A">&lt;= 10s</text>
                <text x="230" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">OTel 워터폴 병목 경보</text>

                <rect x="310" y="10" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
                <text x="378" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">RED TEAM ASR</text>
                <text x="378" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#0F172A">&lt;= 5%</text>
                <text x="378" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">초과 시 CI 릴리스 차단</text>
              </svg>
              <div class="ax-gate-matrix">
                <div class="ax-gate-row">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">품질 게이트 (Foundry Evaluations)</span>
                    <span class="ax-gate-sub">Groundedness · Relevance · Task Adherence &gt;= 4.0</span>
                  </div>
                  <span class="ax-gate-pill ok">CI 차단선</span>
                </div>
                <div class="ax-gate-row">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">실시간 방어 (Content Safety · PII 마스킹)</span>
                    <span class="ax-gate-sub">Prompt Shields 간접 인젝션 차단 · OTel 전송 전 PII 제거</span>
                  </div>
                  <span class="ax-gate-pill mid">런타임 보호</span>
                </div>
                <div class="ax-gate-row warn">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">한국 AI 기본법 (2026.01.22 시행)</span>
                    <span class="ax-gate-sub">제31조 사전 고지 · X-AI-Generated 헤더 · 제34조 인간 감독</span>
                  </div>
                  <span class="ax-gate-pill block">법적 의무</span>
                </div>
              </div>
            </div>
            ` : s.chart_type === "team-delivery-cadence" ? `
            <div class="ax-custom-chart">
              <svg class="ax-svg-viz" viewBox="0 0 460 118" role="img" aria-label="5일 기업 프로젝트 3대 협업 규격">
                <rect x="14" y="10" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2"/>
                <text x="82" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F6CBD">ACCOUNTABLE</text>
                <text x="82" y="68" text-anchor="middle" font-size="25" font-weight="900" fill="#0F172A">1명 고정</text>
                <text x="82" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">산출물당 단일 책임</text>

                <rect x="162" y="10" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2"/>
                <text x="230" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">PR SIZE LIMIT</text>
                <text x="230" y="68" text-anchor="middle" font-size="25" font-weight="900" fill="#0F172A">&lt;= 400줄</text>
                <text x="230" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">이슈 연결 · 2건 승인</text>

                <rect x="310" y="10" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
                <text x="378" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">VERTICAL SLICE</text>
                <text x="378" y="68" text-anchor="middle" font-size="25" font-weight="900" fill="#0F172A">Day 2</text>
                <text x="378" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">E2E 1기능 첫 관통</text>
              </svg>
              <div class="ax-gate-matrix">
                <div class="ax-gate-row">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">기획 · 설계 계약 (1p PRD · ADR-001)</span>
                    <span class="ax-gate-sub">정량 성공 지표 · Non-Goals · 롤백 기준 Day 1 PR 합의</span>
                  </div>
                  <span class="ax-gate-pill ok">Day 1 고정</span>
                </div>
                <div class="ax-gate-row">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">병렬 개발 계약 (OpenAPI 3.1 + Mock)</span>
                    <span class="ax-gate-sub">/api/v1/chat · citations · X-AI-Generated 헤더 선확정</span>
                  </div>
                  <span class="ax-gate-pill mid">계약 우선</span>
                </div>
                <div class="ax-gate-row warn">
                  <div class="ax-gate-left">
                    <span class="ax-gate-title">릴리스 · 데모 3중 안전망 (Day 4 동결)</span>
                    <span class="ax-gate-sub">ACA 라이브 URL + 90초 백업 영상 + 아키텍처 원페이저</span>
                  </div>
                  <span class="ax-gate-pill block">필수 게이트</span>
                </div>
              </div>
            </div>
            ` : `
            <div class="ax-bars">
              ${s.bars.map(b => `
                <div class="ax-bar-row">
                  <div class="ax-bar-top">
                    <span class="ax-bar-lbl">
                      ${esc(b.label)}
                      <span class="ax-org">${ORG_SVGS[b.org_key] || ""}${esc(b.org)}</span>
                    </span>
                    <span class="ax-bar-val ${b.tone === "warn" ? "warn" : ""}">${esc(b.val)}</span>
                  </div>
                  <div class="ax-track"><div class="ax-fill ${esc(b.tone)}" style="width:${b.pct}%"></div></div>
                </div>
              `).join("")}
            </div>
            <div class="ax-shift-strip">
              <div class="ax-shift-card">
                <div class="ax-shift-tag">격차의 원인</div>
                <div class="ax-shift-txt">코드 생성만 자동화하고 규칙 · 리뷰 · CI · 배포 통제가 빠진 상태</div>
              </div>
              <div class="ax-shift-card new">
                <div class="ax-shift-tag">오늘의 목표</div>
                <div class="ax-shift-txt">우측 4단계 거버넌스 게이트로 AI 산출물을 팀 품질 기준에 고정</div>
              </div>
            </div>
            `}
            <div class="ax-src-line">출처 · AX-Report 2026 · Microsoft</div>
          </div>
          <div class="ax-panel">
            <div class="ax-panel-hdr">
              <span class="ax-kicker">${esc(s.kicker_right || "12/30 AGENT GOVERNANCE")}</span>
              <span class="ax-panel-sub">${esc(s.sub_right || "오늘 하루 만에 구축하는 4단계 통제")}</span>
            </div>

            <div class="ax-steps">
              ${s.steps.map(st => `
                <div class="ax-step">
                  <div class="ax-step-ico">${renderIco(st.icon, st.title)}</div>
                  <div class="ax-step-body">
                    <h3>${esc(st.title)}</h3>
                    <p>${enrich(st.desc)}</p>
                  </div>
                  <span class="ax-step-tag">${esc(st.period)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (s.layout === "dark-spotlight") {
    const hlHtml = esc(s.headline || s.title || "").split(String.fromCharCode(10)).join("<br>");
    const pts = s.points || s.items || [];
    return `
      <div class="slide ly-dark ly-dark-ed">
        <div class="dk-ed-left">
          <div class="dk-kicker">${esc(s.kicker_txt || s.short || "핵심 원칙")}</div>
          <h1>${hlHtml}</h1>
          ${s.sub ? `<p class="dk-sub">${enrich(s.sub)}</p>` : ""}
        </div>
        <div class="dk-ed-right">
          ${pts.map((pt, pi) => `
            <div class="dk-ed-item">
              <div class="dk-ed-num">0${pi + 1}</div>
              <div class="dk-ed-body">
                <h3>${enrich(pt.t || pt.title || "")}</h3>
                <p>${enrich(pt.d || pt.desc || "")}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (s.layout === "ui-stack") {
    return `
      <div class="slide ly-uistack">
        <div class="vis-head"><div><h1>${esc(s.title)}</h1></div></div>
        <div class="ui-cards">
          ${s.items.map(it => `
            <div class="ui-win">
              <div class="ui-shot-box">
                <div class="ui-bar"><span class="ui-dot"></span><span class="ui-dot"></span><span class="ui-dot"></span><span>${esc(it.window)}</span></div>
                <img loading="lazy" src="${IMGS[it.img]}" alt="${esc(it.window)}" data-zoom="1">
              </div>
              <div class="ui-cap-col">${enrich(it.cap)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (s.layout === "ui-asym") {
    return `
      <div class="slide ly-uiasym">
        <div class="vis-head"><div><h1>${esc(s.title)}</h1></div></div>
        <div class="asym-grid">
          <div class="asym-left">
            <div class="ribbon-frame">
              <img loading="lazy" src="${IMGS[s.ribbon_img]}" alt="GitHub PR Copilot Review Request" data-zoom="1">
              <span>${enrich(s.ribbon_cap)}</span>
            </div>
            <ul class="asym-bullets">${s.bullets.map(b => `<li>${enrich(b)}</li>`).join("")}</ul>
          </div>
          <div class="asym-right">
            <img loading="lazy" src="${IMGS[s.card_img]}" alt="GitHub PR Review Comment" data-zoom="1">
            <span>${enrich(s.card_cap)}</span>
          </div>
        </div>
      </div>
    `;
  }

  if (s.layout === "ui-portal") {
    return `
      <div class="slide ly-portal">
        <div class="vis-head"><div><h1>${esc(s.title)}</h1></div></div>
        <div class="portal-frame">
          <img loading="lazy" src="${IMGS[s.img]}" alt="Azure App Service Continuous Deployment" data-zoom="1">
          <span style="font-size:14px;color:var(--muted);font-weight:600">Azure Portal · Create Web App · Deployment 탭 (원본 비율 2.88:1 유지 · 클릭 시 확대)</span>
        </div>
        <div class="portal-steps">
          ${s.steps.map(stItem => `
            <div class="p-step-card">
              <div class="p-step-n">${esc(stItem.n)}</div>
              <h3>${esc(stItem.t)}</h3>
              <p>${enrich(stItem.d)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (s.layout === "practice-split") {
    const fileBtns = (s.files || []).map(fn => `<button class="file-pill" data-open-file="${esc(fn)}" type="button">${esc(fn)}</button>`).join("");
    const normSteps = (s.steps || []).map((item, i) => {
      if (typeof item === "string") return { t: item, d: "", img: s.lab_img, widget: s.lab_widget || "", cap: s.lab_cap || "" };
      return {
        t: item.t || "",
        d: item.d || "",
        img: item.img || s.lab_img,
        widget: item.widget || "",
        cap: item.cap || item.t || s.lab_cap || ""
      };
    });
    const hasMultiScreens = normSteps.some(st => (st.img && st.img !== normSteps[0].img) || (st.widget !== normSteps[0].widget));
    const first = normSteps[0] || { t: s.title, d: "", img: s.lab_img, widget: s.lab_widget || "", cap: s.lab_cap || "" };
    const totalSt = normSteps.length || 1;
    return `
      <div class="slide ly-practice">
        <div class="pr-topbar">
          <h1>${esc(s.title)}</h1>
          ${fileBtns ? `<div class="pr-files-inline"><span class="pr-files-lbl">실습 파일</span><div class="file-btns">${fileBtns}</div></div>` : ""}
        </div>
        <div class="pr-body">
          <div class="pr-col">
            <div class="pr-col-lbl">실습 단계 ${hasMultiScreens ? "(단계 클릭 시 화면 전환)" : ""}</div>
            <div class="pr-steps">
              ${normSteps.map((stp, i) => hasMultiScreens ? `
                <button class="pr-step is-btn ${i === 0 ? "active" : ""}" type="button" data-step-idx="${i}">
                  <b>0${i + 1}</b>
                  <div class="pr-step-txt">
                    <span class="pr-step-t">${enrich(stp.t)}</span>
                    ${stp.d ? `<span class="pr-step-d">${enrich(stp.d)}</span>` : ""}
                  </div>
                </button>
              ` : `
                <div class="pr-step">
                  <b>0${i + 1}</b>
                  <div class="pr-step-txt">
                    <span class="pr-step-t">${enrich(stp.t)}</span>
                    ${stp.d ? `<span class="pr-step-d">${enrich(stp.d)}</span>` : ""}
                  </div>
                </div>
              `).join("")}
            </div>
            <div class="pr-active-note">
              <div class="pr-note-tag">현재 단계 핵심</div>
              <div class="pr-note-txt" id="prMainCap">${esc(first.cap || s.lab_cap || "")}</div>
            </div>
          </div>
          <div class="pr-shot-col">
            <div class="pr-stage-head">
              <div class="pr-stage-l">
                <span class="pr-stage-badge" id="prStageBadge">01 / 0${totalSt} 단계</span>
                <span class="pr-stage-title" id="prStageTitle">${esc(first.t)}</span>
              </div>
              <span class="pr-stage-hint" id="prStageHint">${first.widget ? "항목 클릭 시 상태 전환" : "이미지 클릭 시 확대"}</span>
            </div>
            <div class="pr-img-wrap${first.widget ? " is-widget" : ""}" id="prStageWrap">
              ${first.widget ? renderInteractiveWidget(first.widget, true) : `<img id="prMainImg" loading="lazy" src="${IMGS[first.img] || IMGS[s.lab_img]}" alt="${esc(first.cap || s.title)}" data-zoom="1">`}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="slide ly-closing">
      <img class="hero-bg" src="${IMGS.bg_ms_hero}" alt="" aria-hidden="true">
      <div class="hero-scrim" aria-hidden="true"></div>
      <div class="close-inner">
        <div class="ms-brand-lockup">
          <img src="${ICONS.microsoft}" alt="Microsoft">
          <span class="ms-name">Microsoft AI 엔지니어</span>
          <span class="ms-sep"></span>
          <span class="ms-date">${esc(s.next_label || "Next · 2026.12.31 Foundry LLM")}</span>
        </div>
        <h1>${esc(s.headline_top || "오늘의 산출물,")}<br><span class="ms-grad">${esc(s.headline_accent || "내일의 시작점.")}</span></h1>
        <p>${enrich(s.desc || "Linear 이슈에서 Copilot Agent 개발, PR 이중 리뷰, Actions CI, Azure OIDC 배포까지 완주한 이 저장소를 12/31 Microsoft Foundry LLM 실습에서 그대로 이어받습니다.")}</p>
        <button class="hud-btn pri" data-go-idx="0" type="button">표지로 돌아가기</button>
      </div>
    </div>
  `;
}


/* ===== INTERACTIVE ARCHITECTURE & FLOW WIDGETS (PHASE 1) ===== */
function renderInteractiveWidget(widgetId, compact) {
  const cls = "iw-root" + (compact ? " iw-compact" : "");
  if (widgetId === "toolbox-before-after") {
    return `
      <div class="${cls}" data-iw-id="toolbox-before-after" data-state="before">
        <div class="iw-bar">
          <div class="iw-seg" role="tablist" aria-label="전환 상태 비교">
            <button type="button" class="iw-seg-btn is-active is-warn" role="tab" aria-selected="true" data-iw-action="mode" data-iw-val="before">Before · 개별 연결 파편화</button>
            <button type="button" class="iw-seg-btn" role="tab" aria-selected="false" data-iw-action="mode" data-iw-val="after">After · 중앙 Foundry Toolbox</button>
          </div>
          <div class="iw-status is-warn" data-iw-el="status">인증 키 복제 · 감사 추적 불가</div>
        </div>

        <div class="iw-stage iw-ba-stage" data-iw-el="stage">
          <div class="iw-ba-view is-show" data-iw-view="before">
            <div class="iw-ba-grid">
              <div class="iw-ba-col">
                <div class="iw-col-lbl">에이전트 (각자 인증 보유)</div>
                <div class="iw-node"><b>DraftWriter</b><span>API Key A · OpenAPI v1 복제</span></div>
                <div class="iw-node"><b>PolicyReviewer</b><span>API Key B · MCP URL 하드코딩</span></div>
                <div class="iw-node"><b>OpsAssistant</b><span>API Key C · 구버전 스펙 혼재</span></div>
              </div>
              <div class="iw-ba-mid iw-ba-mid-before">
                <div class="iw-col-lbl">파편화된 개별 경로</div>
                <div class="iw-link-row is-warn"><span class="iw-line"></span><span class="iw-link-lbl">중복 키 #1 · 로테이션 누락</span><span class="iw-arrow">-></span></div>
                <div class="iw-link-row is-warn"><span class="iw-line"></span><span class="iw-link-lbl">중복 키 #2 · 호출 로그 분산</span><span class="iw-arrow">-></span></div>
                <div class="iw-link-row is-warn"><span class="iw-line"></span><span class="iw-link-lbl">중복 키 #3 · 권한 범위 불명</span><span class="iw-arrow">-></span></div>
              </div>
              <div class="iw-ba-col">
                <div class="iw-col-lbl">외부 도구 · 데이터</div>
                <div class="iw-node"><b>사내 REST API</b><span>OpenAPI 스펙</span></div>
                <div class="iw-node"><b>사내 문서 · DB</b><span>검색 · 조회</span></div>
                <div class="iw-node"><b>외부 MCP 서버</b><span>티켓 · 업무 쓰기</span></div>
              </div>
            </div>
            <div class="iw-metrics">
              <div class="iw-metric"><b class="is-warn">키 복제 위험</b><span>에이전트마다 비밀키를 따로 관리해 만료 시 일괄 장애</span></div>
              <div class="iw-metric"><b class="is-warn">감사 사각지대</b><span>누가 어떤 도구를 호출했는지 중앙 추적 불가</span></div>
              <div class="iw-metric"><b class="is-warn">스펙 드리프트</b><span>도구 변경 시 모든 에이전트 코드를 개별 수정</span></div>
            </div>
          </div>

          <div class="iw-ba-view" data-iw-view="after">
            <div class="iw-ba-grid iw-ba-grid-after">
              <div class="iw-ba-col">
                <div class="iw-col-lbl">에이전트 (키 미보유)</div>
                <div class="iw-node"><b>DraftWriter</b><span>단일 MCP 엔드포인트 참조</span></div>
                <div class="iw-node"><b>PolicyReviewer</b><span>단일 MCP 엔드포인트 참조</span></div>
                <div class="iw-node"><b>OpsAssistant</b><span>단일 MCP 엔드포인트 참조</span></div>
              </div>
              <div class="iw-ba-hub">
                <div class="iw-hub-kicker">SINGLE MCP ENDPOINT</div>
                <div class="iw-hub-title">Foundry Toolbox</div>
                <div class="iw-hub-list">
                  <div class="iw-hub-item"><b>Project Connection</b><span>인증 키 · OAuth를 중앙 금고에 격리</span></div>
                  <div class="iw-hub-item"><b>Tool Search · 큐레이션</b><span>검증된 버전만 카탈로그로 노출</span></div>
                  <div class="iw-hub-item"><b>에이전트 거버넌스</b><span>호출 감사 로그 · 권한 경계 일원화</span></div>
                </div>
              </div>
              <div class="iw-ba-col">
                <div class="iw-col-lbl">연결된 도구 자산</div>
                <div class="iw-node"><b>사내 REST API</b><span>Project Connection 위임</span></div>
                <div class="iw-node"><b>사내 문서 · DB</b><span>읽기 전용 인덱스</span></div>
                <div class="iw-node"><b>외부 MCP 서버</b><span>승인 게이트 연동</span></div>
              </div>
            </div>
            <div class="iw-metrics">
              <div class="iw-metric"><b class="is-ok">인증 단일 지점</b><span>키 로테이션을 Connection 1곳에서 즉시 반영</span></div>
              <div class="iw-metric"><b class="is-ok">전수 감사 로그</b><span>모든 도구 호출과 실행 주체를 중앙에서 기록</span></div>
              <div class="iw-metric"><b class="is-ok">즉시 재사용</b><span>팀 내 모든 에이전트가 동일 도구 카탈로그 공유</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (widgetId === "toolbox-6tools") {
    const tools = [
      { id: "file_search", cat: "지식", name: "File Search", exec: "Foundry 관리형 런타임", auth: "프로젝트 벡터 스토어 (읽기 전용)", use: "사내 규정 PDF · 정책 문서(HS-POL) 근거 검색 및 인용", gov: "인덱스 문서 접근 권한을 프로젝트 단위로 격리" },
      { id: "foundry_iq", cat: "지식", name: "Foundry IQ", exec: "Foundry 관리형 검색 엔진", auth: "Azure AI Search Managed Identity", use: "대규모 사내 지식 베이스 하이브리드 검색 · 최신 문서 동기화", gov: "문서 단위 ACL과 출처 URL 반환 필수 확인" },
      { id: "web_search", cat: "지식", name: "Web Search", exec: "Foundry 관리형 외부 검색", auth: "Foundry 서비스 내장 커넥터", use: "최신 공식 문서 · 외부 기술 동향 실시간 조회", gov: "외부 웹 결과의 프롬프트 인젝션 가능성을 검토 단계에서 차단" },
      { id: "code_interp", cat: "실행", name: "Code Interpreter", exec: "격리된 샌드박스 컨테이너", auth: "네트워크 차단된 임시 실행 환경", use: "CSV 분석 · 요금 계산 검산 · 차트 생성 등 결정적 연산", gov: "세션 종료 시 임시 파일 파기, 외부 네트워크 호출 불가" },
      { id: "openapi", cat: "외부 REST", name: "OpenAPI Tool", exec: "외부 REST 서버 (Foundry 호출)", auth: "Project Connection (API Key · OAuth)", use: "Harbor 사내 주문 조회 · ERP · CRM REST API 연동", gov: "쓰기(POST/DELETE) 엔드포인트는 HITL 승인 경계와 분리" },
      { id: "mcp", cat: "외부 서버", name: "MCP Server", exec: "외부 MCP 서버 (Streamable HTTP)", auth: "Toolbox 중앙 인증 · OAuth / Token", use: "표준 프로토콜로 다수 도구를 동적 발견(Tool Search) 및 호출", gov: "신뢰된 서버만 화이트리스트 등록, 호출 로그 중앙 감사" }
    ];
    const first = tools[0];
    return `
      <div class="${cls}" data-iw-id="toolbox-6tools">
        <div class="iw-t6-wrap">
          <div class="iw-t6-list" role="tablist" aria-label="Foundry 6대 도구 선택">
            ${tools.map((t, i) => `
              <button type="button" class="iw-t6-btn ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-iw-action="tool" data-iw-val="${t.id}">
                <span class="iw-t6-cat">${t.cat}</span>
                <b>${t.name}</b>
                <span class="iw-t6-sub">${t.exec}</span>
              </button>
            `).join("")}
          </div>
          <div class="iw-t6-detail" data-iw-el="detail">
            <div class="iw-t6-flow">
              <div class="iw-t6-step"><span>01</span><b>Agent 요청</b></div>
              <span class="iw-arrow">-></span>
              <div class="iw-t6-step is-focus"><span>02 · 실행 주체</span><b data-iw-field="exec">${first.exec}</b></div>
              <span class="iw-arrow">-></span>
              <div class="iw-t6-step"><span>03</span><b>근거 · 결과 반환</b></div>
            </div>
            <div class="iw-t6-title-row">
              <span class="iw-t6-kicker" data-iw-field="cat">${first.cat}</span>
              <h3 data-iw-field="name">${first.name}</h3>
            </div>
            <div class="iw-t6-cards">
              <div class="iw-t6-card"><b>인증 · 권한 경계</b><p data-iw-field="auth">${first.auth}</p></div>
              <div class="iw-t6-card"><b>핵심 활용 시나리오</b><p data-iw-field="use">${first.use}</p></div>
              <div class="iw-t6-card"><b class="is-warn">에이전트 거버넌스 포인트</b><p data-iw-field="gov">${first.gov}</p></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (widgetId === "seq-hitl-flow") {
    return `
      <div class="${cls}" data-iw-id="seq-hitl-flow" data-decision="approve">
        <div class="iw-bar">
          <div class="iw-seg" role="tablist" aria-label="HITL 승인 분기 시뮬레이션">
            <button type="button" class="iw-seg-btn is-active is-ok" role="tab" aria-selected="true" data-iw-action="decision" data-iw-val="approve">승인 (Approve)</button>
            <button type="button" class="iw-seg-btn" role="tab" aria-selected="false" data-iw-action="decision" data-iw-val="reject">거절 · 수정 요청 (Reject)</button>
          </div>
          <div class="iw-status is-ok" data-iw-el="status">결과: EXECUTED_WITH_APPROVAL</div>
        </div>

        <div class="iw-stage iw-seq-stage">
          <div class="iw-seq-track">
            <div class="iw-seq-node">
              <span class="iw-seq-num">01</span>
              <b>입력 요청</b>
              <p>업무 티켓 · 규정 질의 수신</p>
            </div>
            <span class="iw-arrow">-></span>
            <div class="iw-seq-node">
              <span class="iw-seq-num">02 · Agent 1</span>
              <b>DraftWriter</b>
              <p>File Search로 사내 규정 근거 인용 · 초안 생성</p>
            </div>
            <span class="iw-arrow">-></span>
            <div class="iw-seq-node">
              <span class="iw-seq-num">03 · Agent 2</span>
              <b>PolicyReviewer</b>
              <p>인용 누락 시 BLOCKED_BY_REVIEWER 즉시 차단</p>
            </div>
            <span class="iw-arrow">-></span>
            <div class="iw-seq-node is-gate">
              <span class="iw-seq-num">04 · GATE</span>
              <b>HITL 승인 게이트</b>
              <p>ApprovalRequiredAIFunction · 실행 직전 대기</p>
            </div>
          </div>

          <div class="iw-seq-branches">
            <div class="iw-branch is-active" data-iw-branch="approve">
              <div class="iw-branch-hdr"><b class="is-ok">분기 A · 승인 (Approve)</b><span class="iw-mono">EXECUTED_WITH_APPROVAL</span></div>
              <div class="iw-branch-flow">
                <span>사람 승인 확정</span><span class="iw-arrow">-></span>
                <span>쓰기 도구 실행 (MCPStreamableHTTPTool)</span><span class="iw-arrow">-></span>
                <span>승인자 · 시각 감사 로그 기록</span>
              </div>
            </div>
            <div class="iw-branch" data-iw-branch="reject">
              <div class="iw-branch-hdr"><b class="is-warn">분기 B · 거절 · 수정 요청 (Reject)</b><span class="iw-mono">BLOCKED_OR_REVISE</span></div>
              <div class="iw-branch-flow">
                <span>쓰기 호출 즉시 중단 (외부 변경 0건)</span><span class="iw-arrow">-></span>
                <span>검토 코멘트 반환</span><span class="iw-arrow">-></span>
                <span>DraftWriter 초안 재작성 루프</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (widgetId === "cadence-5day") {
    const days = [
      { day: "Day 1", tag: "계약 고정", title: "문제 정의 · API 계약 · 골든셋 확정", badge: "설계 기준일", deliv: "PRD_mini.md · OpenAPI/JSON 계약 · RACI 매트릭스 · 평가 골든셋 10건", owner: "PM · Tech Lead (전체 합의)", gate: "스키마 변경 동결 및 Linear 핵심 티켓 8~12건 담당자(A) 지정 완료" },
      { day: "Day 2", tag: "E2E 관통", title: "수직 슬라이스(Vertical Slice) 1기능 끝까지 관통", badge: "수직 슬라이스", deliv: "입력 -> API -> 모델 호출 -> 화면 출력까지 동작하는 최소 E2E PR", owner: "Backend · Frontend · AI Eng", gate: "실제 저장소 PR 머지 및 Actions CI 기본 테스트 녹색 통과" },
      { day: "Day 3", tag: "Agent·Eval", title: "에이전트 도구 연결 · HITL 승인 · 자동 평가", badge: "품질 검증일", deliv: "Toolbox/MCP 연결 · Approval 게이트 · Foundry Eval 기준 점수표", owner: "AI Eng · QA", gate: "골든셋 통과율 목표 달성 및 근거 누락 차단 테스트 통과" },
      { day: "Day 4", tag: "Red Team·동결", title: "레드팀 점검 · ACA 배포 · 코드 동결(Code Freeze)", badge: "코드 동결", deliv: "Red Team 공격 결과표 · Azure Container Apps 스테이징 배포", owner: "Security · DevOps · Tech Lead", gate: "치명적 보안 결함 0건, 18:00 코드 동결 후 버그 수정만 허용" },
      { day: "Day 5", tag: "데모·회고", title: "라이브 데모 리허설 · 발표 · 팀 회고", badge: "최종 인도", deliv: "5분 라이브 데모 시나리오 · 운영 이관 체크리스트 · KPT 회고록", owner: "팀 전원 · 발표 담당자", gate: "실시간 데모 성공 및 실패 대비 폴백 영상 · 수치 근거 확보" }
    ];
    const first = days[0];
    return `
      <div class="${cls}" data-iw-id="cadence-5day">
        <div class="iw-day-tabs" role="tablist" aria-label="5일 MVP 실행 리듬">
          ${days.map((d, i) => `
            <button type="button" class="iw-day-btn ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-iw-action="day" data-iw-val="${i}">
              <b>${d.day}</b>
              <span>${d.tag}</span>
            </button>
          `).join("")}
        </div>
        <div class="iw-stage iw-day-stage">
          <div class="iw-day-head">
            <div>
              <span class="iw-day-kicker" data-iw-field="badge">${first.day} · ${first.badge}</span>
              <h3 data-iw-field="title">${first.title}</h3>
            </div>
            <div class="iw-day-prog" data-iw-field="prog">1 / 5 단계</div>
          </div>
          <div class="iw-day-grid">
            <div class="iw-day-card"><b>핵심 산출물 (Deliverable)</b><p data-iw-field="deliv">${first.deliv}</p></div>
            <div class="iw-day-card"><b>주도 직무 (Owner · RACI)</b><p data-iw-field="owner">${first.owner}</p></div>
            <div class="iw-day-card"><b class="is-ok">당일 통과 게이트 (Exit Gate)</b><p data-iw-field="gate">${first.gate}</p></div>
          </div>
          <div class="iw-day-rail">
            ${days.map((d, i) => `
              <div class="iw-rail-seg ${i === 0 ? "is-active" : ""}" data-iw-rail="${i}">
                <span class="iw-rail-bar"></span>
                <span class="iw-rail-lbl">${d.day} ${d.tag}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  if (widgetId === "structured-output-flow") {
    const pitfalls = [
      { id: "p1", label: "함정 1 · 선택 필드 누락", title: "Strict 모드에서는 모든 필드가 required", bad: "class TicketRoute(BaseModel):\n    intent: str\n    note: str = None  # required 누락 -> 400 오류", good: "class TicketRoute(BaseModel):\n    intent: IntentEnum\n    note: str | None  # nullable + required 충족", tip: "선택 값은 default 생략 대신 union(| None)으로 선언해 JSON Schema required 배열에 포함시킵니다." },
      { id: "p2", label: "함정 2 · 추가 키 허용", title: "additionalProperties: false 미선언", bad: "class TicketRoute(BaseModel):\n    intent: IntentEnum\n    # extra 기본값 'ignore' -> strict 거부", good: "class TicketRoute(BaseModel):\n    model_config = ConfigDict(extra='forbid')\n    intent: IntentEnum", tip: "Pydantic v2에서 ConfigDict(extra='forbid')를 지정하면 additionalProperties: false가 자동 생성됩니다." },
      { id: "p3", label: "함정 3 · Refusal 미검사", title: "output_parsed 접근 전 refusal 선검사 누락", bad: "res = client.responses.parse(...)\nroute = res.output_parsed\nreturn route.intent  # refusal 시 None 크래시", good: "if msg.refusal:\n    return fallback_route(reason=msg.refusal)\nroute = res.output_parsed", tip: "안전 정책 거절 시 모델은 스키마 대신 refusal 텍스트를 반환합니다. 반드시 먼저 분기해야 합니다." },
      { id: "p4", label: "함정 4 · 자유 문자열 분류", title: "라우팅 · 우선순위 필드에 일반 str 사용", bad: "intent: str      # '환불', 'refund', '환불요청' 혼재\npriority: str    # 후속 if 분기 누락 발생", good: "class Intent(str, Enum):\n    BILLING = 'billing'\n    TECH = 'tech'\nintent: Intent   # 토큰 생성 단계에서 집합 고정", tip: "Constrained Decoding은 Enum/Literal 집합 외의 토큰 자체를 차단해 파싱 안정성을 보장합니다." }
    ];
    const first = pitfalls[0];
    return `
      <div class="${cls}" data-iw-id="structured-output-flow">
        <div class="iw-so-pipe">
          <div class="iw-so-step"><span>01</span><b>Pydantic 스키마</b><small>Enum · extra='forbid'</small></div>
          <span class="iw-arrow">-></span>
          <div class="iw-so-step"><span>02</span><b>Strict JSON Schema</b><small>모든 필드 required</small></div>
          <span class="iw-arrow">-></span>
          <div class="iw-so-step is-focus"><span>03</span><b>responses.parse()</b><small>Constrained Decoding</small></div>
          <span class="iw-arrow">-></span>
          <div class="iw-so-step"><span>04</span><b>Refusal 선검사</b><small>거절 폴백 / 파싱 확정</small></div>
        </div>

        <div class="iw-so-tabs" role="tablist" aria-label="실무 4대 함정 선택">
          ${pitfalls.map((p, i) => `
            <button type="button" class="iw-so-tab ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-iw-action="pitfall" data-iw-val="${i}">${p.label}</button>
          `).join("")}
        </div>

        <div class="iw-stage iw-so-stage">
          <div class="iw-so-title" data-iw-field="title">${first.title}</div>
          <div class="iw-so-compare">
            <div class="iw-so-box">
              <div class="iw-so-box-hdr is-warn">위험 패턴 (실패 원인)</div>
              <pre class="iw-code" data-iw-field="bad">${esc(first.bad)}</pre>
            </div>
            <div class="iw-so-box">
              <div class="iw-so-box-hdr is-ok">안전 패턴 (Strict 통과)</div>
              <pre class="iw-code" data-iw-field="good">${esc(first.good)}</pre>
            </div>
          </div>
          <div class="iw-so-tip" data-iw-field="tip">${first.tip}</div>
        </div>
      </div>
    `;
  }
  return "";
}

function bindInteractiveWidgets(scope) {
  const rootEl = scope || document;
  const toolsData = {
    file_search: { cat: "지식", name: "File Search", exec: "Foundry 관리형 런타임", auth: "프로젝트 벡터 스토어 (읽기 전용)", use: "사내 규정 PDF · 정책 문서(HS-POL) 근거 검색 및 인용", gov: "인덱스 문서 접근 권한을 프로젝트 단위로 격리" },
    foundry_iq: { cat: "지식", name: "Foundry IQ", exec: "Foundry 관리형 검색 엔진", auth: "Azure AI Search Managed Identity", use: "대규모 사내 지식 베이스 하이브리드 검색 · 최신 문서 동기화", gov: "문서 단위 ACL과 출처 URL 반환 필수 확인" },
    web_search: { cat: "지식", name: "Web Search", exec: "Foundry 관리형 외부 검색", auth: "Foundry 서비스 내장 커넥터", use: "최신 공식 문서 · 외부 기술 동향 실시간 조회", gov: "외부 웹 결과의 프롬프트 인젝션 가능성을 검토 단계에서 차단" },
    code_interp: { cat: "실행", name: "Code Interpreter", exec: "격리된 샌드박스 컨테이너", auth: "네트워크 차단된 임시 실행 환경", use: "CSV 분석 · 요금 계산 검산 · 차트 생성 등 결정적 연산", gov: "세션 종료 시 임시 파일 파기, 외부 네트워크 호출 불가" },
    openapi: { cat: "외부 REST", name: "OpenAPI Tool", exec: "외부 REST 서버 (Foundry 호출)", auth: "Project Connection (API Key · OAuth)", use: "Harbor 사내 주문 조회 · ERP · CRM REST API 연동", gov: "쓰기(POST/DELETE) 엔드포인트는 HITL 승인 경계와 분리" },
    mcp: { cat: "외부 서버", name: "MCP Server", exec: "외부 MCP 서버 (Streamable HTTP)", auth: "Toolbox 중앙 인증 · OAuth / Token", use: "표준 프로토콜로 다수 도구를 동적 발견(Tool Search) 및 호출", gov: "신뢰된 서버만 화이트리스트 등록, 호출 로그 중앙 감사" }
  };
  const daysData = [
    { day: "Day 1", tag: "계약 고정", title: "문제 정의 · API 계약 · 골든셋 확정", badge: "설계 기준일", deliv: "PRD_mini.md · OpenAPI/JSON 계약 · RACI 매트릭스 · 평가 골든셋 10건", owner: "PM · Tech Lead (전체 합의)", gate: "스키마 변경 동결 및 Linear 핵심 티켓 8~12건 담당자(A) 지정 완료" },
    { day: "Day 2", tag: "E2E 관통", title: "수직 슬라이스(Vertical Slice) 1기능 끝까지 관통", badge: "수직 슬라이스", deliv: "입력 -> API -> 모델 호출 -> 화면 출력까지 동작하는 최소 E2E PR", owner: "Backend · Frontend · AI Eng", gate: "실제 저장소 PR 머지 및 Actions CI 기본 테스트 녹색 통과" },
    { day: "Day 3", tag: "Agent·Eval", title: "에이전트 도구 연결 · HITL 승인 · 자동 평가", badge: "품질 검증일", deliv: "Toolbox/MCP 연결 · Approval 게이트 · Foundry Eval 기준 점수표", owner: "AI Eng · QA", gate: "골든셋 통과율 목표 달성 및 근거 누락 차단 테스트 통과" },
    { day: "Day 4", tag: "Red Team·동결", title: "레드팀 점검 · ACA 배포 · 코드 동결(Code Freeze)", badge: "코드 동결", deliv: "Red Team 공격 결과표 · Azure Container Apps 스테이징 배포", owner: "Security · DevOps · Tech Lead", gate: "치명적 보안 결함 0건, 18:00 코드 동결 후 버그 수정만 허용" },
    { day: "Day 5", tag: "데모·회고", title: "라이브 데모 리허설 · 발표 · 팀 회고", badge: "최종 인도", deliv: "5분 라이브 데모 시나리오 · 운영 이관 체크리스트 · KPT 회고록", owner: "팀 전원 · 발표 담당자", gate: "실시간 데모 성공 및 실패 대비 폴백 영상 · 수치 근거 확보" }
  ];
  const pitfallsData = [
    { title: "Strict 모드에서는 모든 필드가 required", bad: "class TicketRoute(BaseModel):\n    intent: str\n    note: str = None  # required 누락 -> 400 오류", good: "class TicketRoute(BaseModel):\n    intent: IntentEnum\n    note: str | None  # nullable + required 충족", tip: "선택 값은 default 생략 대신 union(| None)으로 선언해 JSON Schema required 배열에 포함시킵니다." },
    { title: "additionalProperties: false 미선언", bad: "class TicketRoute(BaseModel):\n    intent: IntentEnum\n    # extra 기본값 'ignore' -> strict 거부", good: "class TicketRoute(BaseModel):\n    model_config = ConfigDict(extra='forbid')\n    intent: IntentEnum", tip: "Pydantic v2에서 ConfigDict(extra='forbid')를 지정하면 additionalProperties: false가 자동 생성됩니다." },
    { title: "output_parsed 접근 전 refusal 선검사 누락", bad: "res = client.responses.parse(...)\nroute = res.output_parsed\nreturn route.intent  # refusal 시 None 크래시", good: "if msg.refusal:\n    return fallback_route(reason=msg.refusal)\nroute = res.output_parsed", tip: "안전 정책 거절 시 모델은 스키마 대신 refusal 텍스트를 반환합니다. 반드시 먼저 분기해야 합니다." },
    { title: "라우팅 · 우선순위 필드에 일반 str 사용", bad: "intent: str      # '환불', 'refund', '환불요청' 혼재\npriority: str    # 후속 if 분기 누락 발생", good: "class Intent(str, Enum):\n    BILLING = 'billing'\n    TECH = 'tech'\nintent: Intent   # 토큰 생성 단계에서 집합 고정", tip: "Constrained Decoding은 Enum/Literal 집합 외의 토큰 자체를 차단해 파싱 안정성을 보장합니다." }
  ];

  rootEl.querySelectorAll(".iw-root").forEach(widget => {
    const id = widget.dataset.iwId;
    if (id === "toolbox-before-after") {
      widget.querySelectorAll('[data-iw-action="mode"]').forEach(btn => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.iwVal;
          widget.dataset.state = val;
          widget.querySelectorAll('[data-iw-action="mode"]').forEach(b => {
            const on = b.dataset.iwVal === val;
            b.classList.toggle("is-active", on);
            b.classList.toggle("is-warn", on && val === "before");
            b.classList.toggle("is-pri", on && val === "after");
            b.setAttribute("aria-selected", on ? "true" : "false");
          });
          widget.querySelectorAll("[data-iw-view]").forEach(v => v.classList.toggle("is-show", v.dataset.iwView === val));
          const stEl = widget.querySelector('[data-iw-el="status"]');
          if (stEl) {
            stEl.textContent = val === "before" ? "인증 키 복제 · 감사 추적 불가" : "단일 MCP · 중앙 인증 · 전수 감사";
            stEl.classList.toggle("is-warn", val === "before");
            stEl.classList.toggle("is-ok", val === "after");
          }
        });
      });
    } else if (id === "toolbox-6tools") {
      widget.querySelectorAll('[data-iw-action="tool"]').forEach(btn => {
        btn.addEventListener("click", () => {
          const d = toolsData[btn.dataset.iwVal];
          if (!d) return;
          widget.querySelectorAll('[data-iw-action="tool"]').forEach(b => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", on ? "true" : "false");
          });
          for (const k of ["cat", "name", "exec", "auth", "use", "gov"]) {
            const el = widget.querySelector('[data-iw-field="' + k + '"]');
            if (el) el.textContent = d[k];
          }
        });
      });
    } else if (id === "seq-hitl-flow") {
      widget.querySelectorAll('[data-iw-action="decision"]').forEach(btn => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.iwVal;
          widget.dataset.decision = val;
          widget.querySelectorAll('[data-iw-action="decision"]').forEach(b => {
            const on = b.dataset.iwVal === val;
            b.classList.toggle("is-active", on);
            b.classList.toggle("is-ok", on && val === "approve");
            b.classList.toggle("is-warn", on && val === "reject");
            b.setAttribute("aria-selected", on ? "true" : "false");
          });
          widget.querySelectorAll("[data-iw-branch]").forEach(br => br.classList.toggle("is-active", br.dataset.iwBranch === val));
          const stEl = widget.querySelector('[data-iw-el="status"]');
          if (stEl) {
            stEl.textContent = val === "approve" ? "결과: EXECUTED_WITH_APPROVAL" : "결과: BLOCKED_OR_REVISE (외부 변경 0건)";
            stEl.classList.toggle("is-ok", val === "approve");
            stEl.classList.toggle("is-warn", val === "reject");
          }
        });
      });
    } else if (id === "cadence-5day") {
      const activateDay = (idx) => {
        const d = daysData[idx];
        if (!d) return;
        widget.querySelectorAll('[data-iw-action="day"]').forEach(b => {
          const on = Number(b.dataset.iwVal) === idx;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        widget.querySelectorAll("[data-iw-rail]").forEach(r => {
          const ri = Number(r.dataset.iwRail);
          r.classList.toggle("is-active", ri === idx);
          r.classList.toggle("is-done", ri < idx);
        });
        const setF = (k, v) => { const el = widget.querySelector('[data-iw-field="' + k + '"]'); if (el) el.textContent = v; };
        setF("badge", d.day + " · " + d.badge);
        setF("title", d.title);
        setF("prog", (idx + 1) + " / 5 단계");
        setF("deliv", d.deliv);
        setF("owner", d.owner);
        setF("gate", d.gate);
      };
      widget.querySelectorAll('[data-iw-action="day"]').forEach(btn => {
        btn.addEventListener("click", () => activateDay(Number(btn.dataset.iwVal)));
      });
      widget.querySelectorAll("[data-iw-rail]").forEach(r => {
        r.style.cursor = "pointer";
        r.addEventListener("click", () => activateDay(Number(r.dataset.iwRail)));
      });
    } else if (id === "structured-output-flow") {
      widget.querySelectorAll('[data-iw-action="pitfall"]').forEach(btn => {
        btn.addEventListener("click", () => {
          const d = pitfallsData[Number(btn.dataset.iwVal)];
          if (!d) return;
          widget.querySelectorAll('[data-iw-action="pitfall"]').forEach(b => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", on ? "true" : "false");
          });
          for (const k of ["title", "bad", "good", "tip"]) {
            const el = widget.querySelector('[data-iw-field="' + k + '"]');
            if (el) el.textContent = d[k];
          }
        });
      });
    }
  });
}

function goTo(idx) {
  st.idx = Math.max(0, Math.min(FLAT.length - 1, idx));
  const cur = FLAT[st.idx];
  glossPop.classList.remove("open");
  document.getElementById("slideWrap").innerHTML = renderSlideHtml(cur);
  const gLabel = cur.slide.kicker_txt || cur.slide.short;
  document.getElementById("hudCrumb").innerHTML = `<span>${esc(gLabel)}</span>`;
  document.querySelectorAll("#btnPrev, [data-nav-prev]").forEach(b => { b.disabled = st.idx === 0; });
  document.querySelectorAll("#btnNext, [data-nav-next]").forEach(b => { b.disabled = st.idx === FLAT.length - 1; });
  document.getElementById("lnb").classList.remove("mob-open");

  renderLnb();
  try { renderFloatPanel(); } catch (e) { console.warn("float panel render failed", e); }
  bindSlide();
  syncHash();
}

function bindSlide() {
  bindInteractiveWidgets(document.getElementById('slideWrap'));
  const curSlide = FLAT[st.idx] && FLAT[st.idx].slide;
  if (curSlide && curSlide.layout === "practice-split") {
    const stepBtns = document.querySelectorAll("[data-step-idx]");
    if (stepBtns.length) {
      const normSteps = (curSlide.steps || []).map(item => typeof item === "string"
        ? { t: item, img: curSlide.lab_img, widget: curSlide.lab_widget || "", cap: curSlide.lab_cap || "" }
        : { t: item.t || "", img: item.img || curSlide.lab_img, widget: item.widget || "", cap: item.cap || item.t || curSlide.lab_cap || "" });
      const activateStep = (i) => {
        const target = normSteps[i];
        if (!target) return;
        const wrapEl = document.getElementById("prStageWrap");
        const hintEl = document.getElementById("prStageHint");
        const capEl = document.getElementById("prMainCap");
        const badgeEl = document.getElementById("prStageBadge");
        if (wrapEl) {
          if (target.widget) {
            wrapEl.classList.add("is-widget");
            wrapEl.innerHTML = renderInteractiveWidget(target.widget, true);
            bindInteractiveWidgets(wrapEl);
            if (hintEl) hintEl.textContent = "항목 클릭 시 상태 전환";
          } else {
            wrapEl.classList.remove("is-widget");
            wrapEl.innerHTML = `<img id="prMainImg" loading="lazy" src="${IMGS[target.img] || IMGS[curSlide.lab_img]}" alt="${esc(target.cap || target.t)}" data-zoom="1">`;
            const newImg = wrapEl.querySelector("[data-zoom]");
            if (newImg) newImg.addEventListener("click", () => openZoom(newImg.src, newImg.alt));
            if (hintEl) hintEl.textContent = "이미지 클릭 시 확대";
          }
        }
        if (capEl) capEl.textContent = target.cap || target.t;
        if (badgeEl) badgeEl.textContent = "0" + (i + 1) + " / 0" + normSteps.length + " 단계";
        const titleEl = document.getElementById("prStageTitle");
        if (titleEl) titleEl.textContent = target.t || "";
        stepBtns.forEach(el => el.classList.toggle("active", Number(el.dataset.stepIdx) === i));
      };
      stepBtns.forEach(el => el.addEventListener("click", () => activateStep(Number(el.dataset.stepIdx))));
    }
  }
  const stTrack = document.getElementById("stTrack");
  if (stTrack) {
    const pBtn = document.getElementById("stPrev");
    const nBtn = document.getElementById("stNext");
    const syncNav = () => {
      if (!pBtn || !nBtn) return;
      pBtn.disabled = stTrack.scrollLeft <= 4;
      nBtn.disabled = stTrack.scrollLeft + stTrack.clientWidth >= stTrack.scrollWidth - 6;
    };
    const step = () => {
      const card = stTrack.querySelector(".st-card");
      return card ? card.getBoundingClientRect().width + 16 : 260;
    };
    pBtn?.addEventListener("click", () => stTrack.scrollBy({ left: -step(), behavior: "smooth" }));
    nBtn?.addEventListener("click", () => stTrack.scrollBy({ left: step(), behavior: "smooth" }));
    stTrack.addEventListener("scroll", syncNav, { passive: true });
    setTimeout(syncNav, 60);
  }
  document.querySelectorAll("[data-go-idx]").forEach(el => {
    el.addEventListener("click", () => goTo(Number(el.dataset.goIdx)));
  });
  document.querySelectorAll("[data-zoom]").forEach(img => {
    img.addEventListener("click", () => {
      document.getElementById("zoomImg").src = img.src;
      document.getElementById("zoomBg").classList.add("open");
    });
  });
  document.querySelectorAll("[data-chk]").forEach(cb => {
    cb.addEventListener("change", () => {
      st.checks[cb.dataset.chk] = cb.checked;
      cb.closest(".chk-lbl").classList.toggle("checked", cb.checked);
      saveChecks();
    });
  });
  document.querySelectorAll("[data-open-file]").forEach(btn => {
    btn.addEventListener("click", () => openFileModal(btn.dataset.openFile));
  });
  document.querySelectorAll(".gloss-term").forEach(el => {
    el.addEventListener("mouseenter", () => showGlossary(el));
    el.addEventListener("mouseleave", hideGlossarySoon);
    el.addEventListener("focus", () => showGlossary(el));
    el.addEventListener("blur", hideGlossarySoon);
    el.addEventListener("click", e => { e.stopPropagation(); showGlossary(el); });
  });
}


// Accept both canonical {links, files} and legacy array [{t, u, d}] group resources.
function normalizeGroupResources(raw) {
  const toLink = l => (typeof l === "string" ? { label: l, url: l } : {
    label: l.label || l.t || l.title || l.url || l.u || "",
    url: l.url || l.u || "#",
  });
  if (Array.isArray(raw)) return { links: raw.filter(Boolean).map(toLink), files: [] };
  if (!raw || typeof raw !== "object") return { links: [], files: [] };
  return {
    links: Array.isArray(raw.links) ? raw.links.filter(Boolean).map(toLink) : [],
    files: Array.isArray(raw.files) ? raw.files.filter(f => typeof f === "string") : [],
  };
}

function renderFloatPanel() {
  const g = FLAT[st.idx].group;
  const res = normalizeGroupResources(GROUP_RESOURCES[g.group_id]);
  document.getElementById("fpTitle").textContent = `${g.label} 참고 자료`;
  const linksEl = document.getElementById("fpLinksList");
  const filesEl = document.getElementById("fpFilesList");

  linksEl.innerHTML = res.links.length
    ? res.links.map(l => `<a class="fp-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.label)}</span><span>↗</span></a>`).join("")
    : `<div class="fp-empty">이 파트에 매핑된 외부 링크가 없습니다.</div>`;

  const kitHtml = SESSION.starterKit
    ? `<a class="fp-dl-btn" href="${esc(SESSION.starterKit.url)}" download><span>${esc(SESSION.starterKit.label)}</span><span>↓</span></a>`
    : "";
  filesEl.innerHTML = kitHtml + (res.files.length
    ? res.files.map(fn => `<button class="fp-file-btn" data-fp-file="${esc(fn)}" type="button"><span>${esc(fn)}</span><span>열기</span></button>`).join("")
    : `<div class="fp-empty">이 파트에 매핑된 실습 파일이 없습니다.</div>`);

  filesEl.querySelectorAll("[data-fp-file]").forEach(btn => {
    btn.addEventListener("click", () => openFileModal(btn.dataset.fpFile));
  });
}

function setFloatPanel(open) {
  const panel = document.getElementById("floatPanel");
  const tab = document.getElementById("btnFloatOpen");
  panel.classList.toggle("collapsed", !open);
  tab.classList.toggle("hidden", open);
}

function openFileModal(fname) {
  const card = document.getElementById("modalCard");
  const content = FILES[fname] || "";
  card.innerHTML = `
    <h3>${esc(fname)}</h3>
    <p style="margin:0;color:var(--muted);font-size:14px">${esc(DESC[fname] || "실습 참고 파일")}</p>
    <pre class="modal-pre" id="mFilePre">${esc(content)}</pre>
    <div class="modal-foot">
      <button class="hud-btn pri" id="mCopyBtn" type="button">코드 복사</button>
      <button class="hud-btn" id="mCloseBtn" type="button">닫기</button>
    </div>
  `;
  document.getElementById("mCopyBtn").addEventListener("click", e => copyText(content, e.currentTarget));
  document.getElementById("mCloseBtn").addEventListener("click", closeModals);
  document.getElementById("modalBg").classList.add("open");
}

function openPracticeModal(kind) {
  const g = FLAT[st.idx].group;
  const card = document.getElementById("modalCard");
  if (kind === "warning") {
    card.innerHTML = `
      <h3>${esc(g.label)} 주의사항</h3>
      <p class="modal-warn" style="margin:0">권한 · 과금 · 보안 체크</p>
      <p style="margin:0">${esc(g.warning)}</p>
      <div class="modal-foot"><button class="hud-btn pri" id="mCloseBtn" type="button">확인</button></div>
    `;
  }
  document.getElementById("mCloseBtn").addEventListener("click", closeModals);
  document.getElementById("modalBg").classList.add("open");
}

function closeModals() {
  document.getElementById("modalBg").classList.remove("open");
  document.getElementById("zoomBg").classList.remove("open");
  glossPop.classList.remove("open");
}



document.getElementById("btnFloatOpen").addEventListener("click", () => setFloatPanel(true));
document.getElementById("btnFloatClose").addEventListener("click", () => setFloatPanel(false));
document.querySelectorAll("[data-fp-toggle]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.fpToggle).classList.toggle("closed");
  });
});
document.querySelectorAll("#btnPrev, [data-nav-prev]").forEach(el => el.addEventListener("click", () => goTo(st.idx - 1)));
document.querySelectorAll("#btnNext, [data-nav-next]").forEach(el => el.addEventListener("click", () => goTo(st.idx + 1)));

// Touch swipe navigation (mobile): horizontal swipe on the slide area.
(function bindSwipe() {
  const wrap = document.getElementById("slideWrap");
  if (!wrap) return;
  let sx = 0, sy = 0, stime = 0, tracking = false;
  wrap.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) { tracking = false; return; }
    if (e.target.closest("pre, code, input, textarea, .st-track, .pr-thumbs, .modal-bg, .iw-root button")) { tracking = false; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; stime = Date.now(); tracking = true;
  }, { passive: true });
  wrap.addEventListener("touchend", e => {
    if (!tracking) return;
    tracking = false;
    const tch = e.changedTouches[0];
    const dx = tch.clientX - sx, dy = tch.clientY - sy;
    if (Date.now() - stime > 800) return;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const sel = window.getSelection && window.getSelection();
    if (sel && String(sel).length) return;
    goTo(dx < 0 ? st.idx + 1 : st.idx - 1);
  }, { passive: true });
})();
document.getElementById("btnMobLnb").addEventListener("click", () => document.getElementById("lnb").classList.toggle("mob-open"));

document.getElementById("zoomBg").addEventListener("click", closeModals);
document.addEventListener("click", e => {
  if (!e.target.closest(".gloss-term") && !e.target.closest("#glossPop")) {
    glossPop.classList.remove("open");
  }
});

document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "Escape") closeModals();
  
  else if (e.key === "ArrowRight" || (e.key === " " && !e.target.closest(".iw-root"))) { e.preventDefault(); goTo(st.idx + 1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(st.idx - 1); }
});

function toggleLnb(forceCollapse) {
  const appEl = document.getElementById("app");
  if (!appEl) return;
  const next = typeof forceCollapse === "boolean" ? forceCollapse : !appEl.classList.contains("lnb-collapsed");
  appEl.classList.toggle("lnb-collapsed", next);
}

const btnLnbClose = document.getElementById("btnLnbClose");
if (btnLnbClose) btnLnbClose.addEventListener("click", () => toggleLnb(true));
const btnLnbOpen = document.getElementById("btnLnbOpen");
if (btnLnbOpen) btnLnbOpen.addEventListener("click", () => toggleLnb(false));

const modalBg = document.getElementById("modalBg");
if (modalBg) modalBg.addEventListener("click", e => { if (e.target === modalBg) closeModals(); });

function syncHash() {
  const want = "#slide=" + st.idx;
  if (window.location.hash === want) return;
  try {
    history.replaceState(history.state, "", window.location.pathname + window.location.search + want);
  } catch (e) { /* file:// or sandboxed: ignore */ }
}

function readHashSlide() {
  const m = window.location.hash.match(/slide=(\d+)/);
  if (!m) return 0;
  const n = Number(m[1]);
  return Number.isFinite(n) && n >= 0 && n < FLAT.length ? n : 0;
}

window.addEventListener("hashchange", () => {
  const target = readHashSlide();
  if (target !== st.idx) goTo(target);
});

const msLogoEl = document.getElementById("gnbMsLogo");
if (msLogoEl && ICONS.microsoft) msLogoEl.src = ICONS.microsoft;
goTo(readHashSlide());
})();

(async function () {
  const ICONS = window.resolveSharedIcons("./assets/shared/");

  let DATA = null;
  try {
    const res = await fetch("./assets/portal/sessions.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    DATA = await res.json();
  } catch (e) {
    DATA = window.PORTAL_SESSIONS_FALLBACK || null;
  }
  if (!DATA) return;

  const { days: DAYS, dayOrder: DAY_ORDER, relay: RELAY } = DATA;

  // ---- Session lock config (assets/portal/locks.json) ----
  // locks.json is the single source of truth for public ready / planned status.
  // If it cannot be fetched (file:// preview, network error), fall back to the
  // statuses recorded in sessions.json / sessions-data.js.
  const LOCK_IDS = DAY_ORDER.slice();
  const PUBLISHED = {};
  LOCK_IDS.forEach(did => { PUBLISHED[did] = DAYS[did] && DAYS[did].status === 'ready' ? 'ready' : 'planned'; });
  let LOCKS_UPDATED_AT = '';
  if (window.location.protocol !== 'file:') {
    try {
      const lres = await fetch("./assets/portal/locks.json?t=" + Date.now(), { cache: 'no-store' });
      if (lres.ok) {
        const locks = await lres.json();
        const ls = locks && locks.sessions;
        if (ls && typeof ls === 'object') {
          LOCK_IDS.forEach(did => {
            if (ls[did] === 'ready' || ls[did] === 'planned') PUBLISHED[did] = ls[did];
          });
          LOCKS_UPDATED_AT = String(locks.updatedAt || '');
        }
      }
    } catch (e) { /* keep fallback statuses */ }
  }

  // ---- Instructor unlock gate (client-side convenience gate, not server auth) ----
  const INSTRUCTOR_KEY = "ms_ai_en_instructor_unlocked";
  const AUTH = DATA.instructorAuth || {};
  const AUTH_CONFIGURED = /^[0-9a-f]{64}$/i.test(String(AUTH.passwordHash || ""));
  let instructorUnlocked = false;
  try { instructorUnlocked = sessionStorage.getItem(INSTRUCTOR_KEY) === "1"; } catch (e) {}
  const DECK_EXISTS = {};

  // Instructor-only local draft overrides (never applied for regular visitors)
  const LOCK_DRAFT_KEY = 'ms_ai_en_lock_draft';
  const GH_PAT_KEY = 'ms_ai_en_gh_pat';
  function readLockDraft() {
    if (!instructorUnlocked) return {};
    try {
      const raw = JSON.parse(localStorage.getItem(LOCK_DRAFT_KEY) || 'null');
      const out = {};
      if (raw && typeof raw === 'object') {
        LOCK_IDS.forEach(did => { if (raw[did] === 'ready' || raw[did] === 'planned') out[did] = raw[did]; });
      }
      return out;
    } catch (e) { return {}; }
  }
  function writeLockDraft(draft) {
    try {
      const clean = {};
      LOCK_IDS.forEach(did => { if (draft[did] && draft[did] !== PUBLISHED[did]) clean[did] = draft[did]; });
      if (Object.keys(clean).length) localStorage.setItem(LOCK_DRAFT_KEY, JSON.stringify(clean));
      else localStorage.removeItem(LOCK_DRAFT_KEY);
    } catch (e) {}
  }
  function applyLockStatuses() {
    const draft = readLockDraft();
    LOCK_IDS.forEach(did => {
      if (!DAYS[did]) return;
      DAYS[did].status = (instructorUnlocked && draft[did]) ? draft[did] : PUBLISHED[did];
    });
  }
  function effectiveLockStatus(did) {
    const draft = readLockDraft();
    return (instructorUnlocked && draft[did]) ? draft[did] : PUBLISHED[did];
  }
  applyLockStatuses();

  async function probeDeck(did) {
    const d = DAYS[did];
    if (!d || !d.url) return false;
    const target = d.url.endsWith("/") ? d.url + "index.html" : d.url;
    try {
      const res = await fetch(target, { method: "GET", cache: "no-cache" });
      return res.ok;
    } catch (e) {
      // file:// blocks fetch; fall back to the recorded slide count
      return Number(d.slidesCount) > 0;
    }
  }

  function canOpenDeck(did) {
    const d = DAYS[did];
    if (!d) return false;
    if (d.status === "ready") return true;
    return instructorUnlocked && !!DECK_EXISTS[did];
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  const ARROW_SVG = `<svg class="hover-arrow" viewBox="0 0 10 10" aria-hidden="true">
    <path class="arrow-line" d="M0 5h7" stroke-linecap="round"></path>
    <path class="arrow-tip" d="M3.5 1.5L7 5L3.5 8.5" stroke-linecap="round" stroke-linejoin="round"></path>
  </svg>`;

  function navigateSession(did, slideIdx) {
    const d = DAYS[did];
    if (!d || !canOpenDeck(did)) return;
    if (window.PORTAL_PREVIEW_MODE) {
      openSessionDrawer(did);
      return;
    }
    const hash = typeof slideIdx === "number" && slideIdx > 0 ? `#slide=${slideIdx}` : "";
    window.location.href = d.url + hash;
  }

  // Seamless Luminous White / Cutout Vector Marks (no white box)
  const HERO_MARKS = {
    azure_cloud: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.6 3.5L3 19.5h4.7l1.8-4.5 5.4 4.5h6.1L14.2 3.5H9.6z" fill="#FFFFFF" fill-opacity="0.28"/>
      <path d="M10.1 3.5L3 19.5h4.9l5.3-12.7-3.1-3.3z" fill="#FFFFFF" fill-opacity="0.96"/>
      <path d="M13.2 6.8L9.6 15.6l5.6 3.9H21L13.2 6.8z" fill="#FFFFFF" fill-opacity="0.76"/>
      <path d="M7.9 19.5h13.1l-3.2-3.2H9.3l-1.4 3.2z" fill="#FFFFFF" fill-opacity="0.92"/>
    </svg>`,
    copilot: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.922 16.992c-.861 1.495-5.859 5.023-11.922 5.023-6.063 0-11.061-3.528-11.922-5.023A.641.641 0 0 1 0 16.736v-2.869a.841.841 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.195 10.195 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952 1.399-1.136 3.392-2.093 6.122-2.093 2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.832.832 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256ZM12.172 11h-.344a4.323 4.323 0 0 1-.355.508C10.703 12.455 9.555 13 7.965 13c-1.725 0-2.989-.359-3.782-1.259a2.005 2.005 0 0 1-.085-.104L4 11.741v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.323 4.323 0 0 1-.355-.508h-.016.016Zm.641-2.935c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <path d="M14.5 14.25a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1Zm-5 0a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1Z" fill="#FFFFFF" fill-opacity="0.96"/>
    </svg>`,
    foundry: `<svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.96,11.68s.07-.1.07-.24v-3.87c0-.85.66-1.76,1.59-2.03-.06-.19-.64-2.11-.81-2.65-.17-.56-.67-1.9-1.29-1.9h-.01s-.09.05-.13.13c-.32.58-.46,3.02-.46,4.84v2.26c.27.97.91,3.22.96,3.35,0,0,.05.1.09.1h0Z" fill="#FFFFFF" fill-opacity="0.62"/>
      <path d="M16.01,5.46h-1.81c-1.21,0-2.17,1.09-2.17,2.11v3.87c0,.14-.04.24-.07.24s-.09-.1-.09-.1c0,0,.07.21.17.21h1.98c.62,0,2.48-.61,2.48-2.52v-3.25c0-.41-.24-.55-.49-.55Z" fill="#FFFFFF" fill-opacity="0.80"/>
      <path d="M2.34,17h5.38c2.35,0,3.2-2.03,3.2-3.81v-7.23c0-2.08.19-4.97.61-4.97h-3.23c-.77,0-1.43.82-2.18,2.48-.75,1.66-4.36,11.87-4.52,12.36-.26.79-.02,1.16.74,1.16Z" fill="#FFFFFF" fill-opacity="0.97"/>
    </svg>`,
    rag_search: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10.5" cy="10.5" r="6.8" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-width="2" stroke-opacity="0.96"/>
      <path d="M15.6 15.6L20.5 20.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.96"/>
      <circle cx="10.5" cy="8.2" r="1.4" fill="#FFFFFF" fill-opacity="0.96"/>
      <circle cx="8" cy="12.4" r="1.25" fill="#FFFFFF" fill-opacity="0.82"/>
      <circle cx="13" cy="12.4" r="1.25" fill="#FFFFFF" fill-opacity="0.82"/>
      <path d="M10.5 9.6L8.7 11.4M10.5 9.6L12.3 11.4M9.2 12.4h2.6" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.72"/>
    </svg>`,
    foundry_agent: `<svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.02,15.31l-2.82-1.63c-.66-.38-1.06-1.08-1.06-1.83v-5.69c0-.76.4-1.46,1.06-1.83l1.53-.88c.1-.06.24.01.24.14v9.91c0,.37.1.73.28,1.04.18.32.45.59.78.78h0Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <path d="M10.14,10.59v1.76c0,.76-.4,1.46-1.06,1.83l-1.94,1.12c-.65.38-1.46.38-2.12,0-.33-.19-.59-.46-.78-.78-.18-.31-.28-.67-.28-1.04v-.42c0,.36.39.59.71.4l5.23-3.02c.1-.06.24.01.24.14Z" fill="#FFFFFF" fill-opacity="0.62"/>
      <path d="M16.86,9.53v3.26c0,.76-.4,1.46-1.06,1.83l-4.93,2.84c-.65.38-1.46.38-2.12,0l-1.53-.88c-.1-.06-.1-.21,0-.27l8.59-4.96c.32-.19.58-.45.76-.77.18-.32.28-.68.28-1.06Z" fill="#FFFFFF" fill-opacity="0.90"/>
      <path d="M10.22,7.46l1.53-.88c.65-.38,1.46-.38,2.12,0l1.94,1.12c.65.38,1.06,1.08,1.06,1.83,0,.38-.1.74-.28,1.06-.18.31-.44.58-.76.77l-.36.21c.31-.18.31-.63,0-.81l-5.23-3.02c-.1-.06-.1-.21,0-.27Z" fill="#FFFFFF" fill-opacity="0.62"/>
      <path d="M5.94,2.16l2.82-1.63c.66-.38,1.46-.38,2.12,0l4.93,2.84c.65.38,1.06,1.08,1.06,1.83v1.76c0,.12-.13.2-.24.14L8.04,2.16c-.32-.18-.68-.28-1.05-.28-.37,0-.73.09-1.06.28h0Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <path d="M7.47,8.95l-1.53-.88c-.66-.38-1.06-1.08-1.06-1.83v-2.24c0-.76.4-1.46,1.06-1.83.33-.19.69-.28,1.06-.28s.72.09,1.04.28l.36.21c-.31-.18-.7.05-.7.41v6.04c0,.12-.13.2-.24.14h0Z" fill="#FFFFFF" fill-opacity="0.68"/>
    </svg>`,
    azure_monitor: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9.4" fill="#FFFFFF" fill-opacity="0.10" stroke="#FFFFFF" stroke-width="1.8" stroke-opacity="0.94"/>
      <path d="M5.6 12a6.4 6.4 0 0 1 1.87-4.53" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-opacity="0.58"/>
      <path d="M9.6 6.05A6.4 6.4 0 0 1 14.4 6.05" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-opacity="0.82"/>
      <path d="M16.53 7.47A6.4 6.4 0 0 1 18.4 12" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-opacity="0.98"/>
      <path d="M12 12L17.4 9.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.98"/>
      <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" fill-opacity="0.98"/>
      <path d="M7.5 16.5h9" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.45"/>
    </svg>`,
    finetune: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.45"/>
      <path d="M4 7h6.5M4 12h11.5M4 17h4.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-opacity="0.96"/>
      <circle cx="11.5" cy="7" r="2.5" fill="#FFFFFF" fill-opacity="0.98"/>
      <circle cx="16.5" cy="12" r="2.5" fill="#FFFFFF" fill-opacity="0.98"/>
      <circle cx="9.5" cy="17" r="2.5" fill="#FFFFFF" fill-opacity="0.98"/>
    </svg>`,
    linear: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <mask id="linearCutout">
          <circle cx="12" cy="12" r="9.6" fill="#FFFFFF"/>
          <path d="M4.2 12.8L11.2 19.8M4.6 9.8L14.2 19.4M6.2 7.2L16.8 17.8" stroke="#000000" stroke-width="1.75" stroke-linecap="round"/>
        </mask>
      </defs>
      <circle cx="12" cy="12" r="9.6" fill="#FFFFFF" fill-opacity="0.95" mask="url(#linearCutout)"/>
    </svg>`
  };

  await Promise.all(DAY_ORDER.map(async did => { DECK_EXISTS[did] = await probeDeck(did); }));

  // Render 3-Column Session Cards (all 8 sessions)
  const grid = document.getElementById("sessionGrid");
  grid.innerHTML = DAY_ORDER.map(did => {
    const d = DAYS[did];
    const artSrc = (window.PORTAL_ART_OVERRIDE && window.PORTAL_ART_OVERRIDE[did]) || d.art;
    const markSvg = HERO_MARKS[d.mark || d.icon] || HERO_MARKS.azure_cloud;
    return `
      <article class="story-card" data-day="${esc(did)}" tabindex="0" role="button" aria-label="${esc(d.title)}">
        <div class="story-media">
          <img class="story-art" src="${esc(artSrc)}" alt="${esc(d.title)}" loading="lazy">
          <div class="story-scrim"></div>
          <div class="story-center-emblem" aria-hidden="true">${markSvg}</div>
          <div class="story-lockup">
            <span class="story-brand">${esc(d.shortTitle)}</span>
            <time class="story-date">${esc(d.shortDate)}</time>
          </div>
        </div>
        <div class="story-body">
          <div class="story-actions">
            <span class="stripe-link" data-open-day="${esc(did)}">교안 열기${ARROW_SVG}</span>
            <button class="story-outline-btn" type="button" data-preview-day="${esc(did)}">목차</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Wire card interactions
  grid.querySelectorAll(".story-card").forEach(card => {
    const did = card.dataset.day;
    card.addEventListener("click", e => {
      if (e.target.closest("[data-preview-day]")) {
        e.stopPropagation();
        openSessionDrawer(did);
        return;
      }
      if (canOpenDeck(did)) navigateSession(did, 0);
      else openSessionDrawer(did);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (canOpenDeck(did)) navigateSession(did, 0);
        else openSessionDrawer(did);
      }
    });
  });

  // Drawer Modal for Session Modules & 8-Day Relay Schedule
  const drawerBg = document.getElementById("drawerBg");
  const drawerCard = document.getElementById("drawerCard");

  function closeDrawer() {
    drawerBg.classList.remove("open");
  }

  function openSessionDrawer(did) {
    const d = DAYS[did];
    const ready = d.status === "ready";
    const openable = canOpenDeck(did);
    const deckMissing = instructorUnlocked && !ready && !DECK_EXISTS[did];
    const chipsHtml = (d.chips || []).map(([ic, nm]) =>
      `<span class="drawer-chip"><img src="${esc(ICONS[ic] || "")}" alt=""><span>${esc(nm)}</span></span>`
    ).join("");
    const modsHtml = (d.modules || []).map(m => `
      <button class="mod-btn" type="button" data-jump-slide="${m.startIdx}" ${openable ? "" : "disabled"}>
        <span>${esc(m.label)}</span>
      </button>
    `).join("");

    drawerCard.innerHTML = `
      <div class="drawer-head">
        <div>
          <div class="drawer-kicker">${ready ? "학습 가능" : openable ? "강사 모드 · 열람 가능" : "준비 중"}</div>
          <h2 class="drawer-title">${esc(d.title)}</h2>
        </div>
        <button class="drawer-close" type="button" aria-label="닫기">×</button>
      </div>
      <p style="margin:0;font-size:14.5px;color:var(--ink-muted);line-height:1.6">${esc(d.summary)}</p>
      <div class="drawer-chips">${chipsHtml}</div>
      <div>
        <div style="font-size:12.5px;font-weight:700;color:var(--ink-subtle);margin-bottom:8px">
          ${openable ? "섹션 바로가기" : "예정 커리큘럼 구성"}
        </div>
        <div class="mod-list">${modsHtml}</div>
      </div>
      <div class="drawer-foot">
        <span style="font-size:13px;color:var(--ink-subtle)">산출물: ${esc(d.deliverable)}</span>
        ${openable
          ? `<button class="stripe-cta" type="button" data-drawer-launch="1">교안 열기${ARROW_SVG}</button>`
          : deckMissing
            ? `<span class="nav-pill">교안 파일 준비 중</span>`
            : `<span class="nav-pill">제작 준비 중</span>`}
      </div>
    `;
    drawerCard.querySelector(".drawer-close").addEventListener("click", closeDrawer);
    if (openable) {
      drawerCard.querySelectorAll("[data-jump-slide]").forEach(btn => {
        btn.addEventListener("click", () => navigateSession(did, Number(btn.dataset.jumpSlide)));
      });
      const launchBtn = drawerCard.querySelector("[data-drawer-launch]");
      if (launchBtn) launchBtn.addEventListener("click", () => navigateSession(did, 0));
    }
    drawerBg.classList.add("open");
  }

  function openRelayDrawer() {
    const rowsHtml = RELAY.map((item, idx) => `
      <div class="relay-row ${item.interactive ? "active" : "bridge"}">
        <div class="relay-row-left">
          <span class="relay-row-date">STEP ${String(idx + 1).padStart(2, "0")}</span>
          <span class="relay-row-title">${esc(item.title)}</span>
        </div>
        <span class="relay-row-inst">${item.interactive ? "워크스페이스" : "연계 과정"}</span>
      </div>
    `).join("");

    drawerCard.innerHTML = `
      <div class="drawer-head">
        <div>
          <div class="drawer-kicker">CURRICULUM ROADMAP</div>
          <h2 class="drawer-title">전체 기술 커리큘럼 구성</h2>
        </div>
        <button class="drawer-close" type="button" aria-label="닫기">×</button>
      </div>
      <div class="relay-grid">${rowsHtml}</div>
      <div class="drawer-foot">
        <span style="font-size:13px;color:var(--ink-subtle)">강조 표시된 모듈은 워크스페이스 교안으로 바로 연결됩니다.</span>
        <button class="stripe-cta" type="button" data-relay-launch="1">Copilot 교안 열기${ARROW_SVG}</button>
      </div>
    `;
    drawerCard.querySelector(".drawer-close").addEventListener("click", closeDrawer);
    drawerCard.querySelector("[data-relay-launch]").addEventListener("click", () => navigateSession("1230", 0));
    drawerBg.classList.add("open");
  }

  drawerBg.addEventListener("click", e => { if (e.target === drawerBg) closeDrawer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });

  const btnHero = document.getElementById("btnHeroLaunch");
  if (btnHero) btnHero.addEventListener("click", e => {
    if (window.PORTAL_PREVIEW_MODE) { e.preventDefault(); openSessionDrawer("1230"); }
  });
  const btnRelay = document.getElementById("btnOpenRelay");
  if (btnRelay) btnRelay.addEventListener("click", openRelayDrawer);

  // ---- Instructor password modal + badge ----
  function sha256FallbackHex(text) {
    // Pure-JS SHA-256 for contexts without crypto.subtle (e.g. file://)
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bytes = Array.from(new TextEncoder().encode(text));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
    bytes.push((hi>>>24)&255,(hi>>>16)&255,(hi>>>8)&255,hi&255,(lo>>>24)&255,(lo>>>16)&255,(lo>>>8)&255,lo&255);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const W = new Array(64);
    for (let off = 0; off < bytes.length; off += 64) {
      for (let i = 0; i < 16; i++) {
        const j = off + i * 4;
        W[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i-15],7) ^ rotr(W[i-15],18) ^ (W[i-15] >>> 3);
        const s1 = rotr(W[i-2],17) ^ rotr(W[i-2],19) ^ (W[i-2] >>> 10);
        W[i] = (W[i-16] + s0 + W[i-7] + s1) >>> 0;
      }
      let [a,b,c,d,e,f,g,h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    return H.map(x => x.toString(16).padStart(8, "0")).join("");
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === "function") {
      try {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      } catch (e) { /* fall through */ }
    }
    return sha256FallbackHex(text);
  }

  async function verifyInstructorPassword(input) {
    if (!AUTH_CONFIGURED) return false;
    const salt = String(AUTH.salt || "");
    const hex = await sha256Hex(salt + ":" + input);
    return hex.toLowerCase() === String(AUTH.passwordHash).toLowerCase();
  }

  function stripInstructorParams() {
    try {
      const url = new URL(window.location.href);
      let changed = false;
      if (url.searchParams.has("instructor")) { url.searchParams.delete("instructor"); changed = true; }
      if (url.searchParams.get("mode") === "instructor") { url.searchParams.delete("mode"); changed = true; }
      if (changed) history.replaceState(null, "", url.pathname + (url.search || "") + url.hash);
    } catch (e) {}
  }

  function renderInstructorBadge() {
    let pill = document.getElementById("instructorPill");
    if (!instructorUnlocked) { if (pill) pill.remove(); return; }
    if (pill) return;
    pill = document.createElement("div");
    pill.id = "instructorPill";
    pill.className = "instructor-pill";
    pill.setAttribute("role", "status");
    pill.innerHTML = `<span class="instructor-pill-dot" aria-hidden="true"></span><span>강사 모드</span><span aria-hidden="true">·</span><button type="button" class="instructor-pill-lock" id="instructorManageBtn" aria-haspopup="dialog">잠금 관리</button><span aria-hidden="true">·</span><button type="button" class="instructor-pill-lock" id="instructorLockBtn">잠금</button>`;
    document.body.appendChild(pill);
    pill.querySelector("#instructorManageBtn").addEventListener("click", openLockPanel);
    pill.querySelector("#instructorLockBtn").addEventListener("click", lockInstructor);
  }

  function lockInstructor() {
    instructorUnlocked = false;
    try { sessionStorage.removeItem(INSTRUCTOR_KEY); } catch (e) {}
    clearStoredPat();
    applyLockStatuses();
    closeLockPanel();
    renderInstructorBadge();
    closeDrawer();
  }

  function unlockInstructor() {
    instructorUnlocked = true;
    try { sessionStorage.setItem(INSTRUCTOR_KEY, "1"); } catch (e) {}
    closeInstructorModal();
    stripInstructorParams();
    applyLockStatuses();
    renderInstructorBadge();
  }

  let instructorBg = null;
  function closeInstructorModal() {
    if (instructorBg) { instructorBg.remove(); instructorBg = null; }
  }

  function openInstructorModal() {
    if (instructorBg) return;
    instructorBg = document.createElement("div");
    instructorBg.className = "drawer-bg instructor-bg open";
    instructorBg.id = "instructorBg";
    instructorBg.setAttribute("role", "dialog");
    instructorBg.setAttribute("aria-modal", "true");
    instructorBg.setAttribute("aria-labelledby", "instructorTitle");
    const configured = AUTH_CONFIGURED;
    instructorBg.innerHTML = `
      <form class="drawer-card instructor-card" id="instructorForm" novalidate autocomplete="off">
        <div class="drawer-head">
          <div>
            <div class="drawer-kicker">INSTRUCTOR ONLY</div>
            <h2 class="drawer-title" id="instructorTitle">강사 전용 비밀번호</h2>
          </div>
          <button class="drawer-close" type="button" aria-label="닫기">×</button>
        </div>
        <p class="instructor-desc">비밀번호를 입력하면 준비 중인 강의 교안을 열람할 수 있습니다.</p>
        <label class="instructor-label" for="instructorPw">비밀번호</label>
        <input class="instructor-input" id="instructorPw" name="instructorPw" type="password" autocomplete="current-password" ${configured ? "" : "disabled"} aria-describedby="instructorMsg">
        <p class="instructor-msg" id="instructorMsg" role="alert" aria-live="polite">${configured ? "" : "강사 비밀번호가 아직 설정되지 않았습니다."}</p>
        <div class="drawer-foot instructor-foot">
          <button class="story-outline-btn" type="button" data-instructor-cancel="1">취소</button>
          <button class="stripe-cta" type="submit" ${configured ? "" : "disabled"}>잠금 해제${ARROW_SVG}</button>
        </div>
      </form>`;
    document.body.appendChild(instructorBg);
    const form = instructorBg.querySelector("#instructorForm");
    const input = instructorBg.querySelector("#instructorPw");
    const msg = instructorBg.querySelector("#instructorMsg");
    if (!configured) msg.classList.add("is-error");
    instructorBg.querySelector(".drawer-close").addEventListener("click", () => { closeInstructorModal(); stripInstructorParams(); });
    instructorBg.querySelector("[data-instructor-cancel]").addEventListener("click", () => { closeInstructorModal(); stripInstructorParams(); });
    instructorBg.addEventListener("click", e => { if (e.target === instructorBg) { closeInstructorModal(); stripInstructorParams(); } });
    instructorBg.addEventListener("keydown", e => { if (e.key === "Escape") { closeInstructorModal(); stripInstructorParams(); } });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!configured) return;
      const value = input.value;
      const ok = value.length > 0 && await verifyInstructorPassword(value);
      if (ok) { unlockInstructor(); return; }
      msg.textContent = "비밀번호가 일치하지 않습니다. 다시 시도해 주세요.";
      msg.classList.add("is-error");
      input.classList.add("is-error");
      input.value = "";
      input.focus();
      input.select();
    });
    input.addEventListener("input", () => { input.classList.remove("is-error"); });
    setTimeout(() => input.focus(), 30);
  }

  // ---- Instructor session lock management panel ----
  const GH_REPO = "ms-ai-en/ms-ai-en.github.io";
  const GH_LOCKS_PATH = "assets/portal/locks.json";
  const GH_ACTIONS_URL = "https://github.com/ms-ai-en/ms-ai-en.github.io/actions";
  let lockPanelBg = null;

  function closeLockPanel() {
    if (lockPanelBg) { lockPanelBg.remove(); lockPanelBg = null; }
  }

  function kstIsoNow() {
    const d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.toISOString().replace(/\.\d{3}Z$/, "") + "+09:00";
  }

  function buildLocksObject() {
    const sessions = {};
    LOCK_IDS.forEach(did => { sessions[did] = effectiveLockStatus(did); });
    return { updatedAt: kstIsoNow(), sessions };
  }
  function locksJsonText() { return JSON.stringify(buildLocksObject(), null, 2) + "\n"; }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }

  // PAT lives ONLY in sessionStorage: cleared when the tab closes, on "잠금", or on "토큰 삭제".
  function getStoredPat() {
    try { localStorage.removeItem(GH_PAT_KEY); } catch (e) {}
    try { return sessionStorage.getItem(GH_PAT_KEY) || ""; } catch (e) { return ""; }
  }
  function setStoredPat(v) { try { sessionStorage.setItem(GH_PAT_KEY, v); } catch (e) {} }
  function clearStoredPat() {
    try { sessionStorage.removeItem(GH_PAT_KEY); } catch (e) {}
    try { localStorage.removeItem(GH_PAT_KEY); } catch (e) {}
  }

  function openLockPanel() {
    if (!instructorUnlocked || lockPanelBg) return;
    lockPanelBg = document.createElement("div");
    lockPanelBg.className = "drawer-bg lock-panel-bg open";
    lockPanelBg.id = "lockPanelBg";
    lockPanelBg.setAttribute("role", "dialog");
    lockPanelBg.setAttribute("aria-modal", "true");
    lockPanelBg.setAttribute("aria-labelledby", "lockPanelTitle");
    lockPanelBg.innerHTML = `
      <div class="drawer-card lock-panel-card">
        <div class="drawer-head">
          <div>
            <div class="drawer-kicker">INSTRUCTOR ONLY</div>
            <h2 class="drawer-title" id="lockPanelTitle">세션 잠금 관리</h2>
          </div>
          <button class="drawer-close" type="button" aria-label="닫기">×</button>
        </div>
        <p class="instructor-desc">토글을 바꾸면 이 브라우저에서만 미리보기로 반영됩니다. 수강생 전체에 반영하려면 아래 <b>GitHub에 저장 · 수강생 전체 배포</b>를 누르세요.</p>
        <div class="lock-list" id="lockList"></div>
        <div class="lock-draft-row">
          <span class="lock-draft-state" id="lockDraftState"></span>
          <button class="story-outline-btn" type="button" id="lockDraftReset">변경 사항 초기화</button>
        </div>
        <div class="lock-section">
          <div class="lock-section-title">GitHub 자동 반영 · 배포</div>
          <div class="instructor-label">GitHub Fine-grained PAT <span class="lock-hint">(ms-ai-en/ms-ai-en.github.io · Contents: Read and write 권한만)</span></div>
          <div class="lock-pat-row" id="lockPatEntry">
            <input class="instructor-input" id="lockPat" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_..." aria-label="GitHub Fine-grained PAT">
            <button class="story-outline-btn" type="button" id="lockPatSave">토큰 저장</button>
            <button class="story-outline-btn" type="button" id="lockPatCancel" hidden>취소</button>
          </div>
          <div class="lock-pat-row lock-pat-set" id="lockPatSet" hidden>
            <span class="lock-pat-badge" id="lockPatBadge">토큰 설정됨 (세션 보관 · 화면 비표시)</span>
            <button class="story-outline-btn" type="button" id="lockPatChange">토큰 변경</button>
            <button class="story-outline-btn" type="button" id="lockPatDelete">토큰 삭제</button>
          </div>
          <p class="lock-pat-state" id="lockPatState"></p>
          <button class="stripe-cta lock-deploy-btn" type="button" id="lockDeployBtn">GitHub에 저장 · 수강생 전체 배포 (약 30초)${ARROW_SVG}</button>
          <div class="lock-result" id="lockResult" role="status" aria-live="polite"></div>
          <div class="lock-fallback-row">
            <span class="lock-hint">토큰 없이 수동 반영:</span>
            <button class="story-outline-btn" type="button" id="lockCopyBtn">locks.json 복사</button>
            <button class="story-outline-btn" type="button" id="lockDownloadBtn">locks.json 다운로드</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(lockPanelBg);

    const q = sel => lockPanelBg.querySelector(sel);
    const list = q("#lockList");

    function renderList() {
      const draft = readLockDraft();
      list.innerHTML = LOCK_IDS.map(did => {
        const d = DAYS[did] || {};
        const open = effectiveLockStatus(did) === "ready";
        const changed = !!draft[did] && draft[did] !== PUBLISHED[did];
        const noDeck = !DECK_EXISTS[did];
        const label = (d.shortDate || did) + " " + (d.shortTitle || "");
        return `
          <div class="lock-row${changed ? " is-changed" : ""}" data-lock-row="${esc(did)}">
            <time class="lock-date">${esc(d.shortDate || did)}</time>
            <div class="lock-title">
              <span>${esc(d.shortTitle || d.title || did)}</span>
              ${noDeck ? '<span class="lock-note">교안 미등록</span>' : ""}
              ${changed ? '<span class="lock-note lock-note-changed">변경됨 · 배포 전</span>' : ""}
            </div>
            <span class="lock-pill ${open ? "is-open" : "is-locked"}" data-lock-pill="${esc(did)}">${open ? "공개" : "잠금"}</span>
            <button type="button" class="lock-switch" role="switch" aria-checked="${open ? "true" : "false"}" aria-label="${esc(label)} 공개 여부" data-lock-toggle="${esc(did)}"><span class="lock-switch-knob" aria-hidden="true"></span></button>
          </div>`;
      }).join("");
      list.querySelectorAll("[data-lock-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (!instructorUnlocked) return;
          const did = btn.dataset.lockToggle;
          const next = effectiveLockStatus(did) === "ready" ? "planned" : "ready";
          const draft = readLockDraft();
          draft[did] = next;
          writeLockDraft(draft);
          applyLockStatuses();
          renderList();
          renderDraftState();
          setResult("", "");
          const again = list.querySelector('[data-lock-toggle="' + did + '"]');
          if (again) again.focus();
        });
      });
    }

    function renderDraftState() {
      const n = Object.keys(readLockDraft()).length;
      q("#lockDraftState").textContent = n
        ? "저장되지 않은 변경 " + n + "건 · 이 브라우저에만 미리보기 적용 중"
        : "저장되지 않은 변경 없음 · 현재 배포된 locks.json과 동일";
      q("#lockDraftReset").disabled = !n;
    }

    let patEditing = false;
    function renderPatState() {
      const pat = getStoredPat();
      const showEntry = !pat || patEditing;
      q("#lockPatEntry").hidden = !showEntry;
      q("#lockPatSet").hidden = !pat || patEditing;
      q("#lockPatCancel").hidden = !(pat && patEditing);
      q("#lockPatState").textContent = pat
        ? "탭을 닫거나 강사 모드를 잠그면 토큰이 자동으로 삭제됩니다."
        : "저장된 토큰이 없습니다. 토큰을 입력하고 저장하거나, 아래 수동 반영을 사용하세요.";
    }
    function savePatFromInput() {
      const input = q("#lockPat");
      const v = input.value.trim();
      input.value = "";
      if (!v) return false;
      setStoredPat(v);
      patEditing = false;
      renderPatState();
      return true;
    }

    function setResult(kind, html) {
      const el = q("#lockResult");
      el.className = "lock-result" + (kind ? " is-" + kind : "");
      el.innerHTML = html || "";
    }

    renderList();
    renderDraftState();
    renderPatState();

    q(".drawer-close").addEventListener("click", closeLockPanel);
    lockPanelBg.addEventListener("click", e => { if (e.target === lockPanelBg) closeLockPanel(); });
    lockPanelBg.addEventListener("keydown", e => { if (e.key === "Escape") closeLockPanel(); });

    q("#lockDraftReset").addEventListener("click", () => {
      try { localStorage.removeItem(LOCK_DRAFT_KEY); } catch (e) {}
      applyLockStatuses();
      renderList();
      renderDraftState();
      setResult("", "");
    });

    q("#lockPatSave").addEventListener("click", () => { savePatFromInput(); });
    q("#lockPat").addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); savePatFromInput(); }
    });
    q("#lockPatChange").addEventListener("click", () => {
      patEditing = true;
      renderPatState();
      q("#lockPat").focus();
    });
    q("#lockPatCancel").addEventListener("click", () => {
      patEditing = false;
      q("#lockPat").value = "";
      renderPatState();
    });
    q("#lockPatDelete").addEventListener("click", () => {
      clearStoredPat();
      patEditing = false;
      q("#lockPat").value = "";
      renderPatState();
    });

    q("#lockCopyBtn").addEventListener("click", async () => {
      const text = locksJsonText();
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (e2) {}
        ta.remove();
      }
      setResult("info", ok ? "locks.json 내용을 클립보드에 복사했습니다." : "복사에 실패했습니다. 다운로드를 사용해 주세요.");
    });
    q("#lockDownloadBtn").addEventListener("click", () => {
      const blob = new Blob([locksJsonText()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "locks.json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });

    q("#lockDeployBtn").addEventListener("click", async () => {
      if (!instructorUnlocked) return;
      const typed = q("#lockPat").value.trim();
      if (typed) savePatFromInput();
      const pat = getStoredPat();
      if (!pat) { setResult("error", "GitHub 토큰이 없습니다. Fine-grained PAT를 입력해 주세요."); return; }
      const btn = q("#lockDeployBtn");
      btn.disabled = true;
      setResult("info", "GitHub에 저장하는 중…");
      const api = "https://api.github.com/repos/" + GH_REPO + "/contents/" + GH_LOCKS_PATH;
      const headers = { "Authorization": "Bearer " + pat, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
      const target = buildLocksObject();
      try {
        const g = await fetch(api + "?ref=main", { headers, cache: "no-store" });
        let sha = null;
        if (g.ok) sha = (await g.json()).sha;
        else if (g.status !== 404) throw { status: g.status };
        const body = {
          message: "chore(portal): 세션 잠금 상태 업데이트 (강사 패널)",
          content: utf8ToBase64(JSON.stringify(target, null, 2) + "\n"),
          branch: "main"
        };
        if (sha) body.sha = sha;
        const p = await fetch(api, {
          method: "PUT",
          headers: Object.assign({ "Content-Type": "application/json" }, headers),
          body: JSON.stringify(body)
        });
        if (!p.ok) throw { status: p.status };
        LOCK_IDS.forEach(did => { PUBLISHED[did] = target.sessions[did]; });
        LOCKS_UPDATED_AT = target.updatedAt;
        try { localStorage.removeItem(LOCK_DRAFT_KEY); } catch (e) {}
        applyLockStatuses();
        renderList();
        renderDraftState();
        setResult("success", 'GitHub 반영 완료! 약 30초 뒤 GitHub Pages에 자동 배포됩니다. <a href="' + GH_ACTIONS_URL + '" target="_blank" rel="noopener">배포 진행 상황 보기 (GitHub Actions)</a>');
      } catch (e) {
        const st = e && e.status;
        let m;
        if (st === 401) m = "토큰 인증 실패 (401): 토큰이 잘못되었거나 만료되었습니다. 토큰을 다시 확인해 주세요.";
        else if (st === 403) m = "토큰 권한 오류 (403): 이 저장소의 Contents: Read and write 권한이 있는 Fine-grained PAT인지 확인해 주세요.";
        else if (st === 404) m = "저장소 또는 파일을 찾을 수 없습니다 (404): 토큰의 저장소 접근 권한을 확인해 주세요.";
        else if (st === 409 || st === 422) m = "충돌이 발생했습니다 (" + st + "): 다른 변경이 먼저 반영되었습니다. 잠시 후 다시 시도해 주세요.";
        else if (st) m = "GitHub 저장에 실패했습니다 (" + st + "). 잠시 후 다시 시도해 주세요.";
        else m = "네트워크 오류로 GitHub에 연결하지 못했습니다. 연결을 확인하고 다시 시도해 주세요.";
        setResult("error", esc(m));
      } finally {
        btn.disabled = false;
      }
    });

    setTimeout(() => { const c = lockPanelBg && lockPanelBg.querySelector(".drawer-close"); if (c) c.focus(); }, 30);
  }

  renderInstructorBadge();
  try {
    const params = new URLSearchParams(window.location.search);
    const wantsInstructor = params.get("instructor") === "1" || params.get("mode") === "instructor";
    if (wantsInstructor) {
      if (instructorUnlocked) stripInstructorParams();
      else openInstructorModal();
    }
  } catch (e) {}

  const msLogo = document.getElementById("homeMsLogo");
  if (msLogo && ICONS.microsoft) msLogo.src = ICONS.microsoft;
})();

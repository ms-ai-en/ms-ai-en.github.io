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
    if (!d || d.status !== "ready") return;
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
      if (DAYS[did].status === "ready") navigateSession(did, 0);
      else openSessionDrawer(did);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (DAYS[did].status === "ready") navigateSession(did, 0);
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
    const chipsHtml = (d.chips || []).map(([ic, nm]) =>
      `<span class="drawer-chip"><img src="${esc(ICONS[ic] || "")}" alt=""><span>${esc(nm)}</span></span>`
    ).join("");
    const modsHtml = (d.modules || []).map(m => `
      <button class="mod-btn" type="button" data-jump-slide="${m.startIdx}" ${ready ? "" : "disabled"}>
        <span>${esc(m.label)}</span>
      </button>
    `).join("");

    drawerCard.innerHTML = `
      <div class="drawer-head">
        <div>
          <div class="drawer-kicker">${ready ? "학습 가능" : "준비 중"}</div>
          <h2 class="drawer-title">${esc(d.title)}</h2>
        </div>
        <button class="drawer-close" type="button" aria-label="닫기">×</button>
      </div>
      <p style="margin:0;font-size:14.5px;color:var(--ink-muted);line-height:1.6">${esc(d.summary)}</p>
      <div class="drawer-chips">${chipsHtml}</div>
      <div>
        <div style="font-size:12.5px;font-weight:700;color:var(--ink-subtle);margin-bottom:8px">
          ${ready ? "섹션 바로가기" : "예정 커리큘럼 구성"}
        </div>
        <div class="mod-list">${modsHtml}</div>
      </div>
      <div class="drawer-foot">
        <span style="font-size:13px;color:var(--ink-subtle)">산출물: ${esc(d.deliverable)}</span>
        ${ready
          ? `<button class="stripe-cta" type="button" data-drawer-launch="1">교안 열기${ARROW_SVG}</button>`
          : `<span class="nav-pill">제작 준비 중</span>`}
      </div>
    `;
    drawerCard.querySelector(".drawer-close").addEventListener("click", closeDrawer);
    if (ready) {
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

  const msLogo = document.getElementById("homeMsLogo");
  if (msLogo && ICONS.microsoft) msLogo.src = ICONS.microsoft;
})();

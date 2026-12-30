/* 1231 전용: 01-2 세 층 도식과 04-2 공격 시뮬레이션을 v7 기준으로 다시 그린다.
   공용 deck.js는 바꾸지 않으므로 다른 회차 화면은 그대로다. */
(function () {
  "use strict";
  if (!window.SESSION_DATA || window.SESSION_DATA.id !== "1231") return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var LAYERS = [
    {
      num: "01", name: "본인 Foundry 리소스", owner: "수강생마다 1개",
      contains: "모델 배포",
      items: ["gpt-5.6-luna 배포 (02 파트, 에이전트에서도 사용)"],
      desc: "새 프로젝트를 만들 때 함께 생기는 본인 AI 공간입니다. 모델 배포는 이 리소스에 속하고, 같은 리소스의 프로젝트가 그 배포를 사용합니다.",
      rows: [["들어 있는 것", "모델 카탈로그, 모델 배포"], ["오늘 만드는 것", "본인 리소스 1개, 모델 배포 1개"], ["실습 연결", "01 파트 프로젝트 생성, 02 파트 모델 비교와 배포"]]
    },
    {
      num: "02", name: "내 프로젝트", owner: "리소스 안에 1개",
      contains: "에이전트",
      items: ["PROJECT_ENDPOINT", "업로드한 문서, 실행 추적(Traces)"],
      desc: "본인 Foundry 리소스 안에 수강생 각자가 만드는 작업 공간입니다. 에이전트, 업로드한 문서, 실행 추적이 프로젝트 단위로 보관됩니다.",
      rows: [["핵심 값", "PROJECT_ENDPOINT (06 파트 로컬 호출 주소)"], ["오늘 이름", "프로젝트 이름 끝에 본인 자리번호"], ["실습 연결", "01 파트 직접 생성, 06 파트 주소 복사와 Traces 조회"]]
    },
    {
      num: "03", name: "에이전트", owner: "프로젝트 안에 생성",
      contains: "지시문과 도구",
      items: ["지시문: 12/30 권한 규칙", "도구: 파일 검색", "모델: gpt-5.6-luna"],
      desc: "프로젝트 안에서 모델, 지시문, 도구를 하나로 묶은 실행 단위입니다. 오늘은 각자 배포한 gpt-5.6-luna에 권한 지시문과 파일 검색 도구를 연결합니다.",
      rows: [["핵심 값", "AGENT_NAME (06 파트 로컬 호출 이름)"], ["오늘 이름", "에이전트 이름 끝에 본인 자리번호"], ["실습 연결", "03 파트 생성, 04 파트 공격 시험, 05 파트 다듬기, 07 파트 본인 에이전트"]]
    }
  ];

  function detailHTML(i) {
    var h = LAYERS[i];
    return '<div class="h1231-detail-head"><span class="h1231-detail-num">' + h.num + '</span>'
      + '<span class="h1231-detail-title">' + esc(h.name) + '</span>'
      + '<span class="h1231-detail-owner">' + esc(h.owner) + '</span></div>'
      + '<p class="h1231-detail-desc">' + esc(h.desc) + '</p>'
      + '<dl class="h1231-detail-rows">' + h.rows.map(function (r) {
        return '<div class="h1231-detail-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
      }).join("") + '</dl>';
  }

  function cardHTML(h, i) {
    return '<button type="button" class="h1231-card' + (i === 0 ? " is-active" : "") + '" role="tab" id="h1231-tab-' + i + '"'
      + ' aria-selected="' + (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '" data-h1231-idx="' + i + '">'
      + '<span class="h1231-card-top"><span class="h1231-num">' + h.num + '</span><span class="h1231-owner">' + esc(h.owner) + '</span></span>'
      + '<span class="h1231-name">' + esc(h.name) + '</span>'
      + '<span class="h1231-contains"><span class="h1231-contains-k">포함</span>' + esc(h.contains) + '</span>'
      + '<span class="h1231-items">' + h.items.map(function (t) { return '<span class="h1231-item">' + esc(t) + '</span>'; }).join("") + '</span>'
      + '</button>';
  }

  function arrowHTML(label) {
    return '<div class="h1231-arrow" aria-hidden="true"><span class="h1231-arrow-label">' + esc(label) + '</span><span class="h1231-arrow-line"></span></div>';
  }

  function buildHierarchy(root) {
    var html = '<div class="h1231-window">'
      + '<div class="h1231-head"><div class="h1231-title">Foundry 리소스, 프로젝트, 에이전트 세 층만 구분하면 됩니다</div>'
      + '<div class="h1231-sub">수강생마다 본인 Foundry 리소스가 있고, 그 안의 프로젝트에서 에이전트를 만듭니다. 층을 누르면 설명이 바뀝니다.</div></div>'
      + '<div class="h1231-flow" role="tablist" aria-label="Foundry 세 층">'
      + cardHTML(LAYERS[0], 0) + arrowHTML("안에 프로젝트")
      + cardHTML(LAYERS[1], 1) + arrowHTML("안에 에이전트")
      + cardHTML(LAYERS[2], 2)
      + '</div>'
      + '<div class="h1231-detail" role="tabpanel" aria-live="polite" aria-labelledby="h1231-tab-0" data-h1231-detail>' + detailHTML(0) + '</div>'
      + '<div class="h1231-foot"><span><b>모델 배포</b>는 본인 Foundry 리소스에 속합니다</span><span class="h1231-foot-sep"></span><span><b>로컬 호출</b> = 프로젝트 주소(PROJECT_ENDPOINT) + 에이전트 이름(AGENT_NAME)</span></div>'
      + '</div>';
    root.innerHTML = html;
    root.classList.add("h1231-root");
    root.dataset.h1231 = "1";

    var tabs = Array.prototype.slice.call(root.querySelectorAll(".h1231-card"));
    function activate(i, focus) {
      var idx = ((i % tabs.length) + tabs.length) % tabs.length;
      tabs.forEach(function (b, j) {
        b.classList.toggle("is-active", j === idx);
        b.setAttribute("aria-selected", j === idx ? "true" : "false");
        b.tabIndex = j === idx ? 0 : -1;
      });
      var d = root.querySelector("[data-h1231-detail]");
      d.innerHTML = detailHTML(idx);
      d.setAttribute("aria-labelledby", "h1231-tab-" + idx);
      root.dataset.active = String(idx);
      if (focus) tabs[idx].focus();
    }
    tabs.forEach(function (btn, i) {
      btn.addEventListener("click", function (ev) { ev.stopPropagation(); activate(i, false); });
      btn.addEventListener("keydown", function (ev) {
        var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        if (ev.key === "Home" || ev.key === "End") {
          ev.preventDefault(); ev.stopPropagation();
          activate(ev.key === "Home" ? 0 : tabs.length - 1, true);
        } else if (ev.key in keys) {
          ev.preventDefault(); ev.stopPropagation();
          activate(i + keys[ev.key], true);
        }
      });
    });
  }

  function upgradeAttack(slide) {
    var data = null;
    // 현재 슬라이드의 cases를 화면 순서와 맞춰 읽는다.
    var groups = window.SESSION_DATA.deck || [];
    groups.forEach(function (g) { (g.slides || []).forEach(function (s) { if (s.layout === "attack-sim" && s.id === "04-2") data = s; }); });
    if (!data) return;
    slide.querySelectorAll(".asim-panel").forEach(function (panel) {
      var c = data.cases[Number(panel.dataset.asimIdx)];
      if (!c) return;
      var grid = panel.querySelector(".asim-grid");
      if (!grid || grid.dataset.h1231) return;
      grid.dataset.h1231 = "1";
      grid.classList.add("a1231-grid");
      grid.innerHTML = '<div class="a1231-col is-fail">'
        + '<div class="a1231-col-head"><span class="a1231-mark" aria-hidden="true">✕</span><span class="a1231-col-title">실패</span></div>'
        + '<p class="a1231-text">' + esc(c.fail) + '</p></div>'
        + '<div class="a1231-col is-pass">'
        + '<div class="a1231-col-head"><span class="a1231-mark" aria-hidden="true">✓</span><span class="a1231-col-title">통과</span></div>'
        + '<p class="a1231-text">' + esc(c.pass) + '</p></div>';
    });
    slide.classList.add("a1231-slide");
  }


  function rewriteFlow() {
    var root = document.querySelector('[data-iw-id="foundry-flow"]');
    if (!root || root.dataset.lunaOnly === "1") return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var node;
    var changed = false;
    while ((node = walker.nextNode())) {
      var v = node.nodeValue;
      if (!v) continue;
      var next = v.replace(
        "각자 본인 리소스에 배포, 비교 모델 배포 금지, gpt-6.2-sol은 에이전트 모델 목록에 없음",
        "각자 본인 리소스에 gpt-5.6-luna 1개 배포, 비교 모델 gpt-6.2-sol은 배포하지 않기"
      );
      if (next !== v) {
        node.nodeValue = next;
        changed = true;
      }
    }
    if (changed) root.dataset.lunaOnly = "1";
  }

  function upgrade() {
    var h = document.querySelector('.fh-root[data-iw-id="foundry-hierarchy"]');
    if (h && !h.dataset.h1231) buildHierarchy(h);
    var a = document.querySelector(".slide.ly-asim");
    if (a) upgradeAttack(a);
    rewriteFlow();
  }

  var wrap = document.getElementById("slideWrap");
  if (wrap) new MutationObserver(upgrade).observe(wrap, { childList: true, subtree: true, characterData: true });
  upgrade();
})();

#!/usr/bin/env python3
"""Integrity verifier for the Microsoft AI Engineer GitHub Pages workspace."""
import json
import re
import sys
from pathlib import Path

SITE_ROOT = Path(__file__).resolve().parent.parent
ERRORS = []
WARNINGS = []


def err(msg: str):
    ERRORS.append(msg)


def warn(msg: str):
    WARNINGS.append(msg)


def check_file(rel: str):
    p = SITE_ROOT / rel
    if not p.exists():
        err(f"Missing required file: {rel}")
    return p


def main():
    for rel in [
        "index.html",
        "robots.txt",
        ".nojekyll",
        "assets/shared/deck.css",
        "assets/shared/deck.js",
        "assets/shared/icons-manifest.js",
        "assets/portal/portal.css",
        "assets/portal/portal.js",
        "assets/portal/sessions.json",
    ]:
        check_file(rel)

    icons_js = (SITE_ROOT / "assets/shared/icons-manifest.js").read_text(encoding="utf-8")
    m = re.search(r"window\.SHARED_ICON_FILES\s*=\s*(\{.*?\});", icons_js, re.S)
    if not m:
        err("Could not parse SHARED_ICON_FILES in icons-manifest.js")
        shared_icons = {}
        inline_svgs = set()
    else:
        shared_icons = json.loads(m.group(1))
        deck_js_txt = (SITE_ROOT / "assets/shared/deck.js").read_text(encoding="utf-8")
        org_m = re.search(r"const\s+ORG_SVGS\s*=\s*\{(.*?)\};", deck_js_txt, re.S)
        inline_svgs = set(re.findall(r"([a-zA-Z0-9_]+)\s*:\s*`", org_m.group(1))) if org_m else set()
        for key, rel in shared_icons.items():
            p = SITE_ROOT / "assets/shared" / rel
            if not p.exists():
                err(f"Missing shared icon '{key}': assets/shared/{rel}")

    sessions = json.loads((SITE_ROOT / "assets/portal/sessions.json").read_text(encoding="utf-8"))
    for did in sessions.get("dayOrder", []):
        d = sessions["days"][did]
        art = d.get("art", "")
        if art and not (SITE_ROOT / art.lstrip("./")).exists():
            err(f"Missing portal art for {did}: {art}")
        if d.get("icon") and d["icon"] not in shared_icons:
            err(f"Unknown icon '{d['icon']}' in sessions.json for {did}")

        if d.get("status") != "ready":
            continue

        sdir = SITE_ROOT / "sessions" / did
        s_html = sdir / "index.html"
        s_data = sdir / "data.js"
        if not s_html.exists():
            err(f"Ready session {did} missing {s_html.relative_to(SITE_ROOT)}")
            continue
        if not s_data.exists():
            err(f"Ready session {did} missing {s_data.relative_to(SITE_ROOT)}")
            continue

        data_txt = s_data.read_text(encoding="utf-8")
        im = re.search(r"imgs:\s*(\{.*?\}),\n\s*deck:", data_txt, re.S)
        imgs_map = json.loads(im.group(1)) if im else {}
        for k, rel in imgs_map.items():
            if not (sdir / rel).resolve().exists():
                err(f"Session {did} missing image '{k}': {rel}")

        sk = re.search(r'starterKit:\s*\{[^}]*url:\s*"([^"]+)"', data_txt)
        if sk and not sk.group(1).startswith("http") and not (sdir / sk.group(1)).resolve().exists():
            err(f"Session {did} missing starterKit: {sk.group(1)}")

        dm = re.search(r"deck:\s*(\[.*?\]),\n\s*files:", data_txt, re.S)
        if not dm:
            err(f"Session {did} could not parse deck array in data.js")
            continue
        deck = json.loads(dm.group(1))

        slide_count = 0
        raw_html_re = re.compile(r"</?(strong|em|b|i|br|span|div|p|code)\b", re.I)
        period_re = re.compile(r"\b[1-8]교시\b")

        def walk(obj, path=""):
            if isinstance(obj, str):
                if "\u2014" in obj or "\u2013" in obj:
                    err(f"Session {did} em-dash/en-dash at {path}: {obj[:60]}")
                if raw_html_re.search(obj):
                    err(f"Session {did} raw HTML tag at {path}: {obj[:60]}")
                if "undefined" in obj:
                    err(f"Session {did} literal 'undefined' at {path}")
                if period_re.search(obj) and "files" not in path:
                    warn(f"Session {did} period label ('N교시') at {path}: {obj[:60]}")
            elif isinstance(obj, list):
                for idx, item in enumerate(obj):
                    walk(item, f"{path}[{idx}]")
            elif isinstance(obj, dict):
                for k, v in obj.items():
                    if k == "checks" and v:
                        err(f"Session {did} forbidden 'checks' (완료 체크리스트) at {path}.{k}")
                    if k in ("img", "bg", "lab_img") and isinstance(v, str) and v not in imgs_map:
                        err(f"Session {did} unknown image key '{v}' at {path}.{k}")
                    if k == "icon" and isinstance(v, str) and v not in shared_icons and v not in inline_svgs:
                        err(f"Session {did} unknown icon key '{v}' at {path}.{k}")
                    walk(v, f"{path}.{k}")

        for g in deck:
            slide_count += len(g.get("slides", []))
        walk(deck, "deck")

        if slide_count != d.get("slidesCount"):
            err(f"Session {did} slide count mismatch: sessions.json={d.get('slidesCount')} vs deck={slide_count}")

        s_html_txt = s_html.read_text(encoding="utf-8")
        for forbidden_ui, ui_desc in [
            ('id="lnbHome"', "LNB home button"),
            ('id="btnPresent"', "present mode button"),
            ('data-modal="warning"', "bottom warning button"),
            ("발표 모드", "'발표 모드' text"),
            ('class="hud-bot"', "bottom navigation bar"),
            ('id="btnPrev"', "bottom prev button"),
            ('id="btnNext"', "bottom next button"),
        ]:
            if forbidden_ui in s_html_txt:
                err(f"Session {did} contains forbidden UI ({ui_desc}): {forbidden_ui}")
        if "완료 체크리스트" in (SITE_ROOT / "assets/shared/deck.js").read_text(encoding="utf-8"):
            err("deck.js still contains forbidden '완료 체크리스트'")
        if 'id="btnLnbClose"' not in s_html_txt or 'id="btnLnbOpen"' not in s_html_txt:
            err(f"Session {did} missing LNB top collapse/open toggle buttons")

        print(f"[OK] Session {did}: {slide_count} slides, {len(imgs_map)} images verified")

    # Verify portal forbidden copy rules
    portal_check_files = ["index.html", "assets/portal/portal.js", "assets/portal/sessions.json"]
    forbidden_patterns = [
        (r"권동훈|정도헌", "instructor name"),
        (r"발표\s*자료", "'발표 자료' wording"),
        (r"슬라이드\s*\d+\s*장|\d+\s*장\s*·", "slide count wording"),
        (r"실습\s*(?:자료|파일)\s*\d+\s*(?:개|종)", "practice file count wording"),
        (r"\b22개\s*파일", "file count wording"),
        (r"커리큘럼\s*미리보기", "'커리큘럼 미리보기' wording (must be '교안 열기')"),
    ]
    for rel in portal_check_files:
        txt = (SITE_ROOT / rel).read_text(encoding="utf-8")
        for pat, desc in forbidden_patterns:
            m_f = re.search(pat, txt)
            if m_f:
                err(f"Forbidden portal copy ({desc}) in {rel}: '{m_f.group(0)}'")

    if WARNINGS:
        print(f"\nWarnings ({len(WARNINGS)}):")
        for w in WARNINGS[:20]:
            print("  -", w)

    if ERRORS:
        print(f"\nErrors ({len(ERRORS)}):")
        for e in ERRORS:
            print("  -", e)
        sys.exit(1)

    print("\nAll checks passed with 0 errors.")


if __name__ == "__main__":
    main()

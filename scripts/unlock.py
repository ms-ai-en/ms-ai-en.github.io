#!/usr/bin/env python3
"""Publish or hide course decks for the static ms-ai-en GitHub Pages site.

GitHub Pages serves every committed file to anyone, so a deck is only hidden
when its files are NOT in the public repo. Locked decks live in a private
source directory outside the deploy clone; this script copies them in on
unlock and replaces them with a placeholder page on lock.

  unlock.py status
  unlock.py lock   0106 [0108 ...]     # remove deck files, write placeholder, locks.json -> planned
  unlock.py unlock 0106 [0108 ...]     # copy deck from private source, locks.json -> ready
  unlock.py check                      # exit 1 if a planned session still has deck content in the site

Options:
  --site PATH     deploy clone (default: repo containing this script, or $MSAIEN_SITE)
  --source PATH   private deck source: the private repo clone (decks in sessions/<id>)
                  or its sessions/ dir (default: $MSAIEN_PRIVATE_SRC or ../ms-ai-en-private)
  --commit        git commit the change in the deploy clone (never pushes)
  --dry-run       show what would change

Pushing stays a separate, explicit step (git push origin main).
"""
import argparse
import datetime
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PLACEHOLDER = HERE / "placeholder.html"
LOCKS = "assets/portal/locks.json"
# Files that mean "real deck content is present".
CONTENT_MARKERS = ("data.js",)


def site_root(arg):
    if arg:
        return Path(arg).resolve()
    if os.environ.get("MSAIEN_SITE"):
        return Path(os.environ["MSAIEN_SITE"]).resolve()
    return HERE.parent


def _deck_dir(root):
    """Accept either the private repo root (decks in sessions/<id>) or its sessions/ dir."""
    root = Path(root).resolve()
    if (root / "sessions").is_dir() and not any((root / s / "data.js").exists() for s in ("0105", "0106", "0108")):
        return root / "sessions"
    return root


def source_root(arg, site=None):
    if arg:
        return _deck_dir(arg)
    if os.environ.get("MSAIEN_PRIVATE_SRC"):
        return _deck_dir(os.environ["MSAIEN_PRIVATE_SRC"])
    if site is not None:
        cand = Path(site).resolve().parent / "ms-ai-en-private"
        if cand.is_dir():
            return _deck_dir(cand)
    return None


def load_locks(site):
    return json.loads((site / LOCKS).read_text(encoding="utf-8"))


def save_locks(site, data):
    data["updatedAt"] = datetime.datetime.now().astimezone().isoformat(timespec="seconds")
    (site / LOCKS).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def session_meta(site, sid):
    p = site / "assets/portal/sessions.json"
    try:
        return json.loads(p.read_text(encoding="utf-8"))["days"].get(sid, {})
    except Exception:
        return {}


def has_content(site, sid):
    d = site / "sessions" / sid
    if not d.is_dir():
        return False
    if any((d / m).exists() for m in CONTENT_MARKERS):
        return True
    # A placeholder folder holds only index.html; anything else is deck content.
    return any(p.name != "index.html" for p in d.iterdir())


def is_placeholder(site, sid):
    idx = site / "sessions" / sid / "index.html"
    return idx.exists() and 'data-deck-placeholder="1"' in idx.read_text(encoding="utf-8")


def write_placeholder(site, sid):
    meta = session_meta(site, sid)
    html = PLACEHOLDER.read_text(encoding="utf-8")
    html = html.replace("{{DATE}}", meta.get("fullDate", sid))
    html = html.replace("{{TITLE}}", meta.get("title", "강의 교안"))
    d = site / "sessions" / sid
    if d.exists():
        shutil.rmtree(d)
    d.mkdir(parents=True)
    (d / "index.html").write_text(html, encoding="utf-8")


def git(site, *args):
    return subprocess.run(["git", "-C", str(site), *args], check=True, capture_output=True, text=True).stdout.strip()


def cmd_status(site, src, ids):
    locks = load_locks(site)["sessions"]
    print(f"{'id':6} {'locks.json':10} {'site files':14} private source")
    for sid in locks:
        state = "deck" if has_content(site, sid) else ("placeholder" if is_placeholder(site, sid) else "absent")
        priv = "-" if src is None else ("yes" if (src / sid / "data.js").exists() else "no")
        flag = "  <-- EXPOSED" if locks[sid] == "planned" and state == "deck" else ""
        print(f"{sid:6} {locks[sid]:10} {state:14} {priv}{flag}")
    return 0


def cmd_check(site, src, ids):
    locks = load_locks(site)["sessions"]
    bad = [s for s, v in locks.items() if v == "planned" and has_content(site, s)]
    # Also catch deck files committed anywhere else in the tree (e.g. backups).
    for s, v in locks.items():
        if v != "planned":
            continue
        for p in site.rglob("data.js"):
            if ".git" in p.parts:
                continue
            if p.parent.name == s and p.parent != site / "sessions" / s:
                bad.append(str(p.relative_to(site)))
    if bad:
        print("EXPOSED planned sessions:", ", ".join(sorted(set(bad))))
        return 1
    print("OK: no planned session has deck content in", site)
    return 0


def cmd_lock(site, src, ids, dry, commit):
    locks = load_locks(site)
    for sid in ids:
        if sid not in locks["sessions"]:
            sys.exit(f"unknown session {sid}")
        d = site / "sessions" / sid
        if src is not None and has_content(site, sid):
            # Keep the private copy current before removing the public one.
            dst = src / sid
            if not dry:
                src.mkdir(parents=True, exist_ok=True)
                if dst.exists():
                    shutil.rmtree(dst)
                shutil.copytree(d, dst)
            print(f"{sid}: saved current deck to private source {dst}")
        elif src is None and has_content(site, sid):
            sys.exit(f"{sid}: no private source given; refusing to delete the only copy")
        print(f"{sid}: replace sessions/{sid}/ with placeholder, locks.json -> planned")
        if not dry:
            write_placeholder(site, sid)
            locks["sessions"][sid] = "planned"
    if not dry:
        save_locks(site, locks)
        if commit:
            git(site, "add", "-A", "sessions", LOCKS)
            git(site, "commit", "-q", "-m", "chore(portal): 잠금 교안 비공개 처리 " + " ".join(ids))
            print("committed", git(site, "rev-parse", "--short", "HEAD"))
    return 0


def cmd_unlock(site, src, ids, dry, commit):
    if src is None:
        sys.exit("unlock needs --source (private deck directory)")
    locks = load_locks(site)
    for sid in ids:
        if sid not in locks["sessions"]:
            sys.exit(f"unknown session {sid}")
        s = src / sid
        if not (s / "data.js").exists() or not (s / "index.html").exists():
            sys.exit(f"{sid}: private source {s} has no deck (data.js/index.html)")
        print(f"{sid}: copy {s} -> sessions/{sid}/, locks.json -> ready")
        if not dry:
            d = site / "sessions" / sid
            if d.exists():
                shutil.rmtree(d)
            shutil.copytree(s, d)
            locks["sessions"][sid] = "ready"
    if not dry:
        save_locks(site, locks)
        if commit:
            git(site, "add", "-A", "sessions", LOCKS)
            git(site, "commit", "-q", "-m", "chore(portal): 교안 공개 " + " ".join(ids))
            print("committed", git(site, "rev-parse", "--short", "HEAD"))
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("action", choices=["status", "check", "lock", "unlock"])
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--site")
    ap.add_argument("--source")
    ap.add_argument("--commit", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    site = site_root(a.site)
    src = source_root(a.source, site)
    if a.action in ("lock", "unlock") and not a.ids:
        sys.exit("give at least one session id, e.g. 0106")
    if a.action == "status":
        return cmd_status(site, src, a.ids)
    if a.action == "check":
        return cmd_check(site, src, a.ids)
    if a.action == "lock":
        return cmd_lock(site, src, a.ids, a.dry_run, a.commit)
    return cmd_unlock(site, src, a.ids, a.dry_run, a.commit)


if __name__ == "__main__":
    sys.exit(main())

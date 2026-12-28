#!/usr/bin/env python3
"""Set the instructor password hash for the portal gate.

Stores only a salted SHA-256 hex digest (never the plaintext password) in
assets/portal/sessions.json and mirrors it in assets/portal/sessions-data.js:

    instructorAuth = {"algorithm": "SHA-256", "salt": "...", "passwordHash": "<hex>"}

The portal compares SHA-256("<salt>:<input>").

Usage:
    python3 scripts/set_instructor_password.py            # prompts twice (hidden)
    printf '%s' "$PW" | python3 scripts/set_instructor_password.py --stdin
    python3 scripts/set_instructor_password.py --clear    # back to unconfigured ("")
"""
import argparse
import getpass
import hashlib
import json
import sys
from pathlib import Path

SITE_ROOT = Path(__file__).resolve().parent.parent
JSON_PATH = SITE_ROOT / "assets/portal/sessions.json"
JS_PATH = SITE_ROOT / "assets/portal/sessions-data.js"
JS_PREFIX = "/* Fallback bundle so local file:// preview works without CORS */\nwindow.PORTAL_SESSIONS_FALLBACK = "
DEFAULT_SALT = "ms-ai-en-instructor-v1"


def salted_hash(salt: str, password: str) -> str:
    return hashlib.sha256(f"{salt}:{password}".encode("utf-8")).hexdigest()


def read_password(use_stdin: bool) -> str:
    if use_stdin:
        pw = sys.stdin.readline().rstrip("\r\n")
    else:
        pw = getpass.getpass("새 강사 비밀번호: ")
        if pw != getpass.getpass("다시 입력: "):
            sys.exit("비밀번호가 서로 일치하지 않습니다. 변경하지 않았습니다.")
    if not pw:
        sys.exit("빈 비밀번호는 사용할 수 없습니다. 변경하지 않았습니다.")
    return pw


def main() -> None:
    ap = argparse.ArgumentParser(description="Set or clear the portal instructor password hash.")
    ap.add_argument("--stdin", action="store_true", help="read the password from the first line of stdin")
    ap.add_argument("--clear", action="store_true", help="clear the hash (gate shows 'not configured')")
    ap.add_argument("--salt", default=None, help=f"salt to use (default: keep existing or {DEFAULT_SALT})")
    args = ap.parse_args()

    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    auth = data.get("instructorAuth") or {}
    salt = args.salt or auth.get("salt") or DEFAULT_SALT

    if args.clear:
        digest = ""
    else:
        digest = salted_hash(salt, read_password(args.stdin))

    new_auth = {"algorithm": "SHA-256", "salt": salt, "passwordHash": digest}
    # Keep instructorAuth first so it is easy to find.
    rebuilt = {"instructorAuth": new_auth}
    for k, v in data.items():
        if k != "instructorAuth":
            rebuilt[k] = v

    JSON_PATH.write_text(json.dumps(rebuilt, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    JS_PATH.write_text(JS_PREFIX + json.dumps(rebuilt, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    state = "cleared (unconfigured)" if digest == "" else "updated"
    print(f"instructorAuth {state} in {JSON_PATH.relative_to(SITE_ROOT)} and {JS_PATH.relative_to(SITE_ROOT)}")


if __name__ == "__main__":
    main()

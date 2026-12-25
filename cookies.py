"""Per-cookie security attribute audit."""
import re

from .finding import finding

SESSION_HINTS = re.compile(r"(sess|sid|auth|token|login|jwt|csrf|xsrf|remember|jsession|cf_)", re.I)


def _parse_cookies(resp):
    """Split raw Set-Cookie headers into (name, attrs_upper) pairs."""
    out = []
    for raw in resp.cookie_headers():
        parts = [p.strip() for p in raw.split(";")]
        if not parts or "=" not in parts[0]:
            continue
        name = parts[0].split("=", 1)[0].strip()
        attrs = " ".join(parts[1:]).upper()
        out.append((name, attrs, raw))
    return out


def run(ctx):
    resp = ctx.main()
    if not resp:
        ctx.add("Cookie security", "INFO", "No main response available.")
        return
    cookies = _parse_cookies(resp)
    if not cookies:
        ctx.add("Cookie security", "INFO", "No Set-Cookie on main response.")
        return
    ctx.meta["cookies"] = [c[0] for c in cookies]
    problems = []
    for name, attrs, raw in cookies:
        session_like = bool(SESSION_HINTS.search(name))
        missing = [a for a in ("SECURE", "HTTPONLY", "SAMESITE") if a not in attrs]
        if "SAMESITE=NONE" in attrs and "SECURE" not in attrs:
            problems.append((name, "SameSite=None without Secure"))
        elif missing and session_like:
            problems.append((name, "missing " + ", ".join(missing)))
        elif "SECURE" not in attrs and "HTTPONLY" not in attrs and "SAMESITE" not in attrs:
            problems.append((name, "missing " + ", ".join(missing)))
    if problems:
        detail = "; ".join(f"{n}: {p}" for n, p in problems)
        ctx.add("Cookie security attributes", "WARN", detail,
                finding("Cookies missing security attributes", "Medium" if
                        any(SESSION_HINTS.search(n) for n, _ in problems) else "Low",
                        "High", "Cookies",
                        "A cookie without HttpOnly can be read by any injected JavaScript "
                        "(one XSS = stolen session, and no payload is even needed on pages "
                        "that also lack CSP). Without Secure, the cookie travels in "
                        "plaintext over any HTTP request a MITM can read. Without SameSite, "
                        "any third-party site can trigger authenticated requests — CSRF. "
                        "Combined, these three flags turn minor flaws into account takeover.",
                        detail,
                        "Set Secure; HttpOnly; SameSite=Lax (or Strict) on every cookie; "
                        "prefer __Host-/__Secure- prefixes for new cookies.",
                        ["CWE-1004", "CWE-352", "OWASP A05:2021"]))
    else:
        ctx.add("Cookie security attributes", "PASS",
                f"{len(cookies)} cookie(s) carry Secure/HttpOnly/SameSite flags.")

"""Assessment check orchestrator. Detection-only: GET/OPTIONS requests, no payloads."""
import time

import config
from ..http_client import safe_fetch, fetch
from . import transport, headers, cookies, fingerprint, html_audit
from . import disclosure, dns_records, crawler, wellknown

from .finding import finding

SAFE_ACTIVE = "safe-active"


class Ctx:
    """Shared context passed to every check module."""

    def __init__(self, url, host, profile):
        self.url = url
        self.host = host
        self.profile = profile
        self.active = profile == SAFE_ACTIVE
        self.deadline = time.time() + config.MAX_SCAN_SECONDS
        self.checks = []
        self.findings = []
        self.meta = {"technologies": [], "forms": [], "links": [], "pages": [],
                     "crawl": {"pages_fetched": 0, "requests": 0}}

    def add(self, name, status, detail, finding=None):
        self.checks.append({"name": name, "status": status, "detail": str(detail)[:400]})
        if finding:
            self.findings.append(finding)

    def out_of_time(self):
        return time.time() > self.deadline

    # Lazy main response
    _main = None

    def main(self):
        if self._main is None:
            self._main = safe_fetch(self.url)
            self.meta["crawl"]["requests"] += 1
        return self._main


def run_checks(url, host, profile):
    ctx = Ctx(url, host, profile)

    if ctx.main() is None:
        ctx.add("Target reachability", "FAIL",
                "The target did not answer the initial request; assessment aborted.")
        return ctx.checks, ctx.findings, ctx.meta
    ctx.add("Target reachability", "PASS", "Initial request answered.")

    transport.run(ctx)          # TLS handshake, certificate, protocols, HSTS basics
    headers.run(ctx)            # security headers + CSP deep analysis (+CORS if active)
    cookies.run(ctx)            # per-cookie attribute audit
    fingerprint.run(ctx)        # technology fingerprint (headers/HTML/cookies)
    html_audit.run(ctx)         # forms, mixed content, SRI, comments, internal IPs
    wellknown.run(ctx)          # robots.txt / security.txt review
    dns_records.run(ctx)        # SPF / DMARC / CAA / MX

    if ctx.active and not ctx.out_of_time():
        disclosure.run(ctx)     # sensitive path detection (read-only GET probes)
        crawler.run(ctx)        # same-host limited crawl, link audit
        headers.cors_probe(ctx)  # reflected-origin / credentials CORS check
    elif ctx.active:
        ctx.add("Time budget", "WARN", "Scan time budget reached; active probes skipped.")

    transport.finalize(ctx)     # HSTS after all pages seen
    return ctx.checks, ctx.findings, ctx.meta


__all__ = ["run_checks", "finding", "fetch", "safe_fetch"]

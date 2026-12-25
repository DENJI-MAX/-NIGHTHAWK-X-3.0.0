# Modules

## Implemented (3.1.0)

- `scanner/checks/transport` — TLS/transport security
- `scanner/checks/headers` — security headers, CSP audit, CORS posture
- `scanner/checks/cookies` — cookie attribute audit
- `scanner/checks/fingerprint` — technology fingerprinting
- `scanner/checks/html_audit` — HTML/form/asset audit
- `scanner/checks/wellknown` — robots.txt / security.txt / sitemap
- `scanner/checks/dns_records` — SPF / DMARC / CAA / MX
- `scanner/checks/disclosure` — sensitive-path exposure (safe-active)
- `scanner/checks/crawler` — same-host limited crawl (safe-active)
- `scanner/minidns` — raw-socket DNS resolver (no third-party dependency)
- `scanner/report` — HTML + Markdown report renderers
- `scanner/storage` — SQLite history and JSON persistence

## Planned

- API/OpenAPI assessment module
- GraphQL surface inventory
- CVE/CWE intelligence feed
- Scan scheduling and result diffing
- SARIF export
- Community plugin framework

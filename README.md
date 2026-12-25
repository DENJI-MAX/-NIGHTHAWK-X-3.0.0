# NIGHTHAWK-X 3.0.0

A local, low-impact web security configuration assessment dashboard. The interface supports **Persian, English, Russian and Simplified Chinese**, with Persian RTL layout and Unicode-safe font fallbacks.

## Important release scope

This ZIP is a runnable 3.0.0 foundation that preserves the v2 scanner checks and adds the new charcoal/orange Command Platform UI, multilingual navigation, local SQLite history and JSON report downloads. It is **not** a claim that every item in the larger 3.0 specification is already implemented.

Implemented in this build:
- HTTP/HTTPS target parsing and public-IP validation
- TLS certificate validation and negotiated protocol/cipher observation
- HTTP response metadata; redirects are not followed
- Security-header presence checks
- Cookie attribute review (based on visible response headers)
- HTML forms inventory only; forms are never submitted
- Same-host link inventory
- Mixed-content observations
- Server and X-Powered-By banner observation
- robots.txt and security.txt status checks
- Passive and Safe Active profiles; Safe Active uses harmless OPTIONS only
- SQLite scan history and JSON report export
- CLI and local Flask dashboard
- Four UI languages: Persian, English, Russian and Chinese
- Collapsible desktop sidebar and mobile navigation
- Local-only dashboard binding by default

Not yet implemented: full project/target CRUD, persistent include/exclude scope rules, DNS rebinding-resistant pinned transport, API/GraphQL/OpenAPI assessment, CVE intelligence feeds, OWASP mapping database, YAML plugin execution, scheduler/queue/resume, SARIF/PDF/HTML export, scan comparison, full asset graph, full translation of report payloads, and full 17-page operational workflows. These are documented as future modules rather than represented as working features.

## Install

Python 3.11+ recommended. Windows PowerShell:

```powershell
py -3.11 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python app.py
```

Linux/macOS:

```bash
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.

## CLI

```bash
python cli.py https://example.com --profile passive --confirm-authorized --json report.json
```

Only run assessments against systems you own or have explicit written permission to assess.

## Language and fonts

The language selector is in the top navigation. Persian automatically switches the document to RTL. The CSS uses a Unicode-aware fallback stack (`Vazirmatn`, `Noto Sans Arabic`, `Noto Sans`, `Tahoma`, `Arial`, sans-serif). If these fonts are installed on the operating system, they are used automatically; otherwise the browser falls back to available system fonts. No remote font download is required.

## Safety

This is a low-impact configuration review, not a penetration-testing suite. It does not execute exploit payloads, SQLi/XSS probes, brute force, fuzzing, authentication bypass, credential attacks, destructive checks, form submissions, or state-changing requests. No credentials, API tokens or session cookies are requested by the application. Do not interpret potential findings as proof of compromise.

The v2 scanner's DNS validation and HTTP connection are separate operations. DNS rebinding and complex proxy/network topologies are not fully mitigated in this foundation. Use only in authorized environments and do not expose the local dashboard to the public internet.

## Tests

```bash
python -m unittest discover -s tests -v
```

License: MIT (see LICENSE).

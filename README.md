 <div align="center">

# NIGHTHAWK-X

### WEB SECURITY ASSESSMENT PLATFORM

**A lightweight, multilingual security assessment environment built for visibility, analysis, and responsible security testing.**

[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-black?style=flat-square&logo=flask)](https://flask.palletsprojects.com/)
[![Version](https://img.shields.io/badge/Version-3.0.0-C47A43?style=flat-square)](https://github.com/DENJI-MAX/NIGHTHAWK-X-3.0.0)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**OBSERVE · ASSESS · UNDERSTAND**

</div>

---

## 01 / Overview

NIGHTHAWK-X is a Python-powered web security assessment platform designed to provide structured visibility into publicly accessible web infrastructure.

Version 3.0.0 introduces a redesigned dashboard, a shared assessment engine, command-line execution, multilingual support, and locally stored assessment reports.

The platform focuses on identifying observable security configuration issues without relying on exploit payloads or destructive testing.

### Core Principles

- **Visibility:** Understand observable web security configurations.
- **Assessment:** Identify potential security weaknesses.
- **Evidence:** Preserve structured assessment results.
- **Control:** Require explicit authorization before assessment.
- **Simplicity:** Provide both graphical and command-line workflows.

## 02 / Platform Features

| Component | Description |
|---|---|
| Web Dashboard | Local security assessment interface |
| Assessment Engine | Shared Python assessment engine |
| CLI | Command-line assessment workflow |
| SQLite Storage | Persistent local assessment history |
| JSON Reports | Structured report generation |
| Language System | Four interface languages |
| Scope Validation | Public destination validation |

### Web Assessment

Current assessment capabilities include:

- HTTP response inspection.
- TLS certificate validation.
- Security header analysis.
- Cookie security attribute observations.
- HTTP and HTTPS configuration review.
- Mixed-content reference detection.
- HTML structure inspection.
- Same-host link discovery.
- Form metadata inspection without submitting forms.
- `robots.txt` and `security.txt` availability checks.
- Basic technology banner observations.

### Assessment Profiles

**Passive Profile**

Performs low-impact HTTP and TLS observations using the implemented assessment checks.

**Safe Active Profile**

Includes passive checks and one additional HTTP OPTIONS request.

Neither profile performs exploitation or destructive testing.

### Findings & Reports

Assessment results include:

- Target information.
- Assessment timestamp.
- Risk classification.
- Risk score.
- Severity distribution.
- Individual check results.
- Findings and confidence levels.
- Supporting evidence.
- Remediation recommendations.
- Assessment duration.

Reports are stored locally and can be exported in JSON format.

## 03 / Dashboard

NIGHTHAWK-X features a dark, structured dashboard designed around a security operations interface.

**Interface characteristics:**

- Dark charcoal visual theme.
- Subtle orange accent color.
- Sidebar navigation.
- Assessment overview.
- Activity history.
- Findings presentation.
- Language selector.
- Responsive interface layout.
- Persian RTL support.

## 04 / Language Support

The dashboard currently supports four languages.

| Language | Code | Direction |
|---|---|---|
| English | `en` | LTR |
| Persian | `fa` | RTL |
| Russian | `ru` | LTR |
| Chinese | `zh` | LTR |

Language selection is available directly from the dashboard.

## 05 / Technology Stack

| Technology | Purpose |
|---|---|
| Python 3.11+ | Core application |
| Flask | Web dashboard and API |
| Requests | HTTP communication |
| BeautifulSoup4 | HTML inspection |
| SQLite | Local data storage |
| JavaScript | Dashboard interactions |
| HTML5 / CSS3 | User interface |

## 06 / Architecture

The application uses a shared assessment engine for both the dashboard and CLI.

```text
NIGHTHAWK-X/
│
├── app.py
├── cli.py
├── config.py
├── requirements.txt
├── pyproject.toml
│
├── scanner/
│   ├── engine.py
│   ├── checks.py
│   ├── scope.py
│   └── storage.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── app.js
│   └── style.css
│
├── data/
│   └── reports/
│
├── docs/
│   ├── architecture.md
│   ├── installation.md
│   ├── modules.md
│   ├── plugins.md
│   └── safety.md
│
└── tests/
    └── test_scope.py
```

### Execution Flow

```text
       USER
        |
        v
  DASHBOARD / CLI
        |
        v
  SCOPE VALIDATION
        |
        v
  ASSESSMENT ENGINE
        |
        v
  SECURITY CHECKS
        |
        v
  FINDINGS & REPORTS
        |
        v
  SQLITE STORAGE
        |
        v
    JSON EXPORT
```

## 07 / Installation

### Requirements

- Python 3.11 or newer
- pip
- Windows 10/11 or Linux
- Internet connection for dependency installation

### Step 1. Clone the Repository

```bash
git clone https://github.com/DENJI-MAX/NIGHTHAWK-X-3.0.0.git
```

```bash
cd NIGHTHAWK-X-3.0.0
```

### Step 2. Create a Virtual Environment

**Windows (PowerShell):**

```powershell
py -3.11 -m venv .venv
```

```powershell
.venv\Scripts\Activate.ps1
```

**Linux:**

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

### Step 3. Install Dependencies

```bash
python -m pip install -r requirements.txt
```

### Step 4. Launch NIGHTHAWK-X

```bash
python app.py
```

### Step 5. Open the Dashboard

Open your browser and navigate to:

```text
http://127.0.0.1:5000
```

The dashboard runs locally by default.

## 08 / Command-Line Interface

NIGHTHAWK-X also provides a standalone command-line workflow.

**Display available options:**

```bash
python cli.py --help
```

**Run a passive assessment:**

```bash
python cli.py https://example.com --confirm-authorized
```

**Run a Safe Active assessment:**

```bash
python cli.py https://example.com --profile safe-active --confirm-authorized
```

**Export the result as JSON:**

```bash
python cli.py https://example.com --confirm-authorized --json report.json
```

Replace the example target with a website you own or have explicit permission to assess.

## 09 / Data & Storage

NIGHTHAWK-X uses a local SQLite database to maintain assessment history.

**Storage location:**

```text
data/nighthawk.sqlite3
```

Assessment records are stored locally and can be retrieved through the dashboard.

JSON reports are available for external analysis and record keeping.

## 10 / Security & Responsible Use

NIGHTHAWK-X is developed for authorized security assessment and defensive research.

The current implementation includes several safety restrictions:

- Explicit authorization confirmation.
- Public IP destination validation.
- Rejection of private and reserved IP destinations.
- No automatic redirect following.
- No HTML form submission.
- No credential or session-cookie collection.
- No brute-force operations.
- No exploit payload execution.
- No destructive or state-changing checks.

**Important:** The current DNS validation and subsequent HTTP connection are not pinned to the same resolved address. DNS rebinding remains a known limitation.

An assessment result is not a guarantee that a website is secure. Findings require appropriate interpretation and validation.

Read [Security Guidelines](docs/safety.md) before using the platform.

## 11 / Development Roadmap

The following capabilities are planned for future releases and are not represented as completed functionality.

- [ ] Advanced asset inventory.
- [ ] API security assessment.
- [ ] GraphQL and OpenAPI assessment.
- [ ] Declarative plugin framework.
- [ ] Centralized persistent scope management.
- [ ] CVE/CWE intelligence integration.
- [ ] Assessment scheduling.
- [ ] Task queues and scan resumption.
- [ ] SARIF report export.
- [ ] PDF and HTML reports.
- [ ] Advanced evidence management.
- [ ] Expanded automated test coverage.

## 12 / Testing

The project includes an initial automated test suite for target scope validation.

Run the available tests:

```bash
python -m unittest discover -s tests -v
```

Test results should be verified against the actual execution environment.

## 13 / Documentation

Additional technical documentation is available in the `docs/` directory.

| Document | Description |
|---|---|
| [Installation](docs/installation.md) | Installation information |
| [Architecture](docs/architecture.md) | Application architecture |
| [Modules](docs/modules.md) | Implemented and planned modules |
| [Plugins](docs/plugins.md) | Future plugin design |
| [Safety](docs/safety.md) | Security restrictions |

## 14 / License

NIGHTHAWK-X is distributed under the MIT License.

See the [LICENSE](LICENSE) file for details.

---

<div align="center">

### NIGHTHAWK-X 3.0.0

**Engineered for visibility. Built for responsible assessment.**

[Repository](https://github.com/DENJI-MAX/NIGHTHAWK-X-3.0.0) · [Documentation](docs/)

<sub>© NIGHTHAWK-X · Open Source Security Assessment Project</sub>

</div>

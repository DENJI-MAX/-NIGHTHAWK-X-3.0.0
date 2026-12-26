<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&height=270&color=0%3A070B14%2C50%3A14283D%2C100%3AFF8A3D&text=NIGHTHAWK-X%203.0&fontColor=ffffff&fontSize=68&fontAlignY=42&desc=MODULAR%20WEB%20SECURITY%20ASSESSMENT%20PLATFORM&descAlignY=66&descSize=17&animation=fadeIn&font=Orbitron" width="100%" alt="NIGHTHAWK-X 3.0 project title banner" />

<h1 align="center"><strong>🦅 NIGHTHAWK-X 3.0</strong></h1>

<p align="center"><strong>MODULAR WEB SECURITY ASSESSMENT PLATFORM</strong></p>

![Subsection](https://img.shields.io/badge/◆-MODULAR%20WEB%20SECURITY%20ASSESSMENT%20PLATFORM-C46A2C?style=flat-square&labelColor=1B2430)

### Modular Web Security Assessment Platform

**OBSERVE · ANALYZE · EXPLAIN · REMEDIATE**

A lightweight, multilingual, detection-only security assessment engine. Every finding connects observed evidence, impact context, and defensive remediation.

[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-202020?style=for-the-badge&logo=flask)](https://flask.palletsprojects.com/)
[![Version](https://img.shields.io/badge/Version-3.1.0-C47A43?style=for-the-badge)](https://github.com/DENJI-MAX/-NIGHTHAWK-X-3.0.0)
[![License](https://img.shields.io/badge/License-MIT-2ea44f?style=for-the-badge)](LICENSE)

</div>

<div align="center">

<table>
<tr>
<td align="center"><strong>01 / MODULAR ENGINE</strong><br><sub>Structured assessment modules</sub></td>
<td align="center"><strong>02 / EVIDENCE</strong><br><sub>Context-rich findings</sub></td>
<td align="center"><strong>03 / REPORTS</strong><br><sub>HTML · JSON · Markdown</sub></td>
</tr>
</table>

<img src="dashboard.png" width="94%" alt="NIGHTHAWK-X 3.0 dashboard preview">

<sub>VERSION 3.1 · DARK INTERFACE · ORANGE ACCENTS</sub>

</div>

---

![Section 1](https://img.shields.io/badge/SECTION%2001%20%E2%80%A2%20%E2%9C%A6%20EXPLORE%20THIS%20PROJECT-FF8A3D?style=for-the-badge&labelColor=111827)

## ✦ Explore this project

[Overview](#01--overview) · [Assessment coverage](#02--what-the-assessment-covers) · [Dashboard](#04--dashboard) · [Architecture](#05--architecture) · [Installation](#06--installation) · [CLI](#07--command-line-interface) · [Safety](#09--security--responsible-use) · [Documentation](#12--documentation)

---

![Section 2](https://img.shields.io/badge/SECTION%2002%20%E2%80%A2%2001%20%2F%20OVERVIEW-FF8A3D?style=for-the-badge&labelColor=111827)

## 01 / Overview

NIGHTHAWK-X is a Python-powered web security assessment platform that provides structured, evidence-based visibility into the observable security posture of public web infrastructure.

Version 3.1.0 is a major capability expansion of the 3.0 engine, rebuilt with a fully modular check architecture:

- **9 check modules** — transport/TLS, security headers + CSP audit, cookies, technology fingerprinting, HTML audit, well-known files, DNS email security, sensitive-path exposure, and a scope-limited crawler.
- **33 sensitive-path exposure probes** with content-signature verification to suppress false positives.
- **Attack-path analysis for every finding** — each report entry explains *how a real attacker would abuse the observed weakness* and *exactly how to fix it*, with CWE + OWASP Top-10 (2021) mappings.
- **A raw-socket DNS resolver** (no extra dependencies) for SPF / DMARC / CAA / MX email-security inspection.
- **Three export formats** — standalone printable HTML report, JSON, and Markdown — from both the dashboard and the CLI.
- **A redesigned minimal dashboard** — dark charcoal with orange accents, four languages (English, Persian RTL, Russian, Chinese), severity chips, an animated score gauge, and one-click report downloads.
- **Operational safety** — a scan time budget, reachability fast-fail, and strict scope validation.

> The platform focuses on identifying observable security configuration issues. It deliberately does **not** perform exploitation, payload injection, form submission, brute force, or destructive testing.

![Section 3](https://img.shields.io/badge/SECTION%2003%20%E2%80%A2%2002%20%2F%20WHAT%20THE%20ASSESSMENT%20COVERS-FF8A3D?style=for-the-badge&labelColor=111827)

## 02 / What the assessment covers

| Module | Checks (selection) | Findings reference |
|---|---|---|
| Transport / TLS | certificate validation & expiry horizon, protocol version, weak ciphers, HSTS coverage | CWE-319/324/327, OWASP A02 |
| Security headers | CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, COOP, COEP | CWE-79/1021/430, OWASP A03/A05 |
| CSP deep audit | report-only mode, `unsafe-inline` / `unsafe-eval`, wildcard sources, missing `object-src` / `base-uri` | CWE-79, OWASP A03 |
| CORS posture | reflected-origin, `*` + credentials, exposed cookie headers | CWE-942, OWASP A05 |
| Cookies | per-cookie Secure / HttpOnly / SameSite audit, `SameSite=None` without Secure | CWE-1004/352 |
| Technology fingerprint | server banners, version strings, CMS / framework / CDN markers in HTML and cookies | CWE-200, OWASP A06 |
| HTML audit | form action & method risks, mixed content, SRI on third-party scripts, sensitive comments, internal IPs, cache-control on form pages | CWE-311/598/353 |
| Well-known files | robots.txt sensitive-directory disclosure, security.txt, sitemap | CWE-538 |
| DNS email security | SPF, DMARC policy, CAA issuance constraints, MX inventory | CWE-290/295, OWASP A07 |
| Sensitive paths *(safe-active)* | `.git`, `.env`, backup archives, SQL dumps, `.htpasswd`, phpinfo, actuator, `WEB-INF/web.xml`, swagger/openapi, and 20+ more — **detection only, content-signature verified** | CWE-541, OWASP A05/A06 |
| Crawler *(safe-active)* | same-host limited crawl (≤ 8 pages), 5xx leaks, mixed content and internal IPs on internal pages | CWE-209/200 |

![Subsection](https://img.shields.io/badge/◆-ASSESSMENT%20PROFILES-C46A2C?style=flat-square&labelColor=1B2430)

### Assessment profiles

**Passive** — one page fetch, TLS handshake, DNS lookups, robots/security.txt: roughly 4 requests total.

**Safe Active** — adds the same-host crawl, the 33 sensitive-path probes, and one CORS origin observation: read-only GET/OPTIONS traffic only.

![Section 4](https://img.shields.io/badge/SECTION%2004%20%E2%80%A2%2003%20%2F%20ATTACK-PATH%20ANALYSIS%20(THE%20POINT%20OF%20THE%20REPORT)-FF8A3D?style=for-the-badge&labelColor=111827)

## 03 / Attack-path analysis (the point of the report)

Every finding carries five components:

```text
┌────────────────────────────────────────────────────────────┐
│ F-01  [Medium]  HSTS not enabled                           │
│ refs: CWE-319 · OWASP A02:2021                             │
│                                                            │
│ ⚔ Attack scenario — how an attacker uses this             │
│   Without HSTS, a user who types the domain makes at       │
│   least one plaintext request before the redirect. An     │
│   on-path attacker hijacks that first request and keeps    │
│   the victim on http:// for the whole session (SSL strip). │
│                                                            │
│ 🔭 Evidence observed: no Strict-Transport-Security header │
│ ✓ Remediation: send max-age=31536000; includeSubDomains   │
└────────────────────────────────────────────────────────────┘
```

The report is written for **defenders**: it describes the attacker's technique so owners understand *why* the finding matters, then gives the concrete fix.

![Section 5](https://img.shields.io/badge/SECTION%2005%20%E2%80%A2%2004%20%2F%20DASHBOARD-FF8A3D?style=for-the-badge&labelColor=111827)

## 04 / Dashboard

![Dashboard](dashboard.png)

The redesigned dashboard is minimal and quiet: a five-item sidebar (Scan, Findings, Recon, History, About), a single assessment card, and results that render inline.

![Scan results with attack-path analysis](attack-analysis.png)

Findings expand in place to show the full attack scenario, observed evidence, remediation, and CWE/OWASP references — no page reloads.

![Standalone HTML report](html-report.png)

Reports are self-contained HTML (also JSON / Markdown) — printable, archivable, and safe to email to a client.

![Subsection](https://img.shields.io/badge/◆-LANGUAGE%20SUPPORT-C46A2C?style=flat-square&labelColor=1B2430)

### Language support

Four languages ship in the dashboard: English (`en`), Persian (`fa`, full RTL), Russian (`ru`), Chinese (`zh`).

![Persian RTL dashboard](persian-rtl.png)

![Section 6](https://img.shields.io/badge/SECTION%2006%20%E2%80%A2%2005%20%2F%20ARCHITECTURE-FF8A3D?style=for-the-badge&labelColor=111827)

## 05 / Architecture

```text
NIGHTHAWK-X/
│
├── README.md
├── LICENSE
├── requirements.txt
├── pyproject.toml
│
├── app.py                 Flask dashboard entry point
├── cli.py                 command-line entry point
├── engine.py              assessment engine
├── scope.py               target-scope validation
├── http_client.py         low-impact HTTP client
├── minidns.py             DNS resolver
├── transport.py           TLS / transport checks
├── headers.py             security headers, CSP and CORS
├── cookies.py             cookie attribute checks
├── fingerprint.py         technology fingerprinting
├── html_audit.py          HTML and form audit
├── wellknown.py            well-known file checks
├── dns_records.py          DNS email-security checks
├── disclosure.py           sensitive-path checks
├── crawler.py              limited same-host crawler
├── finding.py              finding model
├── report.py               report rendering
├── storage.py              report storage
├── config.py               application settings
│
├── index.html              dashboard HTML
├── app.js                  dashboard JavaScript
├── style.css               dashboard styles
│
├── installation.md
├── architecture.md
├── modules.md
├── checks.md
├── safety.md
│
├── dashboard.png
├── scan-results.png
├── attack-analysis.png
├── html-report.png
└── persian-rtl.png
```

![Subsection](https://img.shields.io/badge/◆-EXECUTION%20FLOW-C46A2C?style=flat-square&labelColor=1B2430)

### Execution flow

```text
        USER
         |
   DASHBOARD / CLI
         |
  SCOPE VALIDATION ── rejects private/reserved IPs, odd ports, non-DNS targets
         |
   ASSESSMENT ENGINE ── time budget, reachability fast-fail
         |
    CHECK MODULES (9)
         |
  FINDINGS + ATTACK-PATH ANALYSIS
         |
  SQLITE + JSON / HTML / MD EXPORTS
```

> **Repository layout note:** The files currently visible in this repository are stored at the root level. However, the current `app.py` and `cli.py` imports refer to a `scanner/` package, while the dashboard entry point expects `templates/index.html` and `static/app.js` / `static/style.css`. Those directories are not present in the current root listing. The README paths and architecture below describe the files that are actually present; the application layout must be reconciled before the launch commands can be expected to work.

![Section 7](https://img.shields.io/badge/SECTION%2007%20%E2%80%A2%2006%20%2F%20INSTALLATION-FF8A3D?style=for-the-badge&labelColor=111827)

## 06 / Installation

![Subsection](https://img.shields.io/badge/◆-REQUIREMENTS-C46A2C?style=flat-square&labelColor=1B2430)

### Requirements

- Python 3.11 or newer
- pip
- Windows 10/11 or Linux
- Internet connection for dependency installation

![Subsection](https://img.shields.io/badge/◆-STEP%201.%20CLONE%20THE%20REPOSITORY-C46A2C?style=flat-square&labelColor=1B2430)

### Step 1. Clone the repository

```bash
git clone https://github.com/DENJI-MAX/-NIGHTHAWK-X-3.0.0.git
cd NIGHTHAWK-X-3.0.0
```

![Subsection](https://img.shields.io/badge/◆-STEP%202.%20CREATE%20A%20VIRTUAL%20ENVIRONMENT-C46A2C?style=flat-square&labelColor=1B2430)

### Step 2. Create a virtual environment

**Windows (PowerShell):**

```powershell
py -3.11 -m venv .venv
.venv\Scripts\Activate.ps1
```

**Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

![Subsection](https://img.shields.io/badge/◆-STEP%203.%20INSTALL%20DEPENDENCIES-C46A2C?style=flat-square&labelColor=1B2430)

### Step 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

![Subsection](https://img.shields.io/badge/◆-STEP%204.%20LAUNCH%20THE%20DASHBOARD-C46A2C?style=flat-square&labelColor=1B2430)

### Step 4. Launch the dashboard

```bash
python app.py
```

When the repository package and dashboard asset paths have been reconciled as noted above, open <http://127.0.0.1:5000>, pick a profile, confirm authorization, and assess.

![Section 8](https://img.shields.io/badge/SECTION%2008%20%E2%80%A2%2007%20%2F%20COMMAND-LINE%20INTERFACE-FF8A3D?style=for-the-badge&labelColor=111827)

## 07 / Command-line interface

```bash
# passive assessment
python cli.py https://example.com --confirm-authorized

# safe-active (crawl + sensitive paths + CORS observation)
python cli.py https://example.com --profile safe-active --confirm-authorized

# export every format
python cli.py https://example.com --confirm-authorized \
    --html report.html --json report.json --md report.md
```

Sample console output:

```text
NIGHTHAWK-X 3.1.0 | https://example.com | profile: safe-active
Risk: Medium | score 33/100 | grade B | 1.56s
Findings: 10 (Medium: 3 · Low: 3 · Info: 4)
  [Medium ] F-01 HSTS not enabled
  [Medium ] F-02 Missing security header: Content-Security-Policy
  ...
Checks executed: 28 | requests issued: 38
```

Replace the example target with a website you own or have explicit permission to assess.

![Section 9](https://img.shields.io/badge/SECTION%2009%20%E2%80%A2%2008%20%2F%20DATA%20%26%20STORAGE-FF8A3D?style=for-the-badge&labelColor=111827)

## 08 / Data & storage

- Assessment history: `data/nighthawk.sqlite3` (SQLite)
- Full reports: `data/reports/<scan_id>.json`
- Exports: dashboard download buttons or CLI flags — HTML / JSON / Markdown

All data stays on your machine.

![Section 10](https://img.shields.io/badge/SECTION%2010%20%E2%80%A2%2009%20%2F%20SECURITY%20%26%20RESPONSIBLE%20USE-FF8A3D?style=for-the-badge&labelColor=111827)

## 09 / Security & responsible use

NIGHTHAWK-X is developed for **authorized security assessment and defensive research**.

Safety restrictions implemented in this release:

- Explicit authorization confirmation before every assessment.
- Public-destination validation; private, loopback, link-local, reserved and multicast IPs are rejected; DNS-resolved addresses must be public.
- Only HTTP/HTTPS on ports 80/443; no query strings, fragments, or embedded credentials in targets.
- No automatic redirect following.
- No HTML form submission — forms are inventoried, never posted.
- No credential or session-cookie collection.
- No brute force, no exploit payload execution, no destructive or state-changing checks.
- Body reads are capped; requests are issued with a fixed user-agent and a scan time budget.

**Known limitation:** DNS validation and the subsequent HTTP connection are not pinned to the same resolved address, so DNS rebinding remains a theoretical concern.

An assessment result is not a guarantee that a website is secure. Findings require interpretation and validation by a human professional.

Read [Safety Guidelines](safety.md) before using the platform.

![Section 11](https://img.shields.io/badge/SECTION%2011%20%E2%80%A2%2010%20%2F%20TESTING-FF8A3D?style=for-the-badge&labelColor=111827)

## 10 / Testing

```bash
python -m unittest discover -s tests -v
```

The suite covers target scope validation (private-IP rejection, scheme/port/query restrictions, public resolution acceptance).

![Section 12](https://img.shields.io/badge/SECTION%2012%20%E2%80%A2%2011%20%2F%20ROADMAP-FF8A3D?style=for-the-badge&labelColor=111827)

## 11 / Roadmap

- [ ] API security assessment (OpenAPI-driven, read-only)
- [ ] GraphQL surface inventory
- [ ] CVE/CWE intelligence feed integration
- [ ] Assessment scheduling and diffing between scans
- [ ] SARIF export
- [ ] Plugin framework for community checks

![Section 13](https://img.shields.io/badge/SECTION%2013%20%E2%80%A2%2012%20%2F%20DOCUMENTATION-FF8A3D?style=for-the-badge&labelColor=111827)

## 12 / Documentation

| Document | Description |
|---|---|
| [Installation](installation.md) | Setup details |
| [Architecture](architecture.md) | Engine and module design |
| [Modules](modules.md) | Implemented modules |
| [Checks reference](checks.md) | Full catalog of checks, severities, references |
| [Safety](safety.md) | Safety restrictions and responsible use |

![Section 14](https://img.shields.io/badge/SECTION%2014%20%E2%80%A2%2013%20%2F%20LICENSE-FF8A3D?style=for-the-badge&labelColor=111827)

## 13 / License

NIGHTHAWK-X is distributed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

![Subsection](https://img.shields.io/badge/◆-NIGHTHAWK-X%203.1.0-C46A2C?style=flat-square&labelColor=1B2430)

### NIGHTHAWK-X 3.1.0

**Engineered for visibility. Built for responsible assessment.**

<sub>© NIGHTHAWK-X · Open Source Security Assessment Project</sub>

</div>

---

![Persian](https://img.shields.io/badge/🇮🇷-نسخه%20فارسی-FF8A3D?style=for-the-badge&labelColor=111827)

<div dir="rtl" align="right">

## 🇮🇷 راهنمای فارسی NIGHTHAWK-X 3.0

**پلتفرم ماژولار ارزیابی امنیت وب**

NIGHTHAWK-X یک پلتفرم مبتنی بر پایتون برای بررسی دفاعی وضعیت امنیتی قابل مشاهده وب‌سایت‌هاست. نسخه 3.1.0 موتور نسخه 3 را با معماری ماژولار، شواهد قابل بررسی و گزارش‌های چندقالبی گسترش می‌دهد.

### ✨ معرفی قابلیت‌ها

- معماری شامل ۹ ماژول بررسی: ارتباط و TLS، هدرهای امنیتی و CSP، کوکی‌ها، شناسایی فناوری، بررسی HTML، فایل‌های شناخته‌شده، امنیت ایمیل مبتنی بر DNS، مسیرهای حساس و خزنده محدود.
- ۳۳ بررسی فقط‌خواندنی برای نشانه‌های افشای مسیرهای حساس، همراه با اعتبارسنجی امضای محتوا برای کاهش هشدار اشتباه.
- تحلیل مسیر اثرگذاری برای یافته‌ها، همراه با شواهد، توضیح ریسک، راهکار اصلاح و ارجاع‌های CWE و OWASP Top 10.
- بررسی رکوردهای SPF، DMARC، CAA و MX با حل‌کننده DNS داخلی.
- خروجی گزارش در قالب HTML مستقل و قابل چاپ، JSON و Markdown.
- داشبورد تیره با جزئیات نارنجی، نمایش شدت یافته‌ها، نمودار امتیاز متحرک و دانلود سریع گزارش.
- پشتیبانی از چهار زبان انگلیسی، فارسی راست‌به‌چپ، روسی و چینی.
- کنترل محدوده هدف، محدودیت زمانی ارزیابی و بررسی دسترس‌پذیری پیش از ادامه.

این پروژه برای شناسایی نشانه‌های قابل مشاهده پیکربندی امنیتی ساخته شده است و عملیات بهره‌برداری، تزریق payload، ارسال فرم، brute-force یا آزمون مخرب انجام نمی‌دهد.

### 🔎 حوزه‌های بررسی

| بخش | موارد بررسی |
|---|---|
| ارتباط و TLS | اعتبار و تاریخ انقضای گواهی، نسخه پروتکل، رمزنگاری ضعیف و HSTS |
| هدرهای امنیتی | CSP، HSTS، X-Frame-Options، X-Content-Type-Options، Referrer-Policy، Permissions-Policy، COOP و COEP |
| سیاست CSP | حالت Report-Only، منابع wildcard و تنظیمات ناامن یا ناقص |
| CORS | نشانه‌های بازتاب Origin، ترکیب wildcard و اعتبارنامه و هدرهای کوکی |
| کوکی‌ها | ویژگی‌های Secure، HttpOnly و SameSite |
| شناسایی فناوری | سرور، نسخه‌ها، CMS، فریم‌ورک و نشانه‌های CDN |
| بررسی HTML | فرم‌ها، محتوای ترکیبی، SRI، توضیحات حساس و نشانه‌های افشای IP داخلی |
| فایل‌های عمومی | robots.txt، security.txt و sitemap |
| امنیت ایمیل DNS | رکوردهای SPF، DMARC، CAA و MX |
| مسیرهای حساس | بررسی فقط‌خواندنی مسیرهای شناخته‌شده و اعتبارسنجی محتوای پاسخ |
| خزنده محدود | پیمایش محدود صفحات همان میزبان و بررسی نشانه‌های امنیتی منتخب |

### 🎯 پروفایل‌های ارزیابی

- **Passive:** دریافت محدود صفحه اصلی، بررسی TLS، جست‌وجوی DNS و منابع عمومی منتخب.
- **Safe Active:** اضافه شدن خزنده محدود همان میزبان، بررسی مسیرهای حساس و مشاهده محدود CORS با درخواست‌های فقط‌خواندنی GET و OPTIONS.

Safe Active به معنی بهره‌برداری نیست. این حالت فرم ارسال نمی‌کند، brute-force انجام نمی‌دهد و عمداً داده‌ای را در مقصد تغییر نمی‌دهد.

### 📊 یافته‌ها و گزارش‌ها

هر یافته، بسته به نوع بررسی، می‌تواند شامل شناسه، شدت، دسته‌بندی، میزان اطمینان، شواهد مشاهده‌شده، سناریوی اثرگذاری، راهکار اصلاح و ارجاع‌های CWE و OWASP باشد.

امتیاز ریسک فعلی با وزن‌دهی شدت‌ها محاسبه می‌شود:

```text
Score = min(100,
    Critical × 30 +
    High     × 18 +
    Medium   ×  8 +
    Low      ×  3
)
```

یافته‌های اطلاعاتی به امتیاز اضافه نمی‌شوند. این عدد فقط برای اولویت‌بندی است و احتمال نفوذ یا تضمین امنیت را نشان نمی‌دهد.

گزارش‌ها در سه قالب ارائه می‌شوند:
- **HTML:** گزارش مستقل، مناسب مشاهده و چاپ
- **JSON:** داده ساختاریافته برای پردازش
- **Markdown:** گزارش متنی قابل استفاده در مستندات

### 🖥️ داشبورد و زبان‌ها

داشبورد شامل بخش‌های اسکن، یافته‌ها، شناسایی اطلاعات عمومی، تاریخچه و درباره پروژه است. جزئیات هر یافته در همان صفحه باز می‌شود و شواهد، توضیح اثرگذاری، راهکار اصلاح و ارجاع‌ها را نمایش می‌دهد.

زبان‌های رابط: انگلیسی، فارسی با پشتیبانی کامل RTL، روسی و چینی.

### 🧩 معماری و جریان اجرا

جریان کلی برنامه:

```text
داشبورد یا CLI
      |
اعتبارسنجی محدوده هدف
      |
موتور ارزیابی
      |
ماژول‌های بررسی
      |
یافته‌ها و محاسبه ریسک
      |
ذخیره محلی و تولید گزارش
      |
HTML / JSON / Markdown
```

اجزای اصلی شامل `app.py` برای داشبورد، `cli.py` برای خط فرمان، `engine.py` برای موتور، `scope.py` برای اعتبارسنجی هدف، `http_client.py` برای ارتباط محدود HTTP، `minidns.py` برای DNS، ماژول‌های بررسی، `finding.py` برای ساختار یافته‌ها، `report.py` برای گزارش و `storage.py` برای ذخیره‌سازی هستند.

برای جزئیات فنی بیشتر فایل‌های [architecture.md](architecture.md) و [modules.md](modules.md) را مطالعه کنید.

### ⚙️ نصب

پیش‌نیازها: Python نسخه 3.11 یا جدیدتر، pip، ویندوز 10/11 یا لینوکس و دسترسی اینترنت برای نصب وابستگی‌ها.

```bash
git clone https://github.com/DENJI-MAX/-NIGHTHAWK-X-3.0.0.git
cd -NIGHTHAWK-X-3.0.0
python -m venv .venv
```

فعال‌سازی محیط مجازی:

**ویندوز PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**لینوکس:**

```bash
source .venv/bin/activate
```

نصب وابستگی‌ها و اجرای داشبورد:

```bash
python -m pip install -r requirements.txt
python app.py
```

سپس آدرس محلی `http://127.0.0.1:5000` را در مرورگر باز کنید.

### ⌨️ رابط خط فرمان

نمونه ارزیابی Passive:

```bash
python cli.py https://example.com --confirm-authorized
```

نمونه ارزیابی Safe Active:

```bash
python cli.py https://example.com --profile safe-active --confirm-authorized
```

خروجی گرفتن در قالب‌های مختلف:

```bash
python cli.py https://example.com --confirm-authorized \
  --html report.html \
  --json report.json \
  --md report.md
```

فقط دامنه‌ای را وارد کنید که مالک آن هستید یا مجوز صریح برای ارزیابی آن دارید.

### 🛡️ ایمنی و استفاده مسئولانه

محدودیت‌های امنیتی شامل تأیید مجوز، اعتبارسنجی URL و مقصد، محدودیت پورت‌های وب، رد مقصدهای خصوصی و غیرعمومی، بررسی DNS، غیرفعال بودن دنبال‌کردن خودکار redirect، حفظ اعتبارسنجی TLS، محدودیت زمان و اندازه پاسخ، خزنده محدود، ارسال نکردن فرم‌ها و حذف اطلاعات حساس از شواهد گزارش است.

گزارش پاک تضمین نمی‌کند وب‌سایت امن باشد. بررسی خودکار ممکن است هشدار اشتباه یا از قلم‌افتادگی داشته باشد و جایگزین بازبینی دستی، بررسی کد یا ارزیابی حرفه‌ای نیست. پیش از هر بررسی، فایل [safety.md](safety.md) را بخوانید.

### 🧪 آزمون، مستندات و توسعه

اجرای آزمون‌ها:

```bash
python -m unittest discover -s tests -v
```

مستندات پروژه شامل نصب، معماری، ماژول‌ها، فهرست بررسی‌ها و راهنمای ایمنی است. مشارکت در بهبود مستندات، گزارش باگ و توسعه بررسی‌های دفاعی کم‌اثر پذیرفته می‌شود.

### 🗺️ نقشه راه

- بررسی دفاعی API و مستندات OpenAPI به‌صورت فقط‌خواندنی
- فهرست‌برداری از سطح GraphQL
- اتصال اطلاعات CVE و CWE
- زمان‌بندی ارزیابی و مقایسه نتایج
- خروجی SARIF
- چارچوب افزونه برای بررسی‌های جامعه توسعه‌دهندگان

موارد بالا ایده‌های آینده هستند و نباید به‌عنوان قابلیت‌های تکمیل‌شده نسخه فعلی در نظر گرفته شوند.

### 📄 مجوز

پروژه تحت مجوز **MIT** منتشر شده است. جزئیات در فایل [LICENSE](LICENSE) قرار دارد.

> **نکته مهم درباره چیدمان مخزن:** مستندات فعلی به یک اختلاف ساختاری اشاره می‌کنند: برخی importهای `app.py` و `cli.py` به بسته `scanner/` و مسیرهای داشبورد به پوشه‌های `templates/` و `static/` ارجاع می‌دهند، در حالی که این پوشه‌ها در فهرست فعلی فایل‌های ریشه دیده نمی‌شوند. بنابراین پیش از اجرای برنامه باید این اختلاف مسیرها بررسی و هماهنگ شود.

</div>


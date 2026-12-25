/* NIGHTHAWK-X 3.1.0 dashboard — vanilla JS, 4 languages (en/fa/ru/zh) */
"use strict";

const I18N = {
  en: {
    brandSub: "SECURITY ASSESSMENT", navScan: "New Scan", navFindings: "Findings",
    navTech: "Recon", navHistory: "History", navAbout: "About & Safety",
    pageTitle: "Authorized Web Security Assessment", engineReady: "engine ready",
    scanEyebrow: "ASSESS A TARGET", scanTitle: "New Assessment",
    scanSub: "Detection-only review of a public target you are authorized to assess.",
    targetUrl: "Target URL", profile: "Profile",
    passive: "Passive — single page + DNS + TLS",
    safeActive: "Safe Active — + crawl & sensitive paths",
    start: "Start Assessment", scanning: "Assessing…",
    authorization: "I own this target or have explicit written permission to assess it.",
    safetyTitle: "Safety boundary",
    safetyText: "GET/OPTIONS requests only. No exploits, payloads, form submissions, brute force or destructive tests.",
    findingsSub: "Each finding shows the attacker's path and the fix. Content of saved reports.",
    techSub: "Technologies, TLS, DNS records and crawl stats from the last assessment.",
    historySub: "Locally stored assessments (SQLite + JSON files).",
    noFindings: "Run a scan first — findings from saved reports appear here.",
    noData: "No data yet.", thTime: "Time", thRisk: "Risk", thCounts: "Findings",
    thActions: "Report", errAuth: "Confirm the authorization checkbox first.",
    errTarget: "Enter a target URL.", scanFail: "Assessment failed: ",
    aboutH: "What NIGHTHAWK-X does",
    aboutP1: "A low-impact, detection-only web security assessment platform: security headers, CSP audit, TLS & certificate checks, cookie flags, CORS posture, DNS email-security records (SPF/DMARC/CAA), technology fingerprinting, sensitive-path exposure and a limited same-host crawl — each finding explains how an attacker would abuse the weakness and how to fix it.",
    aboutH2: "What it never does", never1: "No exploit payloads, no SQL injection / XSS attack strings.",
    never2: "No form submissions, credential collection or brute force.",
    never3: "No destructive, state-changing or high-volume requests.",
    never4: "Redirects are never followed; private/reserved targets are rejected.",
    faNote: "This tool is for authorized, responsible assessment only; every finding explains the attacker's abuse path and the fix.",
    footer: "authorized low-impact security assessment platform.",
    attack: "Attack scenario — how an attacker uses this",
    evidence: "Evidence observed", fix: "Remediation", refs: "References",
    checksLog: "Check log", categories: "Categories", download: "Download",
    htmlReport: "HTML report", jsonReport: "JSON", mdReport: "Markdown",
    viewFindings: "View findings page", confirmDelete: "Delete this report?",
    target: "Target", profileLbl: "Profile", duration: "Duration",
    technologies: "Technologies", tls: "TLS", dns: "DNS", crawl: "Crawl",
    forms: "Forms inventoried", links: "Links inventoried", pages: "Pages fetched",
  },
  fa: {
    brandSub: "ارزیابی امنیتی", navScan: "اسکن جدید", navFindings: "یافته‌ها",
    navTech: "رکن", navHistory: "تاریخچه", navAbout: "درباره و ایمنی",
    pageTitle: "ارزیابی امنیت وبِ مجاز", engineReady: "موتور آماده است",
    scanEyebrow: "ارزیابی یک هدف", scanTitle: "ارزیابی جدید",
    scanSub: "بررسی صرفاً تشخیصیِ یک هدف عمومی که مجاز به ارزیابی آن هستید.",
    targetUrl: "آدرس هدف", profile: "پروفایل",
    passive: "غیرفعال — یک صفحه + DNS + TLS",
    safeActive: "ایمنِ فعال — + کراول و مسیرهای حساس",
    start: "شروع ارزیابی", scanning: "در حال ارزیابی…",
    authorization: "مالک این هدف هستم یا اجازه‌ی کتبی صریح برای ارزیابی دارم.",
    safetyTitle: "مرز ایمنی",
    safetyText: "فقط درخواست‌های GET/OPTIONS. بدون اکسپلویت، payload، ارسال فرم، brute force یا تست مخرب.",
    findingsSub: "هر یافته مسیر مهاجم و راه رفع را نشان می‌دهد؛ محتوای گزارش‌های ذخیره‌شده.",
    techSub: "تکنولوژی‌ها، TLS، رکوردهای DNS و آمار کراولِ آخرین ارزیابی.",
    historySub: "ارزیابی‌های ذخیره‌شده‌ی محلی (SQLite + فایل JSON).",
    noFindings: "اول یک اسکن اجرا کنید — یافته‌های گزارش‌های ذخیره‌شده اینجا نمایش داده می‌شوند.",
    noData: "هنوز داده‌ای نیست.", thTime: "زمان", thRisk: "ریسک", thCounts: "یافته‌ها",
    thActions: "گزارش", errAuth: "ابتدا تأیید مجوز را تیک بزنید.",
    errTarget: "آدرس هدف را وارد کنید.", scanFail: "ارزیابی ناموفق بود: ",
    aboutH: "نایت‌هاوک-ایکس چه می‌کند",
    aboutP1: "پلتفرم ارزیابی امنیت وب با اثر کم و صرفاً تشخیصی: هدرهای امنیتی، تحلیل CSP، بررسی TLS و گواهی، فلگ‌های کوکی، وضعیت CORS، رکوردهای ایمنی ایمیل در DNS (SPF/DMARC/CAA)، انگشت‌نگاری تکنولوژی، افشای مسیرهای حساس و کراول محدود همان هاست — هر یافته توضیح می‌دهد مهاجم چگونه از ضعف سوءاستفاده می‌کند و چگونه رفع شود.",
    aboutH2: "هرگز چه می‌کند", never1: "هیچ payload اکسپلویت یا رشته‌ی حمله‌ی SQLi/XSS ارسال نمی‌شود.",
    never2: "هیچ ارسال فرم، جمع‌آوری credential یا brute force وجود ندارد.",
    never3: "هیچ درخواست مخرب، تغییردهنده‌ی وضعیت یا پرب‌حجم ارسال نمی‌شود.",
    never4: "ریدایرکت‌ها هرگز دنبال نمی‌شوند؛ اهداف خصوصی/رزرو رد می‌شوند.",
    faNote: "این ابزار فقط برای ارزیابی مجاز و مسئولانه است؛ هر یافته مسیر سوءاستفاده مهاجم و راه رفع را توضیح می‌دهد.",
    footer: "پلتفرم ارزیابی امنیتی کم‌اثرِ مجاز.",
    attack: "سناریوی حمله — مهاجم چگونه از این استفاده می‌کند",
    evidence: "شواهد مشاهده‌شده", fix: "راه رفع", refs: "مراجع",
    checksLog: "گزارش چک‌ها", categories: "دسته‌ها", download: "دانلود",
    htmlReport: "گزارش HTML", jsonReport: "JSON", mdReport: "Markdown",
    viewFindings: "نمایش صفحه‌ی یافته‌ها", confirmDelete: "این گزارش حذف شود؟",
    target: "هدف", profileLbl: "پروفایل", duration: "مدت",
    technologies: "تکنولوژی‌ها", tls: "TLS", dns: "DNS", crawl: "کراول",
    forms: "فرم‌های فهرست‌شده", links: "لینک‌های فهرست‌شده", pages: "صفحات دریافت‌شده",
  },
  ru: {
    brandSub: "АУДИТ БЕЗОПАСНОСТИ", navScan: "Новое сканирование", navFindings: "Находки",
    navTech: "Разведка", navHistory: "История", navAbout: "О проекте и безопасности",
    pageTitle: "Авторизованный аудит веб-безопасности", engineReady: "движок готов",
    scanEyebrow: "ОЦЕНИТЬ ЦЕЛЬ", scanTitle: "Новая оценка",
    scanSub: "Детектирующий обзор публичной цели, которую вы вправе оценивать.",
    targetUrl: "URL цели", profile: "Профиль",
    passive: "Пассивный — страница + DNS + TLS",
    safeActive: "Безопасно-активный — + обход и чувствительные пути",
    start: "Начать оценку", scanning: "Оценка…",
    authorization: "Я владею этой целью или имею письменное разрешение на её оценку.",
    safetyTitle: "Граница безопасности",
    safetyText: "Только запросы GET/OPTIONS. Никаких эксплойтов, payload, отправки форм, brute force или деструктивных тестов.",
    findingsSub: "Каждая находка показывает путь атакующего и способ устранения.",
    techSub: "Технологии, TLS, DNS-записи и статистика обхода последней оценки.",
    historySub: "Локально сохранённые оценки (SQLite + JSON).",
    noFindings: "Сначала выполните сканирование.", noData: "Данных пока нет.",
    thTime: "Время", thRisk: "Риск", thCounts: "Находки", thActions: "Отчёт",
    errAuth: "Сначала подтвердите авторизацию.", errTarget: "Введите URL цели.",
    scanFail: "Ошибка оценки: ",
    aboutH: "Что делает NIGHTHAWK-X",
    aboutP1: "Платформа малоинвазивной детектирующей оценки веб-безопасности: security-заголовки, аудит CSP, TLS и сертификаты, флаги cookie, CORS, DNS-записи (SPF/DMARC/CAA), отпечатки технологий, доступность чувствительных путей и ограниченный обход — каждая находка объясняет, как злоумышленник использовал бы уязвимость и как её устранить.",
    aboutH2: "Чего никогда не делает", never1: "Никаких эксплойт-payload или SQLi/XSS строк.",
    never2: "Никакой отправки форм, сбора учетных данных или brute force.",
    never3: "Никаких деструктивных или state-changing запросов.",
    never4: "Редиректы не отслеживаются; приватные цели отклоняются.",
    faNote: "Инструмент только для авторизованной ответственной оценки.",
    footer: "авторизованная платформа аудита безопасности.",
    attack: "Сценарий атаки — как атакующий это использует",
    evidence: "Наблюдаемое доказательство", fix: "Устранение", refs: "Ссылки",
    checksLog: "Журнал проверок", categories: "Категории", download: "Скачать",
    htmlReport: "HTML-отчёт", jsonReport: "JSON", mdReport: "Markdown",
    viewFindings: "Открыть находки", confirmDelete: "Удалить этот отчёт?",
    target: "Цель", profileLbl: "Профиль", duration: "Длительность",
    technologies: "Технологии", tls: "TLS", dns: "DNS", crawl: "Обход",
    forms: "Форм", links: "Ссылок", pages: "Страниц",
  },
  zh: {
    brandSub: "安全评估", navScan: "新建扫描", navFindings: "发现",
    navTech: "侦察", navHistory: "历史", navAbout: "关于与安全",
    pageTitle: "授权的 Web 安全评估", engineReady: "引擎就绪",
    scanEyebrow: "评估目标", scanTitle: "新建评估",
    scanSub: "对您被授权评估的公共目标进行仅检测式审查。",
    targetUrl: "目标 URL", profile: "配置",
    passive: "被动 — 单页 + DNS + TLS",
    safeActive: "安全主动 — + 爬取与敏感路径",
    start: "开始评估", scanning: "评估中…",
    authorization: "我拥有该目标或持有明确的书面评估授权。",
    safetyTitle: "安全边界",
    safetyText: "仅 GET/OPTIONS 请求。无漏洞利用、无 payload、无表单提交、无暴力破解、无破坏性测试。",
    findingsSub: "每个发现都展示攻击者路径与修复方法。",
    techSub: "最近一次评估的技术、TLS、DNS 记录与爬取统计。",
    historySub: "本地保存的评估（SQLite + JSON）。",
    noFindings: "请先运行扫描。", noData: "暂无数据。",
    thTime: "时间", thRisk: "风险", thCounts: "发现", thActions: "报告",
    errAuth: "请先勾选授权确认。", errTarget: "请输入目标 URL。",
    scanFail: "评估失败：",
    aboutH: "NIGHTHAWK-X 做什么",
    aboutP1: "低影响、仅检测的 Web 安全评估平台：安全头、CSP 审计、TLS 与证书检查、Cookie 标志、CORS 姿态、DNS 邮件安全记录（SPF/DMARC/CAA）、技术指纹、敏感路径暴露与有限同站爬取——每个发现都解释攻击者如何滥用该弱点以及如何修复。",
    aboutH2: "绝不做什么", never1: "不发送任何漏洞利用 payload 或 SQLi/XSS 攻击字符串。",
    never2: "不提交表单、不收集凭据、不暴力破解。",
    never3: "不发起破坏性、状态改变或高流量请求。",
    never4: "从不跟随重定向；拒绝私有/保留目标。",
    faNote: "本工具仅用于授权与负责任的评估。",
    footer: "授权的低影响安全评估平台。",
    attack: "攻击场景——攻击者如何利用",
    evidence: "观察到的证据", fix: "修复建议", refs: "参考",
    checksLog: "检查日志", categories: "类别", download: "下载",
    htmlReport: "HTML 报告", jsonReport: "JSON", mdReport: "Markdown",
    viewFindings: "查看发现页", confirmDelete: "删除该报告？",
    target: "目标", profileLbl: "配置", duration: "耗时",
    technologies: "技术栈", tls: "TLS", dns: "DNS", crawl: "爬取",
    forms: "表单", links: "链接", pages: "已抓取页面",
  },
};

const SEV_COLORS = {Critical:"#ff4d4d",High:"#ff8a3d",Medium:"#ffd166",Low:"#74c69d",Info:"#8d99ae"};
const RISK_COLORS = {Critical:"#ff4d4d",High:"#ff8a3d",Medium:"#ffd166",Low:"#74c69d",Informational:"#8d99ae"};
let lang = "en";
let lastReport = null;

const $ = (s) => document.querySelector(s);
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

function applyLang() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  localStorage.setItem("nighthawk-lang", lang);
}

/* ---------------- navigation ---------------- */
document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    link.classList.add("active");
    document.querySelectorAll(".content").forEach((p) => p.classList.add("hidden"));
    const page = document.getElementById("page-" + link.dataset.page);
    if (page) page.classList.remove("hidden");
  });
});

$("#language").addEventListener("change", () => {
  lang = $("#language").value;
  applyLang();
  if (lastReport) renderResult(lastReport);
});

/* ---------------- scan ---------------- */
$("#runScan").addEventListener("click", async () => {
  const target = $("#target").value.trim();
  const msg = $("#scanMessage");
  if (!target) return showMsg(msg, t("errTarget"), "error");
  if (!$("#authorized").checked) return showMsg(msg, t("errAuth"), "error");
  const btn = $("#runScan");
  btn.disabled = true;
  btn.lastElementChild.textContent = t("scanning");
  showMsg(msg, "", null);
  try {
    const res = await fetch("/api/scan", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({target, profile: $("#profile").value, authorized: true}),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "failed");
    lastReport = data;
    renderResult(data);
    loadHistory();
  } catch (err) {
    showMsg(msg, t("scanFail") + err.message, "error");
  } finally {
    btn.disabled = false;
    btn.lastElementChild.textContent = t("start");
  }
});

function showMsg(el, text, kind) {
  el.className = "message" + (kind ? " " + kind : "");
  el.textContent = text || "";
}

/* ---------------- render ---------------- */
function renderResult(r) {
  const color = RISK_COLORS[r.overall_risk] || "#8d99ae";
  const counts = Object.entries(r.counts)
    .map(([sev, n]) => `<span class="chip" style="--c:${SEV_COLORS[sev]}"><i></i>${sev}: ${n}</span>`)
    .join("");
  const findings = r.findings.length
    ? r.findings.map((f) => renderFinding(f)).join("")
    : `<div class="empty">${t("noFindings")}</div>`;
  $("#resultArea").innerHTML = `
  <div class="result-sum">
    ${gaugeSvg(r.risk_score, color)}
    <div class="riskline">
      <div class="riskword" style="color:${color}">${r.overall_risk} · ${r.risk_grade}</div>
      <div class="chips">${counts}</div>
      <div class="export-row">
        <a href="/api/report/${r.scan_id}.html" target="_blank"> ⇩ ${t("htmlReport")}</a>
        <a href="/api/report/${r.scan_id}.json"> ⇩ ${t("jsonReport")}</a>
        <a href="/api/report/${r.scan_id}.md"> ⇩ ${t("mdReport")}</a>
      </div>
    </div>
    <div style="min-width:210px;color:var(--mut);font-size:12.5px" dir="ltr">
      <div><bdi><b>${t("target")}</b></bdi>: ${esc(r.target)}</div>
      <div><bdi><b>${t("profileLbl")}</b></bdi>: ${r.profile} · <bdi><b>${t("duration")}</b></bdi>: ${r.duration_seconds}s</div>
    </div>
  </div>
  <div id="findingsArea2">${findings}</div>`;
  bindFindingToggles();
  renderTech(r);
}

function renderFinding(f) {
  const refs = (f.references || []).map((x) => `<b>${esc(x)}</b>`).join(" · ") || "—";
  return `<article class="finding-card" style="--sev:${SEV_COLORS[f.severity]}">
    <div class="fc-head">
      <span class="sev">${f.severity}</span><h3>${esc(f.title)}</h3>
      <span class="fid">${f.id}</span><span style="color:var(--mut)">▾</span>
    </div>
    <div class="fc-meta">${esc(f.category)} · ${esc(f.confidence)} · <span class="refs">${refs}</span></div>
    <div class="fc-body">
      <div class="block attack"><h4>⚔ ${t("attack")}</h4><p>${esc(f.attack_scenario)}</p></div>
      <div class="block evidence"><h4>🔭 ${t("evidence")}</h4><pre>${esc(f.evidence)}</pre></div>
      <div class="block fix"><h4>✓ ${t("fix")}</h4><p>${esc(f.recommendation)}</p></div>
    </div></article>`;
}

function bindFindingToggles() {
  document.querySelectorAll(".fc-head").forEach((h) =>
    h.addEventListener("click", () => h.parentElement.classList.toggle("open")));
}

function renderTech(r) {
  const m = r.metadata || {};
  const rows = [];
  if (m.technologies && m.technologies.length)
    rows.push([t("technologies"),
      `<div class="tag-list">${m.technologies.slice(0, 20).map((x) => `<i>${esc(x)}</i>`).join("")}</div>`]);
  if (m.tls) rows.push([t("tls"), esc(`${m.tls.version || "—"} · ${m.tls.cipher || "—"} · expires ${m.tls.expires || "—"}`)]);
  if (m.dns) {
    const d = m.dns;
    rows.push([t("dns"), esc(`SPF: ${d.spf || "none"} | DMARC: ${d.dmarc || "none"} | CAA: ${(d.caa || []).join(", ") || "none"} | MX: ${(d.mx || []).join(", ") || "—"}`)]);
  }
  if (m.crawl) rows.push([t("crawl"), esc(`${t("pages")}: ${m.crawl.pages_fetched} · ${m.crawl.requests} requests`)]);
  if (m.forms) rows.push([t("forms"), String(m.forms.length)]);
  if (m.links) rows.push([t("links"), String(m.links.length)]);
  $("#techArea").innerHTML = rows.length
    ? `<div class="panel">${rows.map(([k, v]) => `<div class="meta-item"><span>${k}</span><span>${v}</span></div>`).join("")}</div>`
    : `<div class="empty">${t("noData")}</div>`;
}

function gaugeSvg(score, color) {
  const R = 52, C = 2 * Math.PI * R, dash = Math.round((C * score) / 100);
  return `<svg viewBox="0 0 120 120" class="gauge">
    <circle cx="60" cy="60" r="${R}" fill="none" stroke="#24262b" stroke-width="10"/>
    <circle cx="60" cy="60" r="${R}" fill="none" stroke="${color}" stroke-width="10"
      stroke-linecap="round" stroke-dasharray="${dash} ${C}" transform="rotate(-90 60 60)"/>
    <text x="60" y="58" text-anchor="middle" class="gauge-num">${score}</text>
    <text x="60" y="78" text-anchor="middle" class="gauge-sub">/ 100</text></svg>`;
}

function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------------- history ---------------- */
async function loadHistory() {
  const res = await fetch("/api/history");
  const rows = await res.json();
  const tbody = document.querySelector("#historyTable tbody");
  tbody.innerHTML = rows.length ? rows.map((r) => {
    const c = r.counts || {};
    const counts = ["Critical", "High", "Medium", "Low"].filter((k) => c[k]).map((k) => `${k}:${c[k]}`).join(" ") || "0";
    const color = RISK_COLORS[r.overall_risk] || "#8d99ae";
    return `<tr>
      <td>${esc(r.created_at.replace("T", " ").slice(0, 19))}</td>
      <td>${esc(r.target)}</td><td>${esc(r.profile)}</td>
      <td class="r" style="color:${color}">${esc(r.overall_risk)}</td>
      <td>${counts}</td>
      <td class="actions-col"><a href="/api/report/${r.scan_id}.html" target="_blank">HTML</a>
        <a href="/api/report/${r.scan_id}.json">JSON</a>
        <a href="#" class="del" data-id="${r.scan_id}">✕</a></td></tr>`;
  }).join("") : `<tr><td colspan="6" class="empty">${t("noData")}</td></tr>`;
  tbody.querySelectorAll("a.del").forEach((a) =>
    a.addEventListener("click", async (e) => {
      e.preventDefault();
      if (!confirm(t("confirmDelete"))) return;
      await fetch("/api/report/" + a.dataset.id, {method: "DELETE"});
      loadHistory();
    }));
}

/* ---------------- boot ---------------- */
lang = localStorage.getItem("nighthawk-lang") || "en";
$("#language").value = lang;
applyLang();
loadHistory();

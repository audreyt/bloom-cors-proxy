const POLIS_ORIGIN = "https://polis.comhairle.scot";
const POLIS_PROXY_PREFIX = "/__polis";
const REPORT_ID = "r2jstrdchy3udbrf8arjx";
const REPORT_PREFIX = "/report";
const REPORT_ASSET_PREFIX = "/__report_asset";
const DEMO_CANONICAL_PATH = "/demo/oxford";
const DEMO_UPSTREAM_PATH = "/demo/contribute";
const SENSEMAKING_REPORT_URL = "https://civic.ai/sensemaker.html";
const BLOOM_REPORT_URL = "https://civic.ai/bloom-report.html";
const CLOSED_DEMO_PATHS = new Set([
  "/demo/about-you",
  "/demo/contribute",
  "/demo/deliberation",
  "/demo/learn",
  "/demo/pop-quiz",
  "/demo/profile"
]);

const BRAND_STYLE = `
<style id="civic-bloom-brand">
  :root {
    --background: #faf8f5 !important;
    --foreground: #2c3e50 !important;
    --card: #ffffff !important;
    --card-foreground: #2c3e50 !important;
    --popover: #ffffff !important;
    --popover-foreground: #2c3e50 !important;
    --primary: #002147 !important;
    --primary-foreground: #ffffff !important;
    --secondary: #6a7a82 !important;
    --secondary-foreground: #ffffff !important;
    --muted: #f4f1ec !important;
    --muted-foreground: #5f6a7d !important;
    --accent: #efe7db !important;
    --accent-foreground: #002147 !important;
    --destructive: #b14a3a !important;
    --destructive-foreground: #fffaf5 !important;
    --border: #e0ddd7 !important;
    --input: #d8d2c8 !important;
    --ring: #c9a961 !important;
    --chart-1: #002147 !important;
    --chart-2: #2a7f8a !important;
    --chart-3: #8da567 !important;
    --chart-4: #5f6a7d !important;
    --chart-5: #b14a3a !important;
    --font-sans: "Outfit", system-ui, sans-serif !important;
    --font-serif: "Lora", Georgia, serif !important;
    --font-mono: "DM Mono", ui-monospace, monospace !important;
    --shadow-2xl: 0 24px 60px rgba(15, 25, 35, 0.12) !important;
  }

  html, body {
    background:
      radial-gradient(circle at top, rgba(255, 255, 255, 0.98), rgba(250, 248, 245, 0.96) 42%, rgba(244, 241, 236, 1) 100%) !important;
    color: var(--foreground) !important;
  }

  .app-shell {
    background: transparent !important;
    box-shadow: 0 24px 60px rgba(0, 33, 71, 0.14) !important;
  }

  .app-shell > div {
    background: rgba(250, 248, 245, 0.97) !important;
    backdrop-filter: blur(8px);
    border: 1px solid rgba(224, 221, 215, 0.92);
  }

  .app-shell > div > header {
    background: linear-gradient(135deg, #002147 0%, #16385d 100%) !important;
    border-bottom-color: rgba(201, 169, 97, 0.35) !important;
    color: #ffffff !important;
    position: relative;
    box-shadow: inset 0 -1px 0 rgba(201, 169, 97, 0.18);
  }

  .app-shell > div > header::after {
    content: "";
    position: absolute;
    left: 24px;
    right: 24px;
    bottom: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201, 169, 97, 0.88), transparent);
  }

  .app-shell > div > header p,
  .app-shell > div > header span,
  .app-shell > div > header button {
    font-family: var(--font-sans) !important;
  }

  .app-shell > div > header p[class*="uppercase"] {
    color: rgba(255, 255, 255, 0.84) !important;
    letter-spacing: 0.08em !important;
    line-height: 1.55 !important;
  }

  .app-shell > div > header button {
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: linear-gradient(135deg, #002147 0%, #16385d 100%) !important;
    color: #ffffff !important;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12) !important;
    border-radius: 999px !important;
    padding: 0.125rem 0.65rem !important;
    line-height: 1 !important;
    letter-spacing: 0.05em !important;
  }

  .app-shell > div > header button[class*="text-secondary"] {
    color: #ffffff !important;
  }

  .app-shell > div > header button:hover {
    background: linear-gradient(135deg, #16385d 0%, #27527f 100%) !important;
    border-color: rgba(201, 169, 97, 0.56) !important;
    color: #ffffff !important;
  }

  .app-shell .civic-demo-report-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    background: rgba(255, 255, 255, 0.08) !important;
    color: rgba(255, 255, 255, 0.92) !important;
    border-radius: 999px !important;
    padding: 0.125rem 0.65rem !important;
    font-family: var(--font-sans) !important;
    font-size: 0.875rem !important;
    font-weight: 500 !important;
    line-height: 1 !important;
    letter-spacing: 0.05em !important;
    text-decoration: none !important;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;
  }

  .app-shell .civic-demo-report-link:hover {
    background: rgba(255, 255, 255, 0.14) !important;
    border-color: rgba(201, 169, 97, 0.72) !important;
    color: #ffffff !important;
  }

  .app-shell .civic-demo-link-cluster {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .app-shell .civic-demo-report-panel {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    padding: 1rem 1.1rem;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12) !important;
  }

  .app-shell .civic-demo-closed-copy {
    color: rgba(255, 255, 255, 0.92) !important;
    font-family: var(--font-sans) !important;
    font-size: 0.96rem !important;
    font-weight: 500 !important;
    line-height: 1.45 !important;
    letter-spacing: 0.02em !important;
  }

  .app-shell > div > header [class*="bg-foreground"] {
    background: rgba(255, 255, 255, 0.96) !important;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08) !important;
  }

  .app-shell > div > header [class*="bg-foreground"] span {
    color: #002147 !important;
    font-family: var(--font-sans) !important;
    font-weight: 600 !important;
  }

  .app-shell [class*="text-3xl"],
  .app-shell [class*="text-4xl"] {
    font-family: var(--font-serif) !important;
    font-weight: 700 !important;
    letter-spacing: -0.02em !important;
    line-height: 1.2 !important;
    color: #002147 !important;
  }

  .app-shell [class*="text-lg"][class*="leading-9"],
  .app-shell [class*="text-lg"][class*="leading-7"] {
    color: #2c3e50 !important;
    font-family: var(--font-serif) !important;
  }

  .app-shell [class*="font-mono"][class*="text-muted-foreground"],
  .app-shell [class*="font-mono"][class*="text-card-foreground"],
  .app-shell [class*="font-mono"][class*="text-foreground/80"] {
    font-family: var(--font-sans) !important;
    letter-spacing: 0.12em !important;
    font-weight: 600 !important;
  }

  .app-shell [class*="bg-secondary"],
  .app-shell [class*="bg-secondary/20"],
  .app-shell [class*="bg-secondary/30"] {
    background-color: #f1f3f4 !important;
  }

  .app-shell [class*="border-background"] {
    border-color: rgba(224, 221, 215, 0.9) !important;
  }

  .app-shell [class*="bg-primary"] {
    background: linear-gradient(135deg, #002147 0%, #16385d 100%) !important;
    color: #ffffff !important;
  }

  .app-shell [class*="bg-primary"]:hover {
    background: linear-gradient(135deg, #16385d 0%, #27527f 100%) !important;
  }

  .app-shell [class*="bg-gradient-primary"] {
    background: linear-gradient(135deg, #ffffff 0%, #f6f8f9 58%, #eef4e5 100%) !important;
  }

  .app-shell [class*="fixed"][class*="inset-0"][class*="z-50"][class*="bg-gradient-primary"] {
    background:
      radial-gradient(circle at 20% 20%, rgba(201, 237, 138, 0.18), rgba(201, 237, 138, 0) 34%),
      radial-gradient(circle at 80% 18%, rgba(141, 165, 103, 0.16), rgba(141, 165, 103, 0) 32%),
      linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(246, 248, 249, 0.92) 56%, rgba(238, 244, 229, 0.88) 100%) !important;
  }

  .app-shell [class*="bg-destructive"] {
    background: linear-gradient(135deg, #b14a3a 0%, #cb5d4d 100%) !important;
    color: #fffaf5 !important;
  }

  .app-shell [class*="border-secondary"] {
    border-color: #6a7a82 !important;
  }

  .app-shell [class*="bg-accent"] {
    background-color: rgba(141, 165, 103, 0.12) !important;
  }

  .app-shell [class*="bg-[#FFEDD3]"] {
    background-color: #f3f4f2 !important;
  }

  .app-shell [class*="border-t"][class*="border-background"] {
    border-top-color: rgba(106, 122, 130, 0.14) !important;
  }

  .app-shell [data-slot="carousel"] button[aria-label^="Slide"] {
    background-color: rgba(95, 106, 125, 0.55) !important;
    border: 1px solid rgba(44, 62, 80, 0.22) !important;
    box-shadow: 0 1px 2px rgba(15, 25, 35, 0.08) !important;
  }

  .app-shell [data-slot="carousel"] button[aria-label^="Slide"][class*="bg-muted-foreground"] {
    background-color: rgba(42, 127, 138, 0.72) !important;
    border-color: rgba(42, 127, 138, 0.38) !important;
  }

  .app-shell [data-slot="carousel"] button[aria-label^="Slide"]:hover {
    background-color: rgba(42, 127, 138, 0.72) !important;
    border-color: rgba(42, 127, 138, 0.38) !important;
  }

  .app-shell .civic-hosted-by-mark {
    width: 1.6rem;
    height: 1.6rem;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.16));
  }

  .app-shell [class*="rounded-[30px]"] {
    border-radius: 18px !important;
  }

  .app-shell [class*="rounded-[20px]"] {
    border-radius: 14px !important;
  }

  .app-shell [class*="shadow-"] {
    box-shadow: 0 12px 28px rgba(15, 25, 35, 0.12) !important;
  }

  .app-shell a[href^="/demo/"],
  .app-shell a[href^="/es/demo/"] {
    color: #2a7f8a !important;
  }

</style>
`;

const BRAND_FONT_LINKS = `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<meta name="theme-color" content="#002147">
<link rel="icon" href="https://civic.ai/favicon.ico">
`;

const HOST_ICON_URL = "https://afp.oxford-aiethics.ox.ac.uk/sites/default/files/styles/apple-touch-icon-180x180/public/aiethicsafp/site-favicon/logo_mark_oxford_blue_-_cropped.png?itok=MNitRdk9";

const LANDING_HOST_ICON_SCRIPT = `
<script id="civic-landing-host-icon">
(() => {
  const ICON = ${JSON.stringify(HOST_ICON_URL)};
  function enhance(root = document) {
    const spans = root.querySelectorAll ? root.querySelectorAll('span') : [];
    for (const span of spans) {
      if ((span.textContent || '').trim() !== '📣') continue;
      const wrap = span.parentElement;
      if (!wrap || wrap.dataset.civicHostIconDone === '1') continue;
      const img = document.createElement('img');
      img.src = ICON;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.className = 'civic-hosted-by-mark';
      wrap.dataset.civicHostIconDone = '1';
      span.replaceWith(img);
      return;
    }
  }
  const run = () => {
    enhance(document);
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === 1) enhance(node);
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
})();
</script>
`;

const LANDING_DOT_SCRIPT = `
<script id="civic-landing-dots">
(() => {
  const ACTIVE_BG = 'rgba(42, 127, 138, 0.72)';
  const ACTIVE_BORDER = 'rgba(42, 127, 138, 0.38)';
  const INACTIVE_BG = 'rgba(95, 106, 125, 0.55)';
  const INACTIVE_BORDER = 'rgba(44, 62, 80, 0.22)';

  function paint(buttons, activeIndex) {
    buttons.forEach((button, index) => {
      if (index === activeIndex) {
        button.style.backgroundColor = ACTIVE_BG;
        button.style.borderColor = ACTIVE_BORDER;
        button.style.transform = 'scale(1.18)';
      } else {
        button.style.backgroundColor = INACTIVE_BG;
        button.style.borderColor = INACTIVE_BORDER;
        button.style.transform = 'scale(1)';
      }
    });
  }

  function resolveActiveIndex(buttons, container, slides) {
    for (let i = 0; i < buttons.length; i += 1) {
      const button = buttons[i];
      if (
        button.getAttribute('aria-current') === 'true' ||
        button.getAttribute('aria-selected') === 'true' ||
        button.dataset.state === 'active' ||
        (button.className.includes('bg-muted-foreground') && !button.className.includes('/50'))
      ) {
        return i;
      }
    }

    if (container) {
      const inline = container.getAttribute('style') || '';
      const match = inline.match(/translate(?:3d|X)\\(([-0-9.]+)(px|%)/);
      if (match) {
        const value = Math.abs(parseFloat(match[1]));
        const unit = match[2];
        if (unit === '%' && slides.length) {
          return Math.max(0, Math.min(buttons.length - 1, Math.round(value / 100)));
        }
        if (unit === 'px' && slides[0]) {
          const slideWidth = slides[0].getBoundingClientRect().width || 1;
          return Math.max(0, Math.min(buttons.length - 1, Math.round(value / slideWidth)));
        }
      }
    }

    return 0;
  }

  function enhance(root = document) {
    const buttons = Array.from(root.querySelectorAll('[data-slot="carousel"] button[aria-label^="Slide"]'));
    if (!buttons.length) return;
    const container = root.querySelector('[data-embla-container]');
    const slides = Array.from(root.querySelectorAll('[data-embla-slide]'));

    const update = () => paint(buttons, resolveActiveIndex(buttons, container, slides));
    update();

    buttons.forEach((button, index) => {
      button.style.transition = 'background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease';
      button.addEventListener('click', () => {
        paint(buttons, index);
        setTimeout(update, 60);
      });
    });

    if (container) {
      const observer = new MutationObserver(() => update());
      observer.observe(container, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    setInterval(update, 500);
  }

  const run = () => enhance(document);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
})();
</script>
`;

const DEMO_REPORT_BUTTON_SCRIPT = `
<script id="civic-demo-report-button">
(() => {
  const BUTTONS = [
    { href: "${SENSEMAKING_REPORT_URL}", label: "SENSEMAKING ↗" },
    { href: "${BLOOM_REPORT_URL}", label: "REPORT ↗" }
  ];

  function buildLinkCluster(documentRef) {
    const cluster = documentRef.createElement('div');
    cluster.className = 'civic-demo-link-cluster';
    cluster.dataset.civicDemoLinks = '1';
    for (const button of BUTTONS) {
      const link = documentRef.createElement('a');
      link.href = button.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'civic-demo-report-link';
      link.textContent = button.label;
      cluster.appendChild(link);
    }
    return cluster;
  }

  function disableLiveInput(root = document) {
    const buttons = Array.from(root.querySelectorAll('button'));
    const shareButton = buttons.find((button) =>
      /share your own response/i.test((button.textContent || '').trim())
    );

    if (shareButton) {
      const wrapper = shareButton.closest('button');
      if (wrapper && wrapper.dataset.civicClosed !== '1') {
        const panel = document.createElement('div');
        panel.className = 'civic-demo-report-panel';
        panel.dataset.civicClosed = '1';

        const copy = document.createElement('div');
        copy.className = 'civic-demo-closed-copy';
        copy.textContent = 'Bloom input is now closed. Explore the reports instead.';

        panel.appendChild(copy);
        panel.appendChild(buildLinkCluster(document));
        wrapper.replaceWith(panel);
      }
    }

    const actionButton = buttons.find((button) =>
      /^(agree|disagree|skip|end)$/i.test((button.textContent || '').trim())
    );
    const actionSection = actionButton?.closest('div.border-t') || actionButton?.closest('div[class*="border-t"]');
    if (actionSection) {
      actionSection.style.display = 'none';
    }
  }

  function enhance(root = document) {
    const spans = root.querySelectorAll ? root.querySelectorAll('span') : [];
    for (const span of spans) {
      if ((span.textContent || '').trim() !== 'BETA') continue;
      const badge = span.parentElement;
      if (
        !badge ||
        badge.dataset.civicDemoReportDone === '1' ||
        !String(badge.className || '').includes('bg-destructive') ||
        !badge.closest('header')
      ) {
        continue;
      }
      badge.dataset.civicDemoReportDone = '1';
      badge.replaceWith(buildLinkCluster(document));
      break;
    }

    disableLiveInput(root);
  }
  const run = () => {
    enhance(document);
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === 1) enhance(node);
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
})();
</script>
`;

const REPORT_LINK_REWRITE_SCRIPT = `
<script id="civic-report-link-rewrite">
(() => {
  const CONVO = "5ccwfj3hbe";
  const TARGETS = new Set([
    "/" + CONVO,
    "/" + CONVO + "/",
    "https://bloom.civic.ai/" + CONVO,
    "https://bloom.civic.ai/" + CONVO + "/",
    "http://bloom.civic.ai/" + CONVO,
    "http://bloom.civic.ai/" + CONVO + "/",
    "https://polis.comhairle.scot/5ccwfj3hbe",
    "https://polis.comhairle.scot/5ccwfj3hbe/",
    "http://polis.comhairle.scot/5ccwfj3hbe",
    "http://polis.comhairle.scot/5ccwfj3hbe/"
  ]);
  const DEST = "https://bloom.civic.ai/demo";
  const maybeRewrite = (root = document) => {
    const anchors = root.querySelectorAll ? root.querySelectorAll("a[href]") : [];
    for (const a of anchors) {
      const href = a.getAttribute("href");
      if (!href) continue;
      if (TARGETS.has(href) || href.endsWith("/" + CONVO) || href.endsWith("/" + CONVO + "/")) {
        a.setAttribute("href", DEST);
        const text = (a.textContent || "").trim();
        if (
          text === "https://bloom.civic.ai/" + CONVO ||
          text === "http://bloom.civic.ai/" + CONVO ||
          text === "https://polis.comhairle.scot/" + CONVO ||
          text === "http://polis.comhairle.scot/" + CONVO ||
          text === "bloom.civic.ai/" + CONVO ||
          text === "polis.comhairle.scot/" + CONVO
        ) {
          a.textContent = "bloom.civic.ai/demo";
        }
      }
    }
  };
  const run = () => {
    maybeRewrite(document);
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === 1) {
            maybeRewrite(node);
          }
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
</script>
`;

function corsHeaders(origin = "*") {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET,HEAD,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
    "Access-Control-Expose-Headers": "Content-Type, Content-Length",
    "Access-Control-Max-Age": "86400"
  };
}

function shouldRewrite(contentType = "") {
  return /text\/html|application\/javascript|text\/javascript/.test(contentType);
}

function isReportAssetPath(pathname) {
  return (
    pathname === "/report_bundle.js" ||
    pathname === "/report_style.css" ||
    pathname === "/report_bundle.4f2a8eeda71a15994816.js" ||
    pathname === "/report_style.3fb3501200ba2826535f.css" ||
    pathname === "/favicon.ico"
  );
}

function rewriteReportHtml(text) {
  return text
    .replace(/<script defer="defer" src="\/report_bundle\.js"><\/script>/g, "")
    .replace(/<link href="\/report_style\.css" rel="stylesheet">/g, "")
    .replace(/href="\/favicon\.ico"/g, 'href="https://civic.ai/favicon.ico"')
    .replace(/src="\/report_bundle([^"]*)"/g, `src="${REPORT_ASSET_PREFIX}/report_bundle$1"`)
    .replace(/href="\/report_style([^"]*)"/g, `href="${REPORT_ASSET_PREFIX}/report_style$1"`)
    .replace("</head>", `${REPORT_LINK_REWRITE_SCRIPT}</head>`);
}

function rewriteReportJs(text) {
  return text.replace(
    'var Wn=window.location.pathname.split("/")[2];',
    `var Wn="${REPORT_ID}";`
  );
}

function rewriteBody(text, contentType = "", url, aliasSource = null) {
  let rewritten = text.replaceAll(POLIS_ORIGIN, POLIS_PROXY_PREFIX);
  rewritten = rewritten.replaceAll("small-group dialogues at ", "");
  if (aliasSource === DEMO_CANONICAL_PATH) {
    rewritten = rewritten
      .replaceAll("/demo/contribute", DEMO_CANONICAL_PATH)
      .replaceAll("/es/demo/contribute", "/es/demo/oxford");
  }
  if (url.pathname === REPORT_PREFIX || url.pathname === `${REPORT_PREFIX}/`) {
    rewritten = rewriteReportHtml(rewritten);
  }
  if (
    url.pathname === `${REPORT_ASSET_PREFIX}/report_bundle.js` ||
    url.pathname === `${REPORT_ASSET_PREFIX}/report_bundle.4f2a8eeda71a15994816.js`
  ) {
    rewritten = rewriteReportJs(rewritten);
  }
  if (/text\/html/.test(contentType)) {
    if (
      (url.pathname === "/demo/landing" || url.pathname === "/demo/landing/") &&
      !rewritten.includes('id="civic-landing-host-icon"')
    ) {
      rewritten = rewritten.replace("</head>", `${LANDING_HOST_ICON_SCRIPT}</head>`);
    }
    if (
      (url.pathname === "/demo/landing" || url.pathname === "/demo/landing/") &&
      !rewritten.includes('id="civic-landing-dots"')
    ) {
      rewritten = rewritten.replace("</head>", `${LANDING_DOT_SCRIPT}</head>`);
    }
    if (
      (
        url.pathname === DEMO_CANONICAL_PATH ||
        url.pathname === DEMO_UPSTREAM_PATH ||
        url.pathname === "/demo/landing" ||
        url.pathname === "/demo/landing/"
      ) &&
      !rewritten.includes('id="civic-demo-report-button"')
    ) {
      rewritten = rewritten.replace("</head>", `${DEMO_REPORT_BUTTON_SCRIPT}</head>`);
    }
    if (!rewritten.includes('id="civic-bloom-brand"')) {
      rewritten = rewritten.replace("</head>", `${BRAND_FONT_LINKS}${BRAND_STYLE}</head>`);
    }
  }
  return rewritten;
}

function proxyRequestHeaders(request) {
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("origin");
  headers.delete("referer");
  headers.delete("cookie");
  return headers;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/demo" || url.pathname === "/demo/") {
      return Response.redirect(`${url.origin}${DEMO_CANONICAL_PATH}`, 302);
    }

    if (CLOSED_DEMO_PATHS.has(url.pathname)) {
      return Response.redirect(`${url.origin}${DEMO_CANONICAL_PATH}`, 302);
    }

    if (url.pathname === DEMO_CANONICAL_PATH) {
      const upstreamResponse = await fetch(
        new Request(new URL(DEMO_UPSTREAM_PATH + url.search, url.origin), request)
      );
      const contentType = upstreamResponse.headers.get("content-type") || "";
      if (!shouldRewrite(contentType)) {
        return upstreamResponse;
      }
      const rewritten = rewriteBody(await upstreamResponse.text(), contentType, url, DEMO_CANONICAL_PATH);
      const headers = new Headers(upstreamResponse.headers);
      headers.delete("content-length");
      headers.delete("content-encoding");
      return new Response(rewritten, {
        status: upstreamResponse.status,
        statusText: upstreamResponse.statusText,
        headers
      });
    }

    if (url.pathname === REPORT_PREFIX) {
      return Response.redirect(`${url.origin}${REPORT_PREFIX}/`, 302);
    }

    if (url.pathname === `${REPORT_PREFIX}/`) {
      const upstreamUrl = new URL(`${REPORT_PREFIX}/${REPORT_ID}${url.search}`, POLIS_ORIGIN);
      const upstreamResponse = await fetch(
        new Request(upstreamUrl.toString(), {
          method: request.method,
          headers: proxyRequestHeaders(request),
          redirect: "manual"
        })
      );
      const contentType = upstreamResponse.headers.get("content-type") || "";
      if (!shouldRewrite(contentType)) {
        return upstreamResponse;
      }
      const rewritten = rewriteBody(await upstreamResponse.text(), contentType, url);
      const headers = new Headers(upstreamResponse.headers);
      headers.delete("content-length");
      headers.delete("content-encoding");
      return new Response(rewritten, {
        status: upstreamResponse.status,
        statusText: upstreamResponse.statusText,
        headers
      });
    }

    if (url.pathname.startsWith(REPORT_ASSET_PREFIX + "/")) {
      const upstreamPath = url.pathname.slice(REPORT_ASSET_PREFIX.length);
      const upstreamUrl = new URL(upstreamPath + url.search, POLIS_ORIGIN);
      const upstreamResponse = await fetch(
        new Request(upstreamUrl.toString(), {
          method: request.method,
          headers: proxyRequestHeaders(request),
          redirect: "manual"
        })
      );
      const contentType = upstreamResponse.headers.get("content-type") || "";
      if (!shouldRewrite(contentType)) {
        return upstreamResponse;
      }
      const rewritten = rewriteBody(await upstreamResponse.text(), contentType, url);
      const headers = new Headers(upstreamResponse.headers);
      headers.delete("content-length");
      headers.delete("content-encoding");
      return new Response(rewritten, {
        status: upstreamResponse.status,
        statusText: upstreamResponse.statusText,
        headers
      });
    }

    if (url.pathname.startsWith("/api/v3/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: corsHeaders(request.headers.get("Origin") || "*")
        });
      }
      const upstreamUrl = new URL(url.pathname + url.search, POLIS_ORIGIN);
      const upstreamRequest = new Request(upstreamUrl.toString(), {
        method: request.method,
        headers: proxyRequestHeaders(request),
        body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
        redirect: "manual"
      });
      const upstreamResponse = await fetch(upstreamRequest);
      const headers = new Headers(upstreamResponse.headers);
      for (const [k, v] of Object.entries(corsHeaders(request.headers.get("Origin") || "*"))) {
        headers.set(k, v);
      }
      headers.delete("content-security-policy");
      headers.delete("content-encoding");
      return new Response(upstreamResponse.body, { status: upstreamResponse.status, headers });
    }

    if (url.pathname === POLIS_PROXY_PREFIX || url.pathname.startsWith(POLIS_PROXY_PREFIX + "/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: corsHeaders(request.headers.get("Origin") || "*")
        });
      }

      const upstreamPath = url.pathname.slice(POLIS_PROXY_PREFIX.length) || "/";
      const upstreamUrl = new URL(upstreamPath + url.search, POLIS_ORIGIN);
      const upstreamRequest = new Request(upstreamUrl.toString(), {
        method: request.method,
        headers: proxyRequestHeaders(request),
        body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
        redirect: "manual"
      });
      const upstreamResponse = await fetch(upstreamRequest);
      const headers = new Headers(upstreamResponse.headers);
      for (const [k, v] of Object.entries(corsHeaders(request.headers.get("Origin") || "*"))) {
        headers.set(k, v);
      }
      headers.delete("content-security-policy");
      headers.delete("content-encoding");
      return new Response(upstreamResponse.body, { status: upstreamResponse.status, headers });
    }

    const originResponse = await fetch(request);
    const contentType = originResponse.headers.get("content-type") || "";
    if (!shouldRewrite(contentType)) {
      return originResponse;
    }

    const rewritten = rewriteBody(await originResponse.text(), contentType, url);
    const headers = new Headers(originResponse.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");
    return new Response(rewritten, {
      status: originResponse.status,
      statusText: originResponse.statusText,
      headers
    });
  }
};

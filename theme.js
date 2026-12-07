(() => {
    "use strict";

    const GA_MEASUREMENT_ID = "G-83DXM629Y0";
    const STORAGE_KEY = "pikatools-theme";
    const DARK_THEME = "dark";
    const LIGHT_THEME = "light";

    function initGoogleAnalytics() {
        if (!GA_MEASUREMENT_ID || document.getElementById("pika-ga-script")) return;

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() {
            window.dataLayer.push(arguments);
        };
        window.gtag("js", new Date());
        window.gtag("config", GA_MEASUREMENT_ID);

        const script = document.createElement("script");
        script.id = "pika-ga-script";
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
        (document.head || document.documentElement).appendChild(script);
    }

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === DARK_THEME || saved === LIGHT_THEME) return saved;
        } catch (_) {}
        return window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
            ? DARK_THEME
            : LIGHT_THEME;
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (_) {}
    }

    function updateMetaThemeColor(isDark) {
        let meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }
        meta.setAttribute("content", isDark ? "#161210" : "#fffaf5");
    }

    function applyTheme(theme) {
        const isDark = theme === DARK_THEME;
        if (isDark) {
            document.documentElement.setAttribute("data-theme", DARK_THEME);
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        updateMetaThemeColor(isDark);
        syncToggleButtons(isDark);
    }

    function syncToggleButtons(isDark) {
        document.querySelectorAll(".pika-theme-btn").forEach((btn) => {
            btn.setAttribute("aria-pressed", String(isDark));
            btn.setAttribute(
                "aria-label",
                isDark ? "Switch to Day Mode" : "Switch to Night Mode"
            );
            btn.setAttribute(
                "title",
                isDark ? "Switch to Day Mode" : "Switch to Night Mode"
            );
            const icon = btn.querySelector(".pika-theme-icon");
            const text = btn.querySelector(".pika-theme-text");
            if (icon) icon.textContent = isDark ? "☀️" : "🌙";
            if (text) text.textContent = isDark ? "Day" : "Night";
        });
    }

    function toggleTheme() {
        const currentIsDark =
            document.documentElement.getAttribute("data-theme") === DARK_THEME;
        const next = currentIsDark ? LIGHT_THEME : DARK_THEME;
        saveTheme(next);
        applyTheme(next);
    }

    function injectThemeStyles() {
        if (document.getElementById("pika-theme-styles")) return;

        const style = document.createElement("style");
        style.id = "pika-theme-styles";
        style.textContent = `
/* Day/Night Toggle Button */
.pika-theme-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 38px;
    padding: 0 13px;
    border: 1px solid rgba(111, 77, 62, 0.18);
    border-radius: 999px;
    background: #fffaf4;
    color: #543b30;
    font-family: "Nunito", sans-serif;
    font-size: 12.5px;
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(74, 50, 35, 0.06);
    transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    flex-shrink: 0;
}

.pika-theme-btn:hover {
    background: #f5e6da;
    transform: translateY(-1px);
}

.pika-theme-btn:active {
    transform: scale(0.96);
}

.pika-theme-icon {
    font-size: 14px;
    line-height: 1;
}

.pika-header-controls {
    display: flex;
    align-items: center;
    gap: 12px;
}

.pika-topbar-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.pika-theme-floating {
    position: fixed;
    top: 14px;
    right: 14px;
    z-index: 9999;
}

@media (max-width: 600px) {
    .pika-theme-btn {
        height: 36px;
        padding: 0 11px;
        font-size: 12px;
    }
    .pika-header-controls {
        gap: 8px;
    }
}

/* =========================================================
   COZY NIGHT MODE PALETTE (APPLIES ACROSS ALL PAGES & TOOLS)
   ========================================================= */
html[data-theme="dark"] {
    color-scheme: dark;
    --bg: #161210;
    --card: #211b18;
    --soft: #2a221e;
    --surface: #211b18;
    --surface-soft: #2a221e;
    --text: #f5ebe4;
    --brown: #f5ebe4;
    --brown2: #d8c7bc;
    --muted: #b4a297;
    --accent: #c5825e;
    --accent-dark: #e29e79;
    --accent-soft: #332721;
    --border: #382d27;
    --line: #382d27;
    --dash: #52423a;
    --success: #639470;
    --danger: #d46a5d;
}

html[data-theme="dark"],
html[data-theme="dark"] body {
    background-color: #161210 !important;
    color: #f5ebe4 !important;
}

/* Toggle button in dark mode */
html[data-theme="dark"] .pika-theme-btn {
    background: #2a221e !important;
    border-color: #463831 !important;
    color: #f5ebe4 !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28) !important;
}

html[data-theme="dark"] .pika-theme-btn:hover {
    background: #362b26 !important;
}

/* Homepage Header, Nav & Mobile Menu */
html[data-theme="dark"] .site-header {
    background: rgba(22, 18, 16, 0.92) !important;
    border-bottom-color: #322823 !important;
}

html[data-theme="dark"] .brand,
html[data-theme="dark"] .brand-name,
html[data-theme="dark"] .footer-logo span:last-child {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .desktop-nav a {
    color: #cbbab0 !important;
}

html[data-theme="dark"] .desktop-nav a:hover {
    color: #f5ebe4 !important;
    background: #2a221e !important;
}

html[data-theme="dark"] .menu-btn {
    background: #2a221e !important;
    border-color: #42352e !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .mobile-menu {
    background: #211b18 !important;
    border-color: #382d27 !important;
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45) !important;
}

html[data-theme="dark"] .mobile-menu a {
    color: #e6d8cf !important;
    border-bottom-color: #312722 !important;
}

/* Homepage Hero, Search & Hints */
html[data-theme="dark"] .hero,
html[data-theme="dark"] .tools-section,
html[data-theme="dark"] .guide-section,
html[data-theme="dark"] .faq-section {
    background: transparent !important;
}

html[data-theme="dark"] .eyebrow,
html[data-theme="dark"] .section-kicker,
html[data-theme="dark"] .back-btn {
    color: #e29e79 !important;
}

html[data-theme="dark"] h1,
html[data-theme="dark"] h2,
html[data-theme="dark"] h3,
html[data-theme="dark"] .tool-title,
html[data-theme="dark"] .tool-name {
    color: #f6ece5 !important;
}

html[data-theme="dark"] .hero p,
html[data-theme="dark"] .intro p,
html[data-theme="dark"] .section-heading p,
html[data-theme="dark"] .section-note,
html[data-theme="dark"] .drop-zone p,
html[data-theme="dark"] .drop-zone small,
html[data-theme="dark"] .drop-hint,
html[data-theme="dark"] .status,
html[data-theme="dark"] .engine-status {
    color: #b4a297 !important;
}

html[data-theme="dark"] .search-box {
    background: #211b18 !important;
    border-color: #3d312b !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28) !important;
}

html[data-theme="dark"] .search-box input {
    background: transparent !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .search-box input::placeholder {
    color: #938278 !important;
}

html[data-theme="dark"] .clear-search {
    background: #332721 !important;
    color: #e6d8cf !important;
}

html[data-theme="dark"] .search-results {
    background: #211b18 !important;
    border-color: #3d312b !important;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45) !important;
}

html[data-theme="dark"] .search-result-item {
    border-bottom-color: #312722 !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .search-result-item:hover {
    background: #2c231f !important;
}

html[data-theme="dark"] .result-name {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .result-desc {
    color: #b4a297 !important;
}

html[data-theme="dark"] .search-hints button {
    background: #241d1a !important;
    border-color: #3c302a !important;
    color: #dccbc0 !important;
}

html[data-theme="dark"] .search-hints button:hover {
    background: #342923 !important;
    color: #fff !important;
}

html[data-theme="dark"] .ad-placeholder {
    background: #1d1815 !important;
    border-color: #342a24 !important;
    color: #8b7b72 !important;
}

/* Tool Cards, Guide Cards, FAQ & Footer */
html[data-theme="dark"] .tool-card,
html[data-theme="dark"] .guide-card,
html[data-theme="dark"] .faq-accordion,
html[data-theme="dark"] .card,
html[data-theme="dark"] .compressor-card,
html[data-theme="dark"] .resizer-card,
html[data-theme="dark"] .cropper-card,
html[data-theme="dark"] .converter-card,
html[data-theme="dark"] .legal-card {
    background: #211b18 !important;
    border-color: #382d27 !important;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.32) !important;
}

html[data-theme="dark"] .tool-card:hover {
    background: #28211d !important;
    border-color: #4f3f36 !important;
}

html[data-theme="dark"] .tool-icon,
html[data-theme="dark"] .group-icon,
html[data-theme="dark"] .file-icon,
html[data-theme="dark"] .file-thumb-fallback,
html[data-theme="dark"] .result-icon {
    background: #322620 !important;
    color: #e8b090 !important;
}

html[data-theme="dark"] .tool-content p,
html[data-theme="dark"] .guide-card p,
html[data-theme="dark"] .legal-card p,
html[data-theme="dark"] .legal-card li {
    color: #b4a297 !important;
}

html[data-theme="dark"] .tool-arrow {
    color: #9e8c82 !important;
}

html[data-theme="dark"] .section-toggle-btn {
    background: #2a221e !important;
    border-color: #463831 !important;
    color: #f0dfd5 !important;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28) !important;
}

html[data-theme="dark"] .section-toggle-btn:hover {
    background: #362b26 !important;
}

html[data-theme="dark"] .faq-item {
    border-bottom-color: #352b25 !important;
}

html[data-theme="dark"] .faq-question {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .faq-question:hover {
    background: #2b221e !important;
}

html[data-theme="dark"] .faq-icon {
    background: #362922 !important;
    color: #e29e79 !important;
}

html[data-theme="dark"] .faq-answer p {
    background: #2a221e !important;
    color: #cbbab0 !important;
}

html[data-theme="dark"] .why-section {
    background: #1b1613 !important;
    border-top: 1px solid #302621 !important;
    border-bottom: 1px solid #302621 !important;
}

html[data-theme="dark"] .feature {
    background: #241d1a !important;
    border-color: #382d27 !important;
}

html[data-theme="dark"] .feature strong {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .feature small {
    color: #b4a297 !important;
}

html[data-theme="dark"] .site-footer {
    background: #14100e !important;
    border-top-color: #2d241f !important;
}

html[data-theme="dark"] .footer-brand p,
html[data-theme="dark"] .footer-links a,
html[data-theme="dark"] .footer-bottom,
html[data-theme="dark"] footer a {
    color: #a9978c !important;
}

html[data-theme="dark"] .footer-links strong {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .footer-links a:hover {
    color: #f5ebe4 !important;
}

/* Tool Pages: Dropzones, Lists, Inputs, Buttons, Privacy Boxes */
html[data-theme="dark"] .back-btn[href="../index.html"] {
    background-color: #2a221e !important;
    border-color: #42352e !important;
}

html[data-theme="dark"] .drop-zone {
    background: #1c1714 !important;
    border-color: #4d3e36 !important;
}

html[data-theme="dark"] .drop-zone:hover,
html[data-theme="dark"] .drop-zone.dragging {
    background: #29211d !important;
    border-color: #c5825e !important;
}

html[data-theme="dark"] .upload-icon {
    background: #322620 !important;
    color: #e8b090 !important;
}

html[data-theme="dark"] .selection-topbar,
html[data-theme="dark"] .multi-list-box,
html[data-theme="dark"] .level-section,
html[data-theme="dark"] .progress-box,
html[data-theme="dark"] .setting-block,
html[data-theme="dark"] .pdf-note,
html[data-theme="dark"] .canvas-wrap,
html[data-theme="dark"] .preview-area,
html[data-theme="dark"] .toolbar {
    background: #28201c !important;
    border-color: #3b302a !important;
}

html[data-theme="dark"] .file-item,
html[data-theme="dark"] .result-item,
html[data-theme="dark"] .page-card,
html[data-theme="dark"] .pdf-item,
html[data-theme="dark"] .image-item {
    background: #2c231f !important;
    border-color: #41342e !important;
}

html[data-theme="dark"] .file-name,
html[data-theme="dark"] .file-meta strong,
html[data-theme="dark"] .result-item-info strong,
html[data-theme="dark"] .result-row strong,
html[data-theme="dark"] .selection-count,
html[data-theme="dark"] .settings label,
html[data-theme="dark"] .option-field label,
html[data-theme="dark"] .dimension-field label {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .file-meta,
html[data-theme="dark"] .file-meta span,
html[data-theme="dark"] .result-size,
html[data-theme="dark"] .result-item-info span,
html[data-theme="dark"] .result-row span,
html[data-theme="dark"] .image-info,
html[data-theme="dark"] .video-info {
    color: #b4a297 !important;
}

html[data-theme="dark"] .image-info,
html[data-theme="dark"] .video-info {
    background: #28201c !important;
}

html[data-theme="dark"] .result {
    background: #271f1b !important;
    border-color: #3d312b !important;
}

html[data-theme="dark"] .result-summary {
    border-bottom-color: #3d312b !important;
}

html[data-theme="dark"] .size-input,
html[data-theme="dark"] .input-wrap,
html[data-theme="dark"] input[type="text"],
html[data-theme="dark"] input[type="number"],
html[data-theme="dark"] input[type="password"],
html[data-theme="dark"] textarea,
html[data-theme="dark"] select {
    background: #1a1512 !important;
    border-color: #43362f !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .size-input input,
html[data-theme="dark"] .input-wrap input {
    background: transparent !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .quick-sizes button,
html[data-theme="dark"] .format-btn,
html[data-theme="dark"] .ratio-btn,
html[data-theme="dark"] .mode-btn,
html[data-theme="dark"] .mini-btn,
html[data-theme="dark"] .reset-btn,
html[data-theme="dark"] .secondary-btn,
html[data-theme="dark"] .cancel-btn,
html[data-theme="dark"] .tool-btn {
    background: #2b221e !important;
    border-color: #43362f !important;
    color: #eadbd2 !important;
}

html[data-theme="dark"] .quick-sizes button:hover,
html[data-theme="dark"] .format-btn:hover,
html[data-theme="dark"] .ratio-btn:hover,
html[data-theme="dark"] .mini-btn:hover,
html[data-theme="dark"] .reset-btn:hover,
html[data-theme="dark"] .secondary-btn:hover {
    background: #382c26 !important;
}

html[data-theme="dark"] .format-btn.active,
html[data-theme="dark"] .ratio-btn.active,
html[data-theme="dark"] .mode-btn.active {
    background: #3d2c23 !important;
    border-color: #c5825e !important;
    color: #fff !important;
}

html[data-theme="dark"] .remove-item-btn,
html[data-theme="dark"] .result-one-btn {
    background: #3a2c25 !important;
    color: #f0cfc0 !important;
}

html[data-theme="dark"] .progress-circle::before {
    background: #2c231f !important;
}

html[data-theme="dark"] .progress-circle span {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .privacy {
    background: #241d19 !important;
    border: 1px solid #382d27 !important;
    color: #e6d8cf !important;
}

html[data-theme="dark"] .privacy strong,
html[data-theme="dark"] .privacy b {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .privacy p {
    color: #b4a297 !important;
}
`;
        document.head.appendChild(style);
    }

    function createToggleButton() {
        const isDark =
            document.documentElement.getAttribute("data-theme") === DARK_THEME;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "pikaThemeToggle";
        btn.className = "pika-theme-btn";
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute(
            "aria-label",
            isDark ? "Switch to Day Mode" : "Switch to Night Mode"
        );
        btn.setAttribute(
            "title",
            isDark ? "Switch to Day Mode" : "Switch to Night Mode"
        );
        btn.innerHTML = `<span class="pika-theme-icon">${isDark ? "☀️" : "🌙"}</span><span class="pika-theme-text">${isDark ? "Day" : "Night"}</span>`;
        btn.addEventListener("click", toggleTheme);
        return btn;
    }

    function mountToggleButton() {
        if (document.getElementById("pikaThemeToggle")) return;

        const btn = createToggleButton();

        // 1. Homepage header (.header-inner)
        const headerInner = document.querySelector(".site-header .header-inner");
        if (headerInner) {
            const controls = document.createElement("div");
            controls.className = "pika-header-controls";
            const nav = headerInner.querySelector(".desktop-nav");
            const menuBtn = headerInner.querySelector(".menu-btn");
            if (nav) controls.appendChild(nav);
            controls.appendChild(btn);
            if (menuBtn) controls.appendChild(menuBtn);
            headerInner.appendChild(controls);
            return;
        }

        // 2. Tool pages (.topbar)
        const topbar = document.querySelector(".topbar");
        if (topbar) {
            const children = Array.from(topbar.children);
            // Pattern A: [.brand, .back-btn] with space-between
            if (
                children.length === 2 &&
                children[0].classList.contains("brand") &&
                children[1].classList.contains("back-btn")
            ) {
                const actions = document.createElement("div");
                actions.className = "pika-topbar-actions";
                actions.appendChild(btn);
                actions.appendChild(children[1]);
                topbar.appendChild(actions);
            } else {
                // Pattern B: [.back-btn, .brand]
                btn.style.marginLeft = "auto";
                topbar.appendChild(btn);
            }
            return;
        }

        // 3. Tool pages (.tool-header)
        const toolHeader = document.querySelector(".tool-header");
        if (toolHeader) {
            btn.style.marginLeft = "auto";
            toolHeader.appendChild(btn);
            return;
        }

        // 4. Legal or custom pages fallback
        const genericHeader = document.querySelector("header");
        if (genericHeader) {
            btn.style.marginLeft = "auto";
            genericHeader.appendChild(btn);
            return;
        }

        btn.classList.add("pika-theme-floating");
        document.body.appendChild(btn);
    }

    // Apply immediately in <head> before paint to avoid white flash
    initGoogleAnalytics();
    injectThemeStyles();
    applyTheme(getSavedTheme());

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountToggleButton);
    } else {
        mountToggleButton();
    }
})();
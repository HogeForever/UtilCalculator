/* ==========================================================================
   AUTO IMPORT KZ — Shared UI Controller, Theme, Language & Page Modules
   ========================================================================== */

(function () {
  var THEME_KEY = "auto_import_kz_theme";
  var LANG_KEY = "auto_import_kz_lang";

  var BRAND_MARK_SVG =
    '<svg class="brand-logo-svg" viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true">' +
    '  <path d="M 6.8 25.2 A 13 13 0 1 1 25.2 25.2" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"/>' +
    '  <path class="logo-accent" d="M 16 1.2 V 5.2" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>' +
    '  <path d="M 9.5 26 L 16 8.5 L 22.5 26" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter"/>' +
    '  <path class="logo-accent" d="M 7 19.5 H 25" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>' +
    "</svg>";

  var state = {
    theme: "light",
    lang: "ru",
    page: document.body.getAttribute("data-page") || "home",
    calcEngine: "petrol",
    calcLastResult: null,
    calcModelLabel: "",
    ratesTab: "all",
    catalogSelectedId: null,
    faqOpenIndex: 0
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function getDict() {
    return window.I18N[state.lang] || window.I18N.ru;
  }

  function getNested(obj, path) {
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return "";
      cur = cur[parts[i]];
    }
    return cur == null ? "" : cur;
  }

  function formatInt(num) {
    var rounded = Math.round(Number(num) || 0);
    return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  }

  function formatDecimal(num, digits) {
    var d = typeof digits === "number" ? digits : 1;
    return (Number(num) || 0).toFixed(d).replace(".", ",");
  }

  function formatAge(age) {
    var dict = getDict().catalog;
    if (state.lang === "kk") {
      return age + " " + dict.yearsShort;
    }
    var mod10 = age % 10;
    var mod100 = age % 100;
    if (mod10 === 1 && mod100 !== 11) return age + " " + dict.yearOne;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return age + " " + dict.yearFew;
    return age + " " + dict.yearsShort;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Theme & Language Persistence
     ------------------------------------------------------------------------ */
  function initPreferences() {
    try {
      var savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        state.theme = savedTheme;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        state.theme = "dark";
      }
      var savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang === "ru" || savedLang === "kk") {
        state.lang = savedLang;
      }
    } catch (e) {
      // Fallback safely if storage is unavailable
    }
    applyTheme(state.theme, false);
    document.documentElement.setAttribute("lang", state.lang);
  }

  function applyTheme(theme, persist) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    if (persist !== false) {
      try {
        localStorage.setItem(THEME_KEY, state.theme);
      } catch (e) {}
    }
    updateThemeToggleUI();
  }

  function setLanguage(lang) {
    if (lang !== "ru" && lang !== "kk") return;
    state.lang = lang;
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
    applyTranslations();
    renderPageDynamic();
  }

  /* ------------------------------------------------------------------------
     Shared Header & Footer Injection
     ------------------------------------------------------------------------ */
  function renderHeader() {
    var mount = document.getElementById("site-header-mount");
    if (!mount) return;

    var navItems = [
      { id: "home", href: "index.html", key: "nav.home" },
      { id: "calculator", href: "calculator.html", key: "nav.calculator" },
      { id: "rates", href: "rates.html", key: "nav.rates" },
      { id: "catalog", href: "catalog.html", key: "nav.catalog" },
      { id: "faq", href: "faq.html", key: "nav.faq" }
    ];

    var navHtml = navItems
      .map(function (item) {
        var active = state.page === item.id ? " is-active" : "";
        return (
          '<a class="nav-link' +
          active +
          '" href="' +
          item.href +
          '" data-i18n="' +
          item.key +
          '"></a>'
        );
      })
      .join("");

    mount.innerHTML =
      '<header class="site-header">' +
      '  <div class="container header-inner">' +
      '    <a href="index.html" class="brand">' +
      BRAND_MARK_SVG +
      '      <span class="brand-text">' +
      '        <span class="brand-name">AUTO IMPORT KZ</span>' +
      '        <span class="brand-sub" data-i18n="brandSub"></span>' +
      "      </span>" +
      "    </a>" +
      '    <nav class="main-nav" aria-label="Primary">' +
      navHtml +
      "    </nav>" +
      '    <div class="header-controls">' +
      '      <div class="lang-switch" role="group" aria-label="Language">' +
      '        <button type="button" class="lang-btn" data-lang="ru">РУС</button>' +
      '        <button type="button" class="lang-btn" data-lang="kk">ҚАЗ</button>' +
      "      </div>" +
      '      <button type="button" class="theme-toggle" id="theme-toggle-btn" aria-label="Toggle theme">' +
      '        <span id="theme-icon-slot"></span>' +
      '        <span class="theme-label-text" id="theme-label-slot"></span>' +
      "      </button>" +
      '      <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu" aria-expanded="false">' +
      '        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 4h12M2 8h12M2 12h12"/></svg>' +
      "      </button>" +
      "    </div>" +
      "  </div>" +
      '  <div class="mobile-nav-drawer" id="mobile-nav-drawer">' +
      '    <nav class="mobile-nav-list" aria-label="Mobile">' +
      navHtml +
      "    </nav>" +
      "  </div>" +
      "</header>";

    var langButtons = mount.querySelectorAll(".lang-btn");
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener("click", function () {
        setLanguage(this.getAttribute("data-lang"));
      });
    }

    var themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    var menuBtn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-nav-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  function updateThemeToggleUI() {
    var iconSlot = document.getElementById("theme-icon-slot");
    var labelSlot = document.getElementById("theme-label-slot");
    var btn = document.getElementById("theme-toggle-btn");
    var dict = getDict().theme;
    if (!iconSlot || !labelSlot || !btn) return;

    if (state.theme === "dark") {
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
      labelSlot.textContent = dict.dark;
      btn.setAttribute("title", dict.toLight);
    } else {
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      labelSlot.textContent = dict.light;
      btn.setAttribute("title", dict.toDark);
    }
  }

  function renderFooter() {
    var mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    var dict = getDict();
    var f = dict.footer;
    var nav = dict.nav;

    mount.innerHTML =
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <div class="footer-brand-bar">' +
      '      <a href="index.html" class="brand">' +
      BRAND_MARK_SVG +
      '        <span class="brand-text">' +
      '          <span class="brand-name">AUTO IMPORT KZ</span>' +
      '          <span class="brand-sub">' + escapeHtml(dict.brandSub) + "</span>" +
      "        </span>" +
      "      </a>" +
      '      <span class="mono" style="font-size: 0.72rem; letter-spacing: 0.08em; color: var(--text-muted);">EAEU // DECISION NO. 107 · KZ 2025</span>' +
      "    </div>" +
      '    <div class="footer-grid">' +
      "      <div>" +
      '        <div class="footer-heading">' + escapeHtml(f.legalTitle) + "</div>" +
      '        <ul class="legal-list">' +
      f.legalItems.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
      "        </ul>" +
      "      </div>" +
      "      <div>" +
      '        <div class="footer-heading">' + escapeHtml(f.notesTitle) + "</div>" +
      '        <ul class="legal-list">' +
      f.notesItems.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
      "        </ul>" +
      "      </div>" +
      "      <div>" +
      '        <div class="footer-heading">' + escapeHtml(f.navTitle) + "</div>" +
      '        <nav class="footer-nav">' +
      '          <a href="index.html">' + escapeHtml(nav.home) + "</a>" +
      '          <a href="calculator.html">' + escapeHtml(nav.calculator) + "</a>" +
      '          <a href="rates.html">' + escapeHtml(nav.rates) + "</a>" +
      '          <a href="catalog.html">' + escapeHtml(nav.catalog) + "</a>" +
      '          <a href="faq.html">' + escapeHtml(nav.faq) + "</a>" +
      "        </nav>" +
      "      </div>" +
      "    </div>" +
      '    <div class="footer-bottom">' +
      "      <span>" + escapeHtml(f.disclaimer) + "</span>" +
      '      <span class="mono">' + escapeHtml(f.copyright) + "</span>" +
      "    </div>" +
      "  </div>" +
      "</footer>";
  }

  /* ------------------------------------------------------------------------
     Static Text Translation Pass
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    var dict = getDict();

    // Document title
    var titleMap = {
      home: dict.meta.homeTitle,
      calculator: dict.meta.calcTitle,
      rates: dict.meta.ratesTitle,
      catalog: dict.meta.catalogTitle,
      faq: dict.meta.faqTitle
    };
    if (titleMap[state.page]) {
      document.title = titleMap[state.page];
    }

    // Active lang button
    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      var isAct = langBtns[i].getAttribute("data-lang") === state.lang;
      langBtns[i].classList.toggle("is-active", isAct);
      langBtns[i].setAttribute("aria-pressed", isAct ? "true" : "false");
    }

    // Text elements
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var j = 0; j < nodes.length; j++) {
      var key = nodes[j].getAttribute("data-i18n");
      var val = getNested(dict, key);
      if (val) nodes[j].textContent = val;
    }

    // Placeholders
    var phNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var k = 0; k < phNodes.length; k++) {
      var phKey = phNodes[k].getAttribute("data-i18n-placeholder");
      var phVal = getNested(dict, phKey);
      if (phVal) phNodes[k].setAttribute("placeholder", phVal);
    }

    updateThemeToggleUI();
    renderFooter();
  }

  /* ------------------------------------------------------------------------
     Page: HOME (News + Contact Form)
     ------------------------------------------------------------------------ */
  function renderNewsList(containerId, limit) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var items = window.CUSTOMS_DATA.news;
    if (limit) items = items.slice(0, limit);
    var impLabel = getDict().home.newsImportant;

    el.innerHTML = items
      .map(function (n) {
        var date = state.lang === "kk" ? n.dateKk : n.dateRu;
        var title = state.lang === "kk" ? n.titleKk : n.titleRu;
        var summary = state.lang === "kk" ? n.summaryKk : n.summaryRu;
        var badge = n.important
          ? '<span class="badge badge-alert">' + escapeHtml(impLabel) + "</span>"
          : "";
        return (
          '<article class="news-item">' +
          '  <div class="news-meta">' +
          '    <span class="news-date">' + escapeHtml(date) + "</span>" +
          badge +
          "  </div>" +
          "  <div>" +
          '    <h3 class="news-title">' + escapeHtml(title) + "</h3>" +
          '    <p class="news-summary">' + escapeHtml(summary) + "</p>" +
          "  </div>" +
          '  <a class="news-source text-link" href="' +
          escapeHtml(n.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(n.source) +
          " ↗</a>" +
          "</article>"
        );
      })
      .join("");
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameInput = document.getElementById("contact-name");
      var phoneInput = document.getElementById("contact-phone");
      var errEl = document.getElementById("contact-error");
      var okEl = document.getElementById("contact-success");

      var name = nameInput.value.trim();
      var phone = phoneInput.value.trim();

      if (!name || !phone) {
        errEl.textContent = getDict().home.formErrRequired;
        errEl.style.display = "block";
        okEl.classList.remove("is-visible");
        return;
      }

      errEl.style.display = "none";
      okEl.textContent = getDict().home.formSuccess;
      okEl.classList.add("is-visible");
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Page: CALCULATOR
     ------------------------------------------------------------------------ */
  function initCalculatorPage() {
    var form = document.getElementById("customs-calc-form");
    if (!form) return;

    var currencyEl = document.getElementById("calc-currency");
    var rateEl = document.getElementById("calc-rate");
    var priceEl = document.getElementById("calc-price");
    var volumeEl = document.getElementById("calc-volume");
    var hybridIceEl = document.getElementById("calc-hybrid-ice");
    var ageEl = document.getElementById("calc-age");
    var resetBtn = document.getElementById("calc-reset-btn");

    // Populate currency options
    populateCurrencyOptions();
    rateEl.value = window.CUSTOMS_DATA.constants.DEFAULT_RATES[currencyEl.value] || 520;
    updateRateLabel();

    currencyEl.addEventListener("change", function () {
      var code = currencyEl.value;
      rateEl.value = window.CUSTOMS_DATA.constants.DEFAULT_RATES[code] || 1;
      updateRateLabel();
    });

    // Engine toggle buttons
    var engineBtns = document.querySelectorAll(".engine-btn");
    for (var i = 0; i < engineBtns.length; i++) {
      engineBtns[i].addEventListener("click", function () {
        setCalcEngine(this.getAttribute("data-engine"));
      });
    }

    // Quick presets
    renderPresets();

    // Form submit
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      runCalculation(true);
    });

    // Reset button
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        priceEl.value = "";
        currencyEl.value = "EUR";
        rateEl.value = window.CUSTOMS_DATA.constants.DEFAULT_RATES.EUR;
        volumeEl.value = "";
        hybridIceEl.value = "";
        ageEl.value = "";
        state.calcModelLabel = "";
        state.calcLastResult = null;
        setCalcEngine("petrol");
        updateRateLabel();
        clearCalcErrors();
        renderCalcResult();
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, "", "calculator.html");
        }
      });
    }

    // Copy & Print buttons
    var copyBtn = document.getElementById("calc-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", copyCalculationSummary);
    }
    var printBtn = document.getElementById("calc-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Check URL query params (e.g., from Catalog)
    var params = new URLSearchParams(window.location.search);
    if (params.has("price")) {
      var qCur = (params.get("currency") || "EUR").toUpperCase();
      if (window.CUSTOMS_DATA.constants.DEFAULT_RATES[qCur] != null) {
        currencyEl.value = qCur;
        rateEl.value = params.get("rate") || window.CUSTOMS_DATA.constants.DEFAULT_RATES[qCur];
      }
      priceEl.value = params.get("price") || "";
      var qEngine = params.get("engine") || "petrol";
      setCalcEngine(qEngine);
      if (params.get("cc")) volumeEl.value = params.get("cc");
      if (params.get("hybridIceCc")) hybridIceEl.value = params.get("hybridIceCc");
      if (params.get("age") !== null) ageEl.value = params.get("age");
      state.calcModelLabel = params.get("model") || "";
      updateRateLabel();
      runCalculation(false);
    } else {
      setCalcEngine("petrol");
      renderCalcResult();
    }
  }

  function populateCurrencyOptions() {
    var currencyEl = document.getElementById("calc-currency");
    if (!currencyEl) return;
    var currentVal = currencyEl.value || "EUR";
    var curMap = getDict().calc.currencies;
    var order = window.CUSTOMS_DATA.constants.CURRENCY_ORDER;

    currencyEl.innerHTML = order
      .map(function (code) {
        return '<option value="' + code + '">' + escapeHtml(curMap[code] || code) + "</option>";
      })
      .join("");
    currencyEl.value = currentVal;
  }

  function updateRateLabel() {
    var labelEl = document.getElementById("calc-rate-label");
    var currencyEl = document.getElementById("calc-currency");
    if (!labelEl || !currencyEl) return;
    var tpl = getDict().calc.rateLabel;
    labelEl.textContent = tpl.replace("{code}", currencyEl.value);
  }

  function setCalcEngine(engine) {
    state.calcEngine = engine;
    var btns = document.querySelectorAll(".engine-btn");
    for (var i = 0; i < btns.length; i++) {
      var act = btns[i].getAttribute("data-engine") === engine;
      btns[i].classList.toggle("is-active", act);
      btns[i].setAttribute("aria-pressed", act ? "true" : "false");
    }

    var volumeEl = document.getElementById("calc-volume");
    var volumeEvHint = document.getElementById("calc-volume-ev-hint");
    var hybridWrap = document.getElementById("calc-hybrid-ice-wrap");

    if (volumeEl) {
      volumeEl.disabled = engine === "electric";
      if (engine === "electric") {
        volumeEl.value = "";
        var volField = volumeEl.closest(".field");
        if (volField) volField.classList.remove("has-error");
      }
    }
    if (volumeEvHint) {
      volumeEvHint.style.display = engine === "electric" ? "block" : "none";
    }
    if (hybridWrap) {
      hybridWrap.style.display = engine === "hybrid" ? "flex" : "none";
    }
  }

  function renderPresets() {
    var wrap = document.getElementById("calc-presets-list");
    if (!wrap) return;
    var isKk = state.lang === "kk";
    wrap.innerHTML = window.CUSTOMS_DATA.presets
      .map(function (p, idx) {
        var lbl = isKk ? p.labelKk : p.labelRu;
        return (
          '<button type="button" class="preset-chip" data-preset="' +
          idx +
          '">' +
          escapeHtml(lbl) +
          "</button>"
        );
      })
      .join("");

    var chips = wrap.querySelectorAll(".preset-chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        var preset = window.CUSTOMS_DATA.presets[Number(this.getAttribute("data-preset"))];
        if (!preset) return;
        document.getElementById("calc-price").value = preset.price;
        document.getElementById("calc-currency").value = preset.currency;
        document.getElementById("calc-rate").value =
          window.CUSTOMS_DATA.constants.DEFAULT_RATES[preset.currency];
        setCalcEngine(preset.engine);
        document.getElementById("calc-volume").value = preset.cc || "";
        document.getElementById("calc-hybrid-ice").value = preset.hybridIceCc || "";
        document.getElementById("calc-age").value = preset.age;
        state.calcModelLabel = state.lang === "kk" ? preset.labelKk : preset.labelRu;
        updateRateLabel();
        runCalculation(false);
      });
    }
  }

  function clearCalcErrors() {
    var fields = document.querySelectorAll("#customs-calc-form .field");
    for (var i = 0; i < fields.length; i++) {
      fields[i].classList.remove("has-error");
    }
  }

  function runCalculation(scrollToResult) {
    clearCalcErrors();
    var priceEl = document.getElementById("calc-price");
    var currencyEl = document.getElementById("calc-currency");
    var rateEl = document.getElementById("calc-rate");
    var volumeEl = document.getElementById("calc-volume");
    var hybridIceEl = document.getElementById("calc-hybrid-ice");
    var ageEl = document.getElementById("calc-age");

    var price = parseFloat(priceEl.value);
    var rate = parseFloat(rateEl.value);
    var cc = parseFloat(volumeEl.value);
    var hybridIceCc = parseFloat(hybridIceEl.value);
    var age = parseFloat(ageEl.value);

    var valid = true;
    if (!(price > 0)) {
      priceEl.closest(".field").classList.add("has-error");
      valid = false;
    }
    if (!(rate > 0)) {
      rateEl.closest(".field").classList.add("has-error");
      valid = false;
    }
    if (state.calcEngine !== "electric") {
      var hasVol = state.calcEngine === "hybrid" ? (hybridIceCc > 0 || cc > 0) : cc > 0;
      if (!hasVol) {
        volumeEl.closest(".field").classList.add("has-error");
        valid = false;
      }
    }
    if (isNaN(age) || age < 0) {
      ageEl.closest(".field").classList.add("has-error");
      valid = false;
    }

    if (!valid) return;

    state.calcLastResult = window.CustomsCalc.calculate({
      price: price,
      currency: currencyEl.value,
      rate: rate,
      engine: state.calcEngine,
      cc: isNaN(cc) ? 0 : cc,
      hybridIceCc: isNaN(hybridIceCc) ? 0 : hybridIceCc,
      age: age
    });

    renderCalcResult();

    if (scrollToResult && window.innerWidth < 1024) {
      var resPanel = document.getElementById("calc-result-panel");
      if (resPanel) resPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function formatRuleText(rule) {
    var c = getDict().calc;
    if (rule.type === "ev") return c.ruleEv;
    if (rule.type === "new") {
      return c.ruleNew
        .replace("{pct}", rule.pct)
        .replace("{min}", formatDecimal(rule.min, 1));
    }
    return c.ruleUsed.replace("{rate}", formatDecimal(rule.rate, 1));
  }

  function renderCalcResult() {
    var emptyEl = document.getElementById("calc-result-empty");
    var filledEl = document.getElementById("calc-result-filled");
    if (!emptyEl || !filledEl) return;

    if (!state.calcLastResult) {
      emptyEl.style.display = "block";
      filledEl.style.display = "none";
      return;
    }

    emptyEl.style.display = "none";
    filledEl.style.display = "block";

    var r = state.calcLastResult;
    var c = getDict().calc;

    var modelBanner = document.getElementById("res-model-banner");
    if (modelBanner) {
      if (state.calcModelLabel) {
        modelBanner.textContent = c.modelPrefix + state.calcModelLabel;
        modelBanner.classList.add("is-visible");
      } else {
        modelBanner.classList.remove("is-visible");
      }
    }

    document.getElementById("res-total-kzt").textContent = formatInt(r.totalKzt) + " KZT";
    document.getElementById("res-total-fx").textContent =
      "≈ " + formatInt(r.totalUsd) + " $  ·  ≈ " + formatInt(r.totalEur) + " €";

    document.getElementById("res-duty-rule").textContent = formatRuleText(r.dutyRule);
    document.getElementById("res-duty-val").textContent = formatInt(r.dutyKzt) + " KZT";

    document.getElementById("res-clearance-val").textContent = formatInt(r.clearanceKzt) + " KZT";
    document.getElementById("res-util-sub").textContent = c.rowUtilSub.replace(
      "{k}",
      r.utilCoeff.toFixed(2)
    );
    document.getElementById("res-util-val").textContent = formatInt(r.utilKzt) + " KZT";
    document.getElementById("res-reg-val").textContent = formatInt(r.primaryRegKzt) + " KZT";
    document.getElementById("res-grand-total").textContent = formatInt(r.totalKzt) + " KZT";

    document.getElementById("res-car-kzt").textContent = formatInt(r.priceKzt) + " KZT";
    document.getElementById("res-car-eur").textContent = "≈ " + formatInt(r.priceEur) + " €";

    var ageText =
      r.ageCategory === "new" ? c.ageNew : r.ageCategory === "mid" ? c.ageMid : c.ageOld;
    document.getElementById("res-age-cat").textContent = ageText;
    document.getElementById("res-duty-share").textContent = formatDecimal(r.dutySharePct, 1) + "%";
  }

  function copyCalculationSummary() {
    if (!state.calcLastResult) return;
    var r = state.calcLastResult;
    var c = getDict().calc;
    var text =
      "AUTO IMPORT KZ\n" +
      (state.calcModelLabel ? state.calcModelLabel + "\n" : "") +
      c.totalPayments + ": " + formatInt(r.totalKzt) + " KZT (≈ " + formatInt(r.totalUsd) + " $ / ≈ " + formatInt(r.totalEur) + " €)\n" +
      "- " + c.rowDuty + ": " + formatInt(r.dutyKzt) + " KZT (" + formatRuleText(r.dutyRule) + ")\n" +
      "- " + c.rowClearance + ": " + formatInt(r.clearanceKzt) + " KZT\n" +
      "- " + c.rowUtil + " (k=" + r.utilCoeff.toFixed(2) + "): " + formatInt(r.utilKzt) + " KZT\n" +
      "- " + c.rowReg + ": " + formatInt(r.primaryRegKzt) + " KZT";

    var btn = document.getElementById("calc-copy-btn");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (btn) {
          btn.textContent = c.copiedBtn;
          setTimeout(function () {
            btn.textContent = getDict().calc.copyBtn;
          }, 1800);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Page: RATES
     ------------------------------------------------------------------------ */
  function initRatesPage() {
    var tabs = document.querySelectorAll("[data-rates-tab]");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function () {
        state.ratesTab = this.getAttribute("data-rates-tab");
        updateRatesTabs();
      });
    }
    renderRatesTables();
    updateRatesTabs();
  }

  function updateRatesTabs() {
    var tabs = document.querySelectorAll("[data-rates-tab]");
    for (var i = 0; i < tabs.length; i++) {
      var act = tabs[i].getAttribute("data-rates-tab") === state.ratesTab;
      tabs[i].classList.toggle("is-active", act);
    }
    var panels = document.querySelectorAll("[data-rates-panel]");
    for (var j = 0; j < panels.length; j++) {
      var key = panels[j].getAttribute("data-rates-panel");
      panels[j].style.display = state.ratesTab === "all" || state.ratesTab === key ? "block" : "none";
    }
  }

  function renderRatesTables() {
    var T = window.CUSTOMS_DATA.tariffTables;
    var C = window.CUSTOMS_DATA.constants;
    var isKk = state.lang === "kk";

    var newBody = document.getElementById("rates-new-tbody");
    if (newBody) {
      newBody.innerHTML = T.newCars
        .map(function (row) {
          return (
            "<tr>" +
            "<td>" + escapeHtml(isKk ? row.labelKk : row.labelRu) + "</td>" +
            '<td class="num">' + row.pct + "%</td>" +
            '<td class="num">' + formatDecimal(row.minEurPerCc, 1) + " €/см³</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    var midBody = document.getElementById("rates-mid-tbody");
    if (midBody) {
      midBody.innerHTML = T.used3to5
        .map(function (row) {
          return (
            "<tr>" +
            "<td>" + escapeHtml(isKk ? row.labelKk : row.labelRu) + "</td>" +
            '<td class="num">' + formatDecimal(row.rate, 1) + " €/см³</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    var oldBody = document.getElementById("rates-old-tbody");
    if (oldBody) {
      oldBody.innerHTML = T.usedOver5
        .map(function (row) {
          return (
            "<tr>" +
            "<td>" + escapeHtml(isKk ? row.labelKk : row.labelRu) + "</td>" +
            '<td class="num">' + formatDecimal(row.rate, 1) + " €/см³</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    var utilBody = document.getElementById("rates-util-tbody");
    if (utilBody) {
      utilBody.innerHTML = T.utilization
        .map(function (row) {
          var kzt = Math.round(C.UTIL_BASE_MRP * C.MRP * row.k);
          return (
            "<tr>" +
            "<td>" + escapeHtml(isKk ? row.catKk : row.catRu) + "</td>" +
            "<td>" + escapeHtml(isKk ? row.ageKk : row.ageRu) + "</td>" +
            '<td class="num">' + row.k.toFixed(2) + "</td>" +
            '<td class="num">' + formatInt(kzt) + " ₸</td>" +
            "</tr>"
          );
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Page: CATALOG
     ------------------------------------------------------------------------ */
  function initCatalogPage() {
    var searchEl = document.getElementById("cat-search");
    var brandEl = document.getElementById("cat-brand");
    var bodyEl = document.getElementById("cat-body");
    var engineEl = document.getElementById("cat-engine");
    var resetBtn = document.getElementById("cat-reset");
    if (!searchEl || !brandEl) return;

    // Populate unique brands once
    var brandsMap = {};
    var brands = [];
    window.CUSTOMS_DATA.catalog.forEach(function (car) {
      if (!brandsMap[car.brand]) {
        brandsMap[car.brand] = true;
        brands.push(car.brand);
      }
    });
    brands.sort();
    brands.forEach(function (b) {
      var opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      brandEl.appendChild(opt);
    });

    populateCatalogFilterLabels();

    searchEl.addEventListener("input", renderCatalogGrid);
    brandEl.addEventListener("change", renderCatalogGrid);
    bodyEl.addEventListener("change", renderCatalogGrid);
    engineEl.addEventListener("change", renderCatalogGrid);

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        searchEl.value = "";
        brandEl.value = "";
        bodyEl.value = "";
        engineEl.value = "";
        renderCatalogGrid();
      });
    }

    // Modal handlers
    var backdrop = document.getElementById("car-modal-backdrop");
    var closeBtns = document.querySelectorAll("[data-modal-close]");
    for (var i = 0; i < closeBtns.length; i++) {
      closeBtns[i].addEventListener("click", closeCarModal);
    }
    if (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeCarModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeCarModal();
    });

    renderCatalogGrid();
  }

  function populateCatalogFilterLabels() {
    var brandEl = document.getElementById("cat-brand");
    var bodyEl = document.getElementById("cat-body");
    var engineEl = document.getElementById("cat-engine");
    if (!brandEl || !bodyEl || !engineEl) return;

    var dCat = getDict().catalog;
    var dEng = getDict().calc.engines;

    if (brandEl.options[0]) brandEl.options[0].textContent = dCat.brandAll;

    var curBody = bodyEl.value;
    bodyEl.innerHTML =
      '<option value="">' + escapeHtml(dCat.bodyAll) + "</option>" +
      ["sedan", "suv", "hatchback", "pickup", "van", "coupe", "wagon"]
        .map(function (b) {
          return '<option value="' + b + '">' + escapeHtml(dCat.bodies[b]) + "</option>";
        })
        .join("");
    bodyEl.value = curBody;

    var curEng = engineEl.value;
    engineEl.innerHTML =
      '<option value="">' + escapeHtml(dCat.engineAll) + "</option>" +
      ["petrol", "diesel", "hybrid", "electric"]
        .map(function (en) {
          return '<option value="' + en + '">' + escapeHtml(dEng[en]) + "</option>";
        })
        .join("");
    engineEl.value = curEng;
  }

  function buildCalcUrlForCar(car) {
    var q = new URLSearchParams();
    q.set("price", car.priceEur);
    q.set("currency", "EUR");
    q.set("engine", car.engine);
    if (car.cc) q.set("cc", car.cc);
    if (car.hybridIceCc) q.set("hybridIceCc", car.hybridIceCc);
    q.set("age", car.age);
    q.set("model", car.brand + " " + car.model);
    return "calculator.html?" + q.toString();
  }

  function getPlaceholderForBody(body) {
    var valid = {
      sedan: true,
      suv: true,
      pickup: true,
      van: true,
      hatchback: true,
      coupe: true,
      wagon: true
    };
    return "img/placeholders/" + (valid[body] ? body : "sedan") + ".svg";
  }

  function renderCatalogGrid() {
    var grid = document.getElementById("catalog-grid");
    var countEl = document.getElementById("catalog-count");
    if (!grid) return;

    var q = (document.getElementById("cat-search").value || "").trim().toLowerCase();
    var brand = document.getElementById("cat-brand").value;
    var body = document.getElementById("cat-body").value;
    var engine = document.getElementById("cat-engine").value;

    var filtered = window.CUSTOMS_DATA.catalog.filter(function (car) {
      if (brand && car.brand !== brand) return false;
      if (body && car.body !== body) return false;
      if (engine && car.engine !== engine) return false;
      if (q) {
        var hay = (car.brand + " " + car.model).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var dCat = getDict().catalog;
    var dEng = getDict().calc.engines;
    if (countEl) {
      countEl.textContent = dCat.found + " " + filtered.length;
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="panel" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center;">' +
        '  <div class="result-empty-title">' + escapeHtml(dCat.emptyTitle) + "</div>" +
        '  <div class="result-empty-desc">' + escapeHtml(dCat.emptyDesc) + "</div>" +
        "</div>";
      return;
    }

    grid.innerHTML = filtered
      .map(function (car) {
        var est = window.CustomsCalc.calculate({
          price: car.priceEur,
          currency: "EUR",
          rate: window.CUSTOMS_DATA.constants.DEFAULT_EUR_RATE,
          engine: car.engine,
          cc: car.cc,
          hybridIceCc: car.hybridIceCc || 0,
          age: car.age
        });
        var volText = car.engine === "electric" ? dCat.evLabel : formatInt(car.cc) + " " + dCat.ccUnit;
        var calcHref = buildCalcUrlForCar(car);
        var fallbackSrc = getPlaceholderForBody(car.body);
        var imgSrc = car.image || fallbackSrc;
        var altText = car.brand + " " + car.model;

        return (
          '<article class="car-card">' +
          '  <div class="car-media">' +
          '    <img class="car-photo" src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(altText) + '" loading="lazy" decoding="async" width="800" height="500" data-fallback="' + escapeHtml(fallbackSrc) + '">' +
          '    <span class="badge car-engine-badge">' + escapeHtml(dEng[car.engine]) + "</span>" +
          "  </div>" +
          '  <div class="car-card-body">' +
          '    <div class="car-card-top">' +
          "      <div>" +
          '        <div class="car-brand">' + escapeHtml(car.brand) + "</div>" +
          '        <h3 class="car-name">' + escapeHtml(car.model) + "</h3>" +
          "      </div>" +
          "    </div>" +
          '    <div class="car-specs">' +
          "      <div>" +
          '        <span class="car-spec-label">' + escapeHtml(dCat.specVol) + "</span>" +
          '        <span class="car-spec-val">' + escapeHtml(volText) + "</span>" +
          "      </div>" +
          "      <div>" +
          '        <span class="car-spec-label">' + escapeHtml(dCat.specPower) + "</span>" +
          '        <span class="car-spec-val">' + car.power + " " + escapeHtml(dCat.hpUnit) + "</span>" +
          "      </div>" +
          "      <div>" +
          '        <span class="car-spec-label">' + escapeHtml(dCat.specAge) + "</span>" +
          '        <span class="car-spec-val">' + escapeHtml(formatAge(car.age)) + "</span>" +
          "      </div>" +
          "      <div>" +
          '        <span class="car-spec-label">' + escapeHtml(dCat.specBody) + "</span>" +
          '        <span class="car-spec-val">' + escapeHtml(dCat.bodies[car.body]) + "</span>" +
          "      </div>" +
          "    </div>" +
          '    <div class="car-card-bottom">' +
          "      <div>" +
          '        <div class="car-price-label">' + escapeHtml(dCat.priceLabel) + "</div>" +
          '        <div class="car-price">' + formatInt(car.priceEur) + " €</div>" +
          '        <div class="car-duty-est">' + escapeHtml(dCat.dutyEstLabel) + " " + formatInt(est.totalKzt) + " ₸</div>" +
          "      </div>" +
          '      <div style="display:flex; gap:6px;">' +
          '        <button type="button" class="btn btn-secondary btn-sm" data-car-modal="' + escapeHtml(car.id) + '">' + escapeHtml(dCat.detailsAction) + "</button>" +
          '        <a class="btn btn-primary btn-sm" href="' + escapeHtml(calcHref) + '">' + escapeHtml(dCat.calcAction) + "</a>" +
          "      </div>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    var photos = grid.querySelectorAll(".car-photo");
    for (var p = 0; p < photos.length; p++) {
      photos[p].addEventListener("error", function () {
        var fb = this.getAttribute("data-fallback");
        if (fb && this.getAttribute("src") !== fb) {
          this.setAttribute("src", fb);
        }
      });
    }

    var detailBtns = grid.querySelectorAll("[data-car-modal]");
    for (var i = 0; i < detailBtns.length; i++) {
      detailBtns[i].addEventListener("click", function () {
        openCarModal(this.getAttribute("data-car-modal"));
      });
    }
  }

  function openCarModal(carId) {
    var car = null;
    for (var i = 0; i < window.CUSTOMS_DATA.catalog.length; i++) {
      if (window.CUSTOMS_DATA.catalog[i].id === carId) {
        car = window.CUSTOMS_DATA.catalog[i];
        break;
      }
    }
    if (!car) return;
    state.catalogSelectedId = carId;

    var dCat = getDict().catalog;
    var dEng = getDict().calc.engines;
    var est = window.CustomsCalc.calculate({
      price: car.priceEur,
      currency: "EUR",
      rate: window.CUSTOMS_DATA.constants.DEFAULT_EUR_RATE,
      engine: car.engine,
      cc: car.cc,
      hybridIceCc: car.hybridIceCc || 0,
      age: car.age
    });

    var fallbackSrc = getPlaceholderForBody(car.body);
    var modalImg = document.getElementById("modal-car-img");
    if (modalImg) {
      modalImg.onerror = function () {
        this.onerror = null;
        this.src = fallbackSrc;
      };
      modalImg.src = car.image || fallbackSrc;
      modalImg.alt = car.brand + " " + car.model;
    }

    var creditEl = document.getElementById("modal-photo-credit");
    if (creditEl) {
      var creditText = car.photoCredit || "Wikimedia Commons";
      if (car.photoUrl) {
        creditEl.innerHTML =
          'Photo: <a href="' +
          escapeHtml(car.photoUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(creditText) +
          "</a>";
      } else {
        creditEl.textContent = "Photo: " + creditText;
      }
    }

    document.getElementById("modal-car-brand").textContent = car.brand;
    document.getElementById("modal-car-title").textContent = car.brand + " " + car.model;
    document.getElementById("modal-car-vol").textContent =
      car.engine === "electric" ? dCat.evLabel : formatInt(car.cc) + " " + dCat.ccUnit;
    document.getElementById("modal-car-power").textContent = car.power + " " + dCat.hpUnit;
    document.getElementById("modal-car-engine").textContent = dEng[car.engine];
    document.getElementById("modal-car-age").textContent = formatAge(car.age);
    document.getElementById("modal-car-price").textContent = formatInt(car.priceEur) + " €";
    document.getElementById("modal-car-duty").textContent = formatInt(est.totalKzt) + " KZT";
    document.getElementById("modal-calc-link").setAttribute("href", buildCalcUrlForCar(car));

    document.getElementById("car-modal-backdrop").classList.add("is-open");
  }

  function closeCarModal() {
    state.catalogSelectedId = null;
    var backdrop = document.getElementById("car-modal-backdrop");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  /* ------------------------------------------------------------------------
     Page: FAQ
     ------------------------------------------------------------------------ */
  function renderFaqList() {
    var container = document.getElementById("faq-accordion");
    if (!container) return;
    var isKk = state.lang === "kk";

    container.innerHTML = window.CUSTOMS_DATA.faq
      .map(function (item, idx) {
        var openClass = state.faqOpenIndex === idx ? " is-open" : "";
        var num = idx + 1 < 10 ? "0" + (idx + 1) : String(idx + 1);
        return (
          '<div class="faq-item' + openClass + '">' +
          '  <button type="button" class="faq-trigger" data-faq-idx="' + idx + '" aria-expanded="' + (state.faqOpenIndex === idx ? "true" : "false") + '">' +
          '    <span class="faq-q-wrap">' +
          '      <span class="faq-num">' + num + "</span>" +
          "      <span>" + escapeHtml(isKk ? item.qKk : item.qRu) + "</span>" +
          "    </span>" +
          '    <span class="faq-icon">+</span>' +
          "  </button>" +
          '  <div class="faq-panel">' + escapeHtml(isKk ? item.aKk : item.aRu) + "</div>" +
          "</div>"
        );
      })
      .join("");

    var triggers = container.querySelectorAll(".faq-trigger");
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-faq-idx"));
        state.faqOpenIndex = state.faqOpenIndex === idx ? -1 : idx;
        renderFaqList();
      });
    }
  }

  function renderLegalCards() {
    var l1 = document.getElementById("faq-legal-list");
    var l2 = document.getElementById("faq-notes-list");
    if (!l1 || !l2) return;
    var f = getDict().footer;
    l1.innerHTML = f.legalItems.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("");
    l2.innerHTML = f.notesItems.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("");
  }

  /* ------------------------------------------------------------------------
     Dynamic Re-render on Language Change
     ------------------------------------------------------------------------ */
  function renderPageDynamic() {
    if (state.page === "home") {
      renderNewsList("home-news-list", 3);
    } else if (state.page === "calculator") {
      populateCurrencyOptions();
      updateRateLabel();
      renderPresets();
      renderCalcResult();
    } else if (state.page === "rates") {
      renderRatesTables();
    } else if (state.page === "catalog") {
      populateCatalogFilterLabels();
      renderCatalogGrid();
      if (state.catalogSelectedId) {
        openCarModal(state.catalogSelectedId);
      }
    } else if (state.page === "faq") {
      renderFaqList();
      renderNewsList("faq-news-list");
      renderLegalCards();
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initPreferences();
    renderHeader();
    applyTranslations();

    if (state.page === "home") {
      renderNewsList("home-news-list", 3);
      initContactForm();
    } else if (state.page === "calculator") {
      initCalculatorPage();
    } else if (state.page === "rates") {
      initRatesPage();
    } else if (state.page === "catalog") {
      initCatalogPage();
    } else if (state.page === "faq") {
      renderFaqList();
      renderNewsList("faq-news-list");
      renderLegalCards();
    }
  });
})();

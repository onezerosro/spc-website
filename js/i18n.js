/* ============================================================
   SPC — lightweight i18n engine
   ------------------------------------------------------------
   - Locales register themselves on  window.SPC_LOCALES[code]
   - Add a new market = add one locale file, nothing else.
   - Strings are resolved from [data-i18n="dot.path"] keys.
   - Attribute translation:  data-i18n-attr="placeholder"
   ============================================================ */
(function () {
  "use strict";

  var LOCALES = window.SPC_LOCALES || {};
  var STORAGE_KEY = "spc-lang";
  var DEFAULT_LANG = "sk"; // primary market

  /* Resolve "a.b.0.c" against a nested object/array */
  function resolve(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, obj);
  }

  function availableLangs() {
    return Object.keys(LOCALES);
  }

  /* Decide which language to show on first load */
  function detectLang() {
    var stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (stored && LOCALES[stored]) return stored;

    var prefs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < prefs.length; i++) {
      var code = (prefs[i] || "").slice(0, 2).toLowerCase();
      if (LOCALES[code]) return code;
    }
    return LOCALES[DEFAULT_LANG] ? DEFAULT_LANG : (availableLangs()[0] || DEFAULT_LANG);
  }

  /* Apply the active dictionary to the DOM */
  function apply(lang) {
    var dict = LOCALES[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = resolve(dict, el.getAttribute("data-i18n"));
      if (value == null) return; // keep baseline text if key missing
      var attr = el.getAttribute("data-i18n-attr");
      if (attr) {
        el.setAttribute(attr, value);
      } else {
        el.textContent = value;
      }
    });

    // <html lang> + text direction (future-proof for RTL markets)
    var meta = dict.meta || {};
    document.documentElement.lang = meta.lang || lang;
    document.documentElement.dir = meta.dir || "ltr";
  }

  /* Build the language switcher(s) from the registered locales */
  function buildSwitchers(current, onSelect) {
    var langs = availableLangs();
    document.querySelectorAll(".lang-switch").forEach(function (group) {
      group.innerHTML = "";
      langs.forEach(function (code) {
        var meta = (LOCALES[code] && LOCALES[code].meta) || {};
        var btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.lang = code;
        btn.textContent = meta.short || code.toUpperCase();
        btn.title = meta.nativeName || code;
        btn.setAttribute("aria-label", meta.nativeName || code);
        if (code === current) btn.classList.add("is-active");
        btn.addEventListener("click", function () { onSelect(code); });
        group.appendChild(btn);
      });
    });
  }

  function markActive(current) {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.lang === current);
    });
  }

  var I18N = {
    current: DEFAULT_LANG,
    langs: availableLangs,
    set: function (lang) {
      if (!LOCALES[lang]) return;
      this.current = lang;
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      apply(lang);
      markActive(lang);
      document.dispatchEvent(new CustomEvent("spc:langchange", { detail: { lang: lang } }));
    },
    t: function (path) {
      return resolve(LOCALES[this.current], path);
    },
    init: function () {
      var self = this;
      this.current = detectLang();
      buildSwitchers(this.current, function (code) { self.set(code); });
      apply(this.current);
      markActive(this.current);
    }
  };

  window.SPC_I18N = I18N;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { I18N.init(); });
  } else {
    I18N.init();
  }
})();

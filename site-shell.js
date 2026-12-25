/* =====================================================================
   site-shell.js — ฟังก์ชันกลางร่วมกันทุกหน้า (IDEA SPORT Pattani)
   - สลับธีมสว่าง/มืด (ซิงก์ผ่าน localStorage)
   - Lightbox ขยายภาพ + คีย์บอร์ด Escape
   - Utilities: esc, safeUrl, formatPrice
   ===================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var lastFocus = null;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url, allowTel) {
    var raw = String(url || "").trim();
    if (!raw || /[\u0000-\u001F\u007F]/.test(raw)) return "#";
    if (allowTel && /^tel:[0-9+\-() ]+$/i.test(raw)) return raw;
    if (/^https?:\/\//i.test(raw)) return raw;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) && raw.indexOf("//") !== 0) return raw;
    return "#";
  }

  function formatPrice(val) {
    var n = Number(val);
    if (!isFinite(n)) return "สอบถามราคา";
    var hasDecimal = Math.round(n * 100) % 100 !== 0;
    return n.toLocaleString("th-TH", {
      minimumFractionDigits: hasDecimal ? 2 : 0,
      maximumFractionDigits: hasDecimal ? 2 : 0
    });
  }

  /* --- ธีมสว่าง/มืด --- */
  function setTheme(t) {
    var safeTheme = t === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = safeTheme;
    var btn = $("theme");
    if (btn) btn.setAttribute("aria-pressed", safeTheme === "dark" ? "true" : "false");
    try { localStorage.setItem("theme", safeTheme); } catch (e) {}
  }

  var saved = "light";
  try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
  setTheme(saved);

  var themeBtn = $("theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  /* --- Lightbox --- */
  function openLb(src, alt, trigger) {
    var lb = $("lb"), lbi = $("lbi"), lbClose = $("lbClose");
    if (!lb || !lbi) return;
    lastFocus = trigger || document.activeElement;
    lbi.src = safeUrl(src);
    lbi.alt = alt || "ภาพขยาย";
    lb.classList.add("on");
    if (lbClose) lbClose.focus();
  }

  function closeLb() {
    var lb = $("lb");
    if (!lb || !lb.classList.contains("on")) return;
    lb.classList.remove("on");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  var lbEl = $("lb"), lbiEl = $("lbi"), lbCloseEl = $("lbClose");
  if (lbEl) {
    lbEl.addEventListener("click", function (e) {
      if (e.target === lbEl || e.target === lbiEl) closeLb();
    });
  }
  if (lbCloseEl) lbCloseEl.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLb();
  });

  window.IdeaSportShell = {
    esc: esc,
    safeUrl: safeUrl,
    formatPrice: formatPrice,
    openLb: openLb,
    closeLb: closeLb,
    setTheme: setTheme
  };
})();

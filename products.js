/* =====================================================================
   products.js — หน้าสินค้าพร้อมราคา (ดึงข้อมูลจาก Supabase แยกจาก works.js)
   ===================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var sbCfg = window.IDEASPORT_SUPABASE;
  var lastFocus = null;

  function safeUrl(url) {
    var raw = String(url || "").trim();
    if (!raw || /[\u0000-\u001F\u007F]/.test(raw)) return "#";
    if (/^https?:\/\//i.test(raw)) return raw;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) && raw.indexOf("//") !== 0) return raw;
    return "#";
  }

  /* --- ธีมสว่าง/มืด (ซิงก์กับหน้าหลัก) --- */
  function setTheme(t) {
    var safeTheme = t === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = safeTheme;
    $("theme").setAttribute("aria-pressed", safeTheme === "dark" ? "true" : "false");
    try { localStorage.setItem("theme", safeTheme); } catch (e) {}
  }
  var saved = "light";
  try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
  setTheme(saved);
  $("theme").addEventListener("click", function () {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  /* --- เมนูวงกลมลอยมือถือ --- */
  (function () {
    var nav = $("fabNav"), btn = $("fabBtn"), list = $("fabList");
    if (!nav || !btn || !list) return;
    function closeFab() {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      list.setAttribute("aria-hidden", "true");
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var o = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", o ? "true" : "false");
      list.setAttribute("aria-hidden", o ? "false" : "true");
    });
    list.addEventListener("click", function (e) { if (e.target.closest("a")) closeFab(); });
    document.addEventListener("click", function (e) { if (!nav.contains(e.target)) closeFab(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeFab(); });
    addEventListener("resize", function () { if (window.innerWidth > 861) closeFab(); });
  })();

  /* --- Lightbox ขยายรูป --- */
  function openLb(src, alt, trigger) {
    lastFocus = trigger || document.activeElement;
    $("lbi").src = safeUrl(src);
    $("lbi").alt = alt || "ภาพขยายสินค้า";
    $("lb").classList.add("on");
    $("lbClose").focus();
  }
  function closeLb() {
    if (!$("lb").classList.contains("on")) return;
    $("lb").classList.remove("on");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $("lb").addEventListener("click", function (e) { if (e.target === $("lb") || e.target === $("lbi")) closeLb(); });
  $("lbClose").addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });

  /* --- สินค้าพร้อมราคา (Supabase) --- */
  var grid = $("prodGrid"), filtersEl = $("prodFilters"), stateEl = $("prodState");
  var searchEl = $("prodSearch"), sortEl = $("prodSort");
  if (!grid || !filtersEl || !stateEl || !sbCfg || !sbCfg.URL || !sbCfg.PUBLISHABLE_KEY) return;

  var allProducts = [];
  var activeCat = "ALL";
  var CHAT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

  function formatPrice(val) {
    var n = Number(val);
    if (!isFinite(n)) return "สอบถามราคา";
    var hasDecimal = Math.round(n * 100) % 100 !== 0;
    return n.toLocaleString("th-TH", {
      minimumFractionDigits: hasDecimal ? 2 : 0,
      maximumFractionDigits: hasDecimal ? 2 : 0
    });
  }

  function showState(message, btnLabel, onClick) {
    grid.hidden = true;
    stateEl.hidden = false;
    stateEl.textContent = "";
    var p = document.createElement("p");
    p.textContent = message;
    stateEl.appendChild(p);
    if (btnLabel && onClick) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn o";
      b.textContent = btnLabel;
      b.addEventListener("click", onClick);
      stateEl.appendChild(b);
    }
  }

  function createProductCard(item) {
    var card = document.createElement("article");
    card.className = "prod-card";

    var thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "prod-thumb";
    thumbBtn.setAttribute("aria-label", "ดูภาพขยาย " + String(item.name || "สินค้า"));

    var img = document.createElement("img");
    img.loading = "lazy";
    img.src = safeUrl(item.image_url);
    img.alt = String(item.name || "สินค้า IDEA SPORT");
    thumbBtn.appendChild(img);

    if (item.category) {
      var badge = document.createElement("span");
      badge.className = "prod-cat-badge";
      badge.textContent = String(item.category);
      thumbBtn.appendChild(badge);
    }

    thumbBtn.addEventListener("click", function () {
      openLb(item.image_url, String(item.name || "สินค้า"), thumbBtn);
    });

    var body = document.createElement("div");
    body.className = "prod-body";

    var h3 = document.createElement("h2");
    h3.className = "prod-title";
    h3.textContent = String(item.name || "");
    body.appendChild(h3);

    if (item.description && String(item.description).trim()) {
      var desc = document.createElement("p");
      desc.className = "prod-desc";
      desc.textContent = String(item.description).trim();
      body.appendChild(desc);
    }

    var foot = document.createElement("div");
    foot.className = "prod-foot";

    var priceEl = document.createElement("div");
    priceEl.className = "prod-price";
    priceEl.textContent = formatPrice(item.price);
    var unit = document.createElement("small");
    unit.textContent = "บาท";
    priceEl.appendChild(unit);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn prod-inquire";
    var icoTpl = document.createElement("template");
    icoTpl.innerHTML = CHAT_SVG;
    btn.appendChild(icoTpl.content.cloneNode(true));
    var lbl = document.createElement("span");
    lbl.textContent = "ทักสอบถาม";
    btn.appendChild(lbl);
    btn.addEventListener("click", function () {
      if (window.IdeaSportChat && typeof window.IdeaSportChat.open === "function") {
        window.IdeaSportChat.open(item);
      } else {
        location.href = "index.html#contact";
      }
    });

    foot.appendChild(priceEl);
    foot.appendChild(btn);
    body.appendChild(foot);
    card.appendChild(thumbBtn);
    card.appendChild(body);
    return card;
  }

  function renderFilters() {
    filtersEl.textContent = "";
    if (!allProducts.length) return;

    var cats = [];
    allProducts.forEach(function (p) {
      var c = String(p.category || "").trim();
      if (c && cats.indexOf(c) === -1) cats.push(c);
    });

    var options = [{ key: "ALL", label: "ทั้งหมด (" + allProducts.length + ")" }];
    cats.forEach(function (c) { options.push({ key: c, label: c }); });

    options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      var isOn = activeCat === opt.key;
      btn.setAttribute("aria-selected", isOn ? "true" : "false");
      if (isOn) btn.className = "on";
      btn.textContent = opt.label;
      btn.addEventListener("click", function () {
        activeCat = opt.key;
        renderFilters();
        renderGrid();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderGrid() {
    var q = searchEl ? searchEl.value.trim().toLowerCase() : "";
    var sortBy = sortEl ? sortEl.value : "newest";

    var list = allProducts.filter(function (p) {
      if (activeCat !== "ALL" && String(p.category || "").trim() !== activeCat) return false;
      if (!q) return true;
      var hay = (String(p.name || "") + " " + String(p.category || "") + " " + String(p.description || "")).toLowerCase();
      return hay.indexOf(q) > -1;
    });

    if (sortBy === "price-asc") {
      list = list.slice().sort(function (a, b) { return Number(a.price) - Number(b.price); });
    } else if (sortBy === "price-desc") {
      list = list.slice().sort(function (a, b) { return Number(b.price) - Number(a.price); });
    }

    if (!list.length) {
      var hasAny = allProducts.length > 0;
      showState(
        hasAny ? "ไม่พบสินค้าที่ตรงกับคำค้นหาหรือหมวดหมู่นี้" : "ยังไม่มีสินค้าพร้อมราคาในขณะนี้ — ทักแชทสอบถามงานสั่งทำได้เลย",
        hasAny ? "แสดงสินค้าทั้งหมด" : "ทักแชทสอบถาม",
        function () {
          if (hasAny) {
            activeCat = "ALL";
            if (searchEl) searchEl.value = "";
            renderFilters();
            renderGrid();
          } else if (window.IdeaSportChat && typeof window.IdeaSportChat.open === "function") {
            window.IdeaSportChat.open(null);
          } else {
            location.href = "index.html#contact";
          }
        }
      );
      return;
    }

    stateEl.hidden = true;
    grid.hidden = false;
    grid.textContent = "";
    list.forEach(function (item) {
      grid.appendChild(createProductCard(item));
    });
  }

  function loadProducts() {
    stateEl.hidden = true;
    grid.hidden = false;
    var endpoint = sbCfg.URL.replace(/\/+$/, "") +
      "/rest/v1/" + encodeURIComponent(sbCfg.TABLE || "products") +
      "?select=id,name,price,category,description,image_url,created_at&is_active=eq.true&order=sort_order.asc,created_at.desc";

    fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: sbCfg.PUBLISHABLE_KEY,
        Accept: "application/json"
      }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (rows) {
        allProducts = Array.isArray(rows) ? rows : [];
        renderFilters();
        renderGrid();
      })
      .catch(function () {
        showState("ไม่สามารถโหลดรายการสินค้าได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง", "โหลดใหม่", loadProducts);
      });
  }

  if (searchEl) searchEl.addEventListener("input", renderGrid);
  if (sortEl) sortEl.addEventListener("change", renderGrid);

  loadProducts();
})();

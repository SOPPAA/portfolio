(function () {
  "use strict";

  /* =====================================================================
     A) CONFIG — ส่วนที่ต้องแก้บ่อยอยู่ตรงนี้ทั้งหมด
     ===================================================================== */
  var CONFIG = {
    /* ติดต่อ */
    PHONES: ["095 438 2679"],
    LINE_ID: "ideasport2018",
    FB_PAGE: "https://www.facebook.com/IDEASPORT2018",        // เพจร้าน
    FB_PERSONAL: "https://www.facebook.com/idea.sport.338",   // เฟซส่วนตัว
    FB_PAGE_NAME: "IDEA SPORT pattani",        // ชื่อเพจที่แสดงในหน้าเว็บ
    FB_PERSONAL_NAME: "Idea Sport (ส่วนตัว)",   // ชื่อเฟซส่วนตัวที่แสดง

    /* แผนที่: ใส่ลิงก์ Google Maps ของร้านจริง (ค้นหาร้านใน Google Maps > แชร์ > คัดลอกลิงก์) */
    MAP_URL: "https://www.google.com/maps/search/?api=1&query=IDEA+SPORT+%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B9%82%E0%B8%81%E0%B8%A1%E0%B8%B8%E0%B8%97+%E0%B8%9B%E0%B8%B1%E0%B8%95%E0%B8%95%E0%B8%B2%E0%B8%99%E0%B8%B5",
    ADDRESS: "22 19-20 ม.10 ถ.รามโกมุท ตำบล บานา อำเภอเมืองปัตตานี ปัตตานี 94000",
    MAP_IMG: "images/map.jpg",   // ภาพแผนที่ ถ้าไม่ใส่/ไม่มีไฟล์ จะใช้ภาพประกอบเดิมแทน

    /* รูปโปสเตอร์หน้าแรก 3 ใบ (ซ้าย / ขวา / หน้าสุด) */
    HERO: ["images/hero-1.jpg", "images/hero-2.jpg", "images/hero-3.jpg"],

    /* กลุ่มลูกค้า */
    GROUPS: ["ทีมฟุตบอล", "ทีมองค์กร", "กลุ่มเยาวชน", "ตาดีกา", "โรงเรียน (ชุดพละ)", "งานแต่ง", "ร้านค้า"],

    /* หมวดหมู่ — ชื่อต้องตรงกับที่ใช้ใน WORKS ด้านล่าง */
    COLLARS: ["คอกลม", "คอวี", "คอปก", "คอจีน", "คอปกวินเทจ", "คอวีปก", "คอวี Muslimah", "อื่นๆ"],
    STYLES: ["กึ่งทางการ", "กีฬา", "วินเทจ", "มลายู", "อิสลามิก", "แคมป์ปิ้ง", "ทีมงาน", "กลุ่มเพื่อน", "องค์กร", "Team set"],
    FABRICS: ["ไมโครเรียบ", "เม็ดข้าวสาร", "เม็ดข้าวโพด", "จุติไมโคร", "ริ้วเงา", "หกเหลี่ยม/รังผึ้ง", "ลูกกอล์ฟ", "ดาวกระจาย", "ผ้าตาราง", "ผ้าสายฟ้า (เสื้อพละ)", "ผ้าวอร์ม (กางเกงพละ)", "อื่นๆ"],

    /* ตารางราคา: [แบบเสื้อ, 10, 20, 30, 50, 100 ตัว] */
    PRICE_HEAD: ["แบบเสื้อ", "10 ตัว", "20", "30", "50", "100"],
    PRICES: [
      ["คอกลม", 220, 210, 200, 190, 180],
      ["คอวี", 220, 210, 200, 190, 180],
      ["คอจีน", 250, 240, 230, 220, 200],
      ["คอวีปก", 250, 240, 230, 220, 200],
      ["คอปก", 270, 260, 250, 240, 220],
      ["Muslimah", 270, 260, 250, 240, 220]
    ],

    /* ตารางไซส์: หน่วยเป็นนิ้ว (แก้ตัวเลขแต่ละทรงเสื้อได้ที่นี่) */
    SIZES: [
      {
        label: "คอกลม / คอวี",
        head: ["ไซส์", "รอบอก (นิ้ว)", "ความยาว (นิ้ว)"],
        rows: [["S", 36, 27.5], ["M", 38, 27.5], ["L", 40, 28], ["2L", 42, 29.5], ["3L", 44, 30.5], ["4L", 46, 32.5]],
        kids: [26, 28, 30, 32, 34]
      },
      {
        label: "คอจีน / คอปก",
        head: ["ไซส์", "รอบอก (นิ้ว)", "ความยาว (นิ้ว)"],
        rows: [["SS", 36, 27], ["S", 38, 27], ["M", 40, 28], ["L", 42, 29], ["2L", 44, 31], ["3L", 46, 31], ["4L", 48, 31.5]],
        kids: [28, 30, 32, 34]
      },
      {
        label: "มุสลิมะห์ (Muslimah)",
        head: ["ไซส์", "รอบอก (นิ้ว)", "ความยาว (นิ้ว)", "รอบกว้าง (นิ้ว)", "แขน (นิ้ว)"],
        rows: [["S", 36, 32, 40, 22], ["M", 38, 33, 42, 23], ["L", 40, 34, 44, 24], ["2L", 42, 34, 46, 24.5], ["3L", 44, 34, 48, 24.5], ["4L", 46, 34, 50, 24.5], ["5L", 48, 34, 52, 24.5]]
      }
    ],

    /* ผลงาน: รายการรูปอยู่ในไฟล์ works.js (แก้ที่นั่นเมื่อต้องการเพิ่มรูป) */
    WORKS: (typeof window.WORKS !== "undefined" ? window.WORKS : []),
    SHOW_EMPTY: false   // true = แสดงหมวดที่ยังไม่มีรูป (ไว้ดูว่าหมวดไหนยังว่าง)
  };

  /* =====================================================================
     B) โค้ดทำงาน — ปกติไม่ต้องแก้
     ===================================================================== */
  var $ = function (i) { return document.getElementById(i); };
  var rackLayout = null;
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

  function openLb(s, alt, trigger) {
    lastFocus = trigger || document.activeElement;
    $("lbi").src = safeUrl(s);
    $("lbi").alt = alt || "ภาพขยายผลงาน";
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

  function chips(id, arr) {
    var el = $(id);
    if (!el) return;
    el.textContent = "";
    arr.forEach(function (t) {
      var sp = document.createElement("span");
      sp.className = "chip";
      sp.textContent = t;
      el.appendChild(sp);
    });
  }

  function populateTable(tableEl, head, rows) {
    tableEl.textContent = "";
    var thead = document.createElement("thead");
    var hr = document.createElement("tr");
    head.forEach(function (h) {
      var th = document.createElement("th");
      th.textContent = String(h);
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    tableEl.appendChild(thead);

    var tbody = document.createElement("tbody");
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      r.forEach(function (v, idx) {
        var td = document.createElement("td");
        if (idx === 1) {
          var b = document.createElement("b");
          b.textContent = String(v);
          td.appendChild(b);
        } else {
          td.textContent = String(v);
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    tableEl.appendChild(tbody);
  }

  function buildKidsEl(kids) {
    if (!kids || !kids.length) return null;
    var wrap = document.createElement("div");
    wrap.className = "size-kids";
    var b = document.createElement("b");
    b.textContent = "ไซส์เด็ก (รอบอกนิ้ว):";
    wrap.appendChild(b);
    kids.forEach(function (k) {
      var sp = document.createElement("span");
      sp.textContent = String(k) + "\u2033";
      wrap.appendChild(sp);
    });
    return wrap;
  }

  /* --- ธีมสว่าง/มืด (ค่าเริ่มต้น = สว่าง) --- */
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

  /* --- เมนูวงกลมลอยมุมขวาล่าง (<= 861px) + ไฮไลต์เมนูปัจจุบัน --- */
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
    addEventListener("hashchange", closeFab);
  })();

  var navLinks = [].slice.call(document.querySelectorAll("#mainMenu a, #fabList a"));
  function setActiveNav(id) {
    navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + id); });
  }
  if ("IntersectionObserver" in window) {
    var navObs = new IntersectionObserver(function (entries) {
      if (!$("gallery").hidden) return;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        var navTarget = id === "price" ? "calculator" : (["rack", "order", "work", "svc"].indexOf(id) > -1 ? "rack" : id);
        setActiveNav(["rack", "products", "calculator", "size"].indexOf(navTarget) > -1 ? navTarget : "top");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    var heroEl = document.querySelector(".hero"); if (heroEl) navObs.observe(heroEl);
    ["rack", "products", "order", "work", "svc", "price", "calculator", "size"].forEach(function (id) {
      var el = $(id); if (el) navObs.observe(el);
    });
  }

  /* --- เติมข้อมูลหน้าหลัก --- */
  (function () {
    var heroWrap = $("hero");
    if (!heroWrap) return;
    heroWrap.textContent = "";
    CONFIG.HERO.forEach(function (s, idx) {
      var safeSrc = safeUrl(s);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", "ดูภาพขยายตัวอย่างงานออกแบบ " + (idx + 1));
      var img = document.createElement("img");
      img.src = safeSrc;
      img.alt = "ตัวอย่างโปสเตอร์งานออกแบบ";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLb(safeSrc, "ตัวอย่างโปสเตอร์งานออกแบบ", btn);
      });
      heroWrap.appendChild(btn);
    });
  })();

  chips("groups", CONFIG.GROUPS);
  chips("c-style", CONFIG.STYLES);
  chips("c-collar", CONFIG.COLLARS);
  chips("c-fabric", CONFIG.FABRICS);

  populateTable($("ptable"), CONFIG.PRICE_HEAD, CONFIG.PRICES);

  function renderSizeDesktop() {
    var wrap = $("sizeDesktop");
    if (!wrap) return;
    var intro = wrap.querySelector(".size-intro");
    var order = [0, 2, 1]; /* บนขวา: คอกลม/คอวี · ล่างซ้าย: มุสลิมะห์ · ล่างขวา: คอจีน/คอปก */
    wrap.textContent = "";
    if (intro) wrap.appendChild(intro);
    order.forEach(function (idx) {
      var s = CONFIG.SIZES[idx];
      if (!s) return;
      var box = document.createElement("div");
      box.className = "size-card";
      var lbl = document.createElement("div");
      lbl.className = "size-card-label";
      lbl.textContent = s.label;
      box.appendChild(lbl);

      var ov = document.createElement("div");
      ov.className = "ov";
      var tbl = document.createElement("table");
      populateTable(tbl, s.head, s.rows);
      ov.appendChild(tbl);
      box.appendChild(ov);

      var kidsEl = buildKidsEl(s.kids);
      if (kidsEl) box.appendChild(kidsEl);
      wrap.appendChild(box);
    });
  }

  function showSizeTab(i) {
    var s = CONFIG.SIZES[i];
    if (!s) return;
    var stabs = $("stabs");
    stabs.textContent = "";
    CONFIG.SIZES.forEach(function (item, j) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === j ? "true" : "false");
      if (i === j) btn.className = "on";
      btn.textContent = item.label;
      btn.addEventListener("click", function () { showSizeTab(j); });
      stabs.appendChild(btn);
    });
    populateTable($("stable"), s.head, s.rows);
    var skids = $("skids");
    skids.textContent = "";
    var kidsEl = buildKidsEl(s.kids);
    if (kidsEl) skids.appendChild(kidsEl);
  }
  renderSizeDesktop();
  showSizeTab(0);

  $("addr").textContent = CONFIG.ADDRESS;
  $("mapbtn").href = safeUrl(CONFIG.MAP_URL);
  $("mapimg").addEventListener("error", function () {
    $("mapimg").hidden = true;
    var svg = document.querySelector(".map svg");
    if (svg) svg.hidden = false;
  });
  if (CONFIG.MAP_IMG) {
    $("mapimg").src = safeUrl(CONFIG.MAP_IMG);
    $("mapimg").hidden = false;
    var mapSvg = document.querySelector(".map svg");
    if (mapSvg) mapSvg.hidden = true;
  }

  /* ไอคอนส่วนติดต่อ (Static SVG Constants) */
  var IC = {
    tel: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    line: '<svg class="ic" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true"><path d="M375 260.8L375 342.1C375 344.2 373.4 345.8 371.3 345.8L358.3 345.8C357 345.8 355.9 345.1 355.3 344.3L318 294L318 342.2C318 344.3 316.4 345.9 314.3 345.9L301.3 345.9C299.2 345.9 297.6 344.3 297.6 342.2L297.6 260.9C297.6 258.8 299.2 257.2 301.3 257.2L314.2 257.2C315.3 257.2 316.6 257.8 317.2 258.8L354.5 309.1L354.5 260.9C354.5 258.8 356.1 257.2 358.2 257.2L371.2 257.2C373.3 257.1 375 258.8 375 260.7L375 260.8zM281.3 257.1L268.3 257.1C266.2 257.1 264.6 258.7 264.6 260.8L264.6 342.1C264.6 344.2 266.2 345.8 268.3 345.8L281.3 345.8C283.4 345.8 285 344.2 285 342.1L285 260.8C285 258.9 283.4 257.1 281.3 257.1zM249.9 325.2L214.3 325.2L214.3 260.8C214.3 258.7 212.7 257.1 210.6 257.1L197.6 257.1C195.5 257.1 193.9 258.7 193.9 260.8L193.9 342.1C193.9 343.1 194.2 343.9 194.9 344.6C195.6 345.2 196.4 345.6 197.4 345.6L249.6 345.6C251.7 345.6 253.3 344 253.3 341.9L253.3 328.9C253.3 327 251.7 325.2 249.8 325.2L249.9 325.2zM443.6 257.1L391.3 257.1C389.4 257.1 387.6 258.7 387.6 260.8L387.6 342.1C387.6 344 389.2 345.8 391.3 345.8L443.5 345.8C445.6 345.8 447.2 344.2 447.2 342.1L447.2 329C447.2 326.9 445.6 325.3 443.5 325.3L408 325.3L408 311.7L443.5 311.7C445.6 311.7 447.2 310.1 447.2 308L447.2 294.9C447.2 292.8 445.6 291.2 443.5 291.2L408 291.2L408 277.5L443.5 277.5C445.6 277.5 447.2 275.9 447.2 273.8L447.2 260.8C447.1 258.9 445.5 257.1 443.5 257.1L443.6 257.1zM576 157.4L576 483.4C575.9 534.6 533.9 576.1 482.6 576L156.6 576C105.4 575.9 63.9 533.8 64 482.6L64 156.6C64.1 105.4 106.2 63.9 157.4 64L483.4 64C534.6 64.1 576.1 106.1 576 157.4zM505.6 297.5C505.6 214.1 421.9 146.2 319.2 146.2C216.5 146.2 132.8 214.1 132.8 297.5C132.8 372.2 199.1 434.9 288.7 446.8C310.5 451.5 308 459.5 303.1 488.9C302.3 493.6 299.3 507.3 319.2 499C339.1 490.7 426.5 435.8 465.7 390.8C492.7 361.1 505.6 331 505.6 297.7L505.6 297.5z"/></svg>',
    fb: '<svg class="ic" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true"><path d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 440 146.7 540.8 258.2 568.5L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 574.1C477.8 558.8 576 450.9 576 320z"/></svg>',
    user: '<svg class="ic" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true"><path d="M320.6 72C180.6 72 72 174.3 72 312.6C72 384.9 101.7 447.4 150.1 490.5C158.4 498 156.7 502.4 158.1 548.7C158.2 551.9 159.1 555.1 160.7 557.9C162.3 560.7 164.6 563.1 167.4 564.8C170.2 566.5 173.3 567.6 176.5 567.8C179.7 568 183 567.5 186 566.2C238.9 543 239.6 541.2 248.6 543.6C401.8 585.8 568 487.7 568 312.6C568 174.3 460.6 72 320.6 72zM469.8 257.1L396.8 372.7C394 377 390.4 380.8 386.2 383.7C382 386.6 377.1 388.5 372.1 389.5C367.1 390.5 361.8 390.3 356.8 389.1C351.8 387.9 347.1 385.7 343 382.7L284.9 339.2C282.3 337.3 279.1 336.2 275.9 336.2C272.7 336.2 269.5 337.3 266.9 339.2L188.5 398.6C178 406.5 164.3 394 171.4 382.9L244.4 267.3C247.2 263 250.8 259.2 255 256.3C259.2 253.4 264.1 251.5 269.1 250.5C274.1 249.5 279.4 249.7 284.4 250.9C289.4 252.1 294.1 254.3 298.3 257.3L356.4 300.8C359 302.7 362.2 303.8 365.4 303.8C368.6 303.8 371.8 302.7 374.4 300.8L452.8 241.4C463.2 233.4 476.9 245.9 469.9 257z"/></svg>'
  };

  function createStaticIcon(key) {
    var tpl = document.createElement("template");
    tpl.innerHTML = IC[key] || "";
    return tpl.content.cloneNode(true);
  }

  function createContactRow(opts) {
    var a = document.createElement("a");
    a.className = "r";
    a.href = safeUrl(opts.href, Boolean(opts.allowTel));
    if (opts.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.appendChild(createStaticIcon(opts.icon));
    var lbl = document.createElement("span");
    lbl.textContent = opts.label;
    if (opts.recommended) {
      lbl.appendChild(document.createTextNode(" "));
      var b = document.createElement("b");
      b.className = "rec";
      b.textContent = "(แนะนำ)";
      lbl.appendChild(b);
    }
    a.appendChild(lbl);
    var go = document.createElement("span");
    go.className = "go";
    go.textContent = "ติดต่อ";
    a.appendChild(go);
    return a;
  }

  (function () {
    var clist = $("clist");
    if (!clist) return;
    clist.textContent = "";
    CONFIG.PHONES.forEach(function (p) {
      clist.appendChild(createContactRow({
        href: "tel:" + String(p).replace(/\s/g, ""),
        allowTel: true,
        icon: "tel",
        label: String(p)
      }));
    });
    clist.appendChild(createContactRow({
      href: "https://line.me/ti/p/~" + encodeURIComponent(CONFIG.LINE_ID),
      external: true,
      icon: "line",
      label: CONFIG.LINE_ID,
      recommended: true
    }));
    clist.appendChild(createContactRow({
      href: CONFIG.FB_PAGE,
      external: true,
      icon: "fb",
      label: CONFIG.FB_PAGE_NAME,
      recommended: true
    }));
    clist.appendChild(createContactRow({
      href: CONFIG.FB_PERSONAL,
      external: true,
      icon: "user",
      label: CONFIG.FB_PERSONAL_NAME
    }));
  })();

  /* --- การ์ดรูปผลงาน --- */
  function createCard(w) {
    var safeSrc = safeUrl(w.src);
    var title = String(w.title || "");
    var btn = document.createElement("button");
    btn.type = "button";
    var img = document.createElement("img");
    img.loading = "lazy";
    img.src = safeSrc;
    img.alt = title;
    var sp = document.createElement("span");
    sp.textContent = title;
    btn.appendChild(img);
    btn.appendChild(sp);
    btn.addEventListener("click", function () {
      openLb(safeSrc, title, btn);
    });
    return btn;
  }

  (function () {
    var galHome = $("gal-home");
    if (!galHome) return;
    galHome.textContent = "";
    CONFIG.WORKS.slice(0, 6).forEach(function (w) {
      galHome.appendChild(createCard(w));
    });
  })();

  /* --- หน้าแกลเลอรี่: 3 แท็บ (ตามประเภทคอ / สไตล์ / ชนิดผ้า) --- */
  var TABS = [
    { k: "collar", t: "ตามประเภทคอ", list: CONFIG.COLLARS },
    { k: "style", t: "ตามสไตล์งาน", list: CONFIG.STYLES },
    { k: "fabric", t: "ชนิดผ้า", list: CONFIG.FABRICS, flat: true }
  ];

  function createEmptyNote(msg) {
    var div = document.createElement("div");
    div.className = "empty";
    div.textContent = msg;
    return div;
  }

  function showTab(i) {
    var tab = TABS[i];
    if (!tab) return;
    var tabsEl = $("tabs");
    tabsEl.textContent = "";
    TABS.forEach(function (t, j) {
      var btn = document.createElement("button");
      btn.type = "button";
      if (i === j) btn.className = "on";
      btn.textContent = t.t;
      btn.addEventListener("click", function () { showTab(j); });
      tabsEl.appendChild(btn);
    });

    var gbody = $("gbody");
    gbody.textContent = "";

    if (tab.flat) { /* flat:true = รวมทุกรูปไว้ในคอนเทนเนอร์เดียว ไม่แยกหมวด (ใช้กับแท็บชนิดผ้า) */
      var all = [];
      tab.list.forEach(function (c) {
        CONFIG.WORKS.forEach(function (w) {
          if ([].concat(w[tab.k] || []).indexOf(c) > -1 && all.indexOf(w) < 0) all.push(w);
        });
      });
      if (all.length) {
        var gal = document.createElement("div");
        gal.className = "gal";
        all.forEach(function (w) { gal.appendChild(createCard(w)); });
        gbody.appendChild(gal);
      } else {
        gbody.appendChild(createEmptyNote("ยังไม่มีผลงานในหมวดนี้ — เพิ่มได้ที่ CONFIG.WORKS"));
      }
      return;
    }

    var renderedCount = 0;
    tab.list.forEach(function (cat) {
      var items = CONFIG.WORKS.filter(function (w) { return [].concat(w[tab.k] || []).indexOf(cat) > -1; });
      if (!items.length && !CONFIG.SHOW_EMPTY) return;
      renderedCount++;
      var catDiv = document.createElement("div");
      catDiv.className = "cat";
      var h3 = document.createElement("h3");
      h3.textContent = cat;
      var sm = document.createElement("small");
      sm.textContent = items.length + " ผลงาน";
      h3.appendChild(sm);
      catDiv.appendChild(h3);

      if (items.length) {
        var galDiv = document.createElement("div");
        galDiv.className = "gal";
        items.forEach(function (w) { galDiv.appendChild(createCard(w)); });
        catDiv.appendChild(galDiv);
      } else {
        catDiv.appendChild(createEmptyNote("ยังไม่มีรูปในหมวดนี้"));
      }
      gbody.appendChild(catDiv);
    });

    if (!renderedCount) {
      gbody.appendChild(createEmptyNote("ยังไม่มีผลงานในหมวดนี้ — เพิ่มได้ที่ CONFIG.WORKS"));
    }
  }
  showTab(0);

  /* --- ฟีเจอร์ราวแขวนเสื้อ Interactive (#rack) --- */
  (function () {
    var CANVAS_W = 620, STD_H = 660, HOOK_Y_PX = 27, VISIBLE_SLOTS = 6;
    var RACK_ITEMS = [
      { id: "crew-short", title: "คอกลม · แขนสั้น", cat: "CREW", catLabel: "CREW NECK · คอกลม",
        desc: "ทรงมาตรฐานใส่ง่าย คล่องตัว เหมาะกับเสื้อทีมกีฬา เสื้อกิจกรรม เสื้อกลุ่มเพื่อน และงานอีเวนต์ พิมพ์ลาย Sublimation สีคมชัดทั้งตัว",
        style: "คอกลม / แขนสั้น (ตัดต่อแขนมาตรฐาน)", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / รังผึ้ง (เลือกเนื้อผ้าได้)", size: "S – 4L (มีไซส์เด็ก 26–34\")",
        front: "images/rack/crew-short-front.webp", back: "images/rack/crew-short-back.webp", w: 620, h: 660 },
      { id: "crew-short-slope", title: "คอกลม · แขนสั้นสโลป", cat: "CREW", catLabel: "CREW NECK · RAGLAN",
        desc: "คอกลมทรงแขนสโลป (Raglan) เย็บต่อช่วงไหล่เฉียงช่วยให้ขยับแขนคล่องตัวมากขึ้น ดูสปอร์ตและใส่เล่นลายตัดสีช่วงไหล่ได้สวย",
        style: "คอกลม / แขนสั้นสโลป", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / รังผึ้ง (เลือกเนื้อผ้าได้)", size: "S – 4L (มีไซส์เด็ก 26–34\")",
        front: "images/rack/crew-short-slope-front.webp", back: "images/rack/crew-short-slope-back.webp", w: 620, h: 660 },
      { id: "crew-long", title: "คอกลม · แขนยาว", cat: "CREW", catLabel: "CREW NECK · LONG SLEEVE",
        desc: "เสื้อคอกลมแขนยาวกันแดดกันลมได้ดี เหมาะสำหรับงานกลางแจ้ง ทีมแคมป์ปิ้ง ชุดตาดีกา และทีมงานภาคสนาม พิมพ์ลายเต็มตัวถึงปลายแขน",
        style: "คอกลม / แขนยาว", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / รังผึ้ง (เลือกเนื้อผ้าได้)", size: "S – 4L (มีไซส์เด็ก 26–34\")",
        front: "images/rack/crew-long-front.webp", back: "images/rack/crew-long-back.webp", w: 620, h: 660 },
      { id: "vneck-short", title: "คอวี · แขนสั้น", cat: "VNECK", catLabel: "V-NECK · คอวี",
        desc: "ทรงคอวีช่วยเปิดช่วงคอให้ดูโปร่ง ระบายอากาศได้ดี ใส่แล้วดูเพรียวคล่องตัว เป็นทรงยอดนิยมสำหรับทีมฟุตบอลและเสื้อแข่งกีฬา",
        style: "คอวี / แขนสั้น", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / รังผึ้ง (เลือกเนื้อผ้าได้)", size: "S – 4L (มีไซส์เด็ก 26–34\")",
        front: "images/rack/vneck-short-front.webp", back: "images/rack/vneck-short-back.webp", w: 620, h: 660 },
      { id: "vneck-short-slope", title: "คอวี · แขนสั้นสโลป", cat: "VNECK", catLabel: "V-NECK · RAGLAN",
        desc: "ผสมผสานคอวีสปอร์ตเข้ากับไหล่สโลป (Raglan) ใส่สบายไม่รั้งหัวไหล่ เหมาะกับเสื้อแข่งที่ต้องการดีไซน์ไล่สีหรือแบ่งโทนแขนเด่นชัด",
        style: "คอวี / แขนสั้นสโลป", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / รังผึ้ง (เลือกเนื้อผ้าได้)", size: "S – 4L (มีไซส์เด็ก 26–34\")",
        front: "images/rack/vneck-short-slope-front.webp", back: "images/rack/vneck-short-slope-back.webp", w: 620, h: 660 },
      { id: "vneck-long", title: "คอวี · แขนยาว", cat: "VNECK", catLabel: "V-NECK · LONG SLEEVE",
        desc: "เสื้อคอวีแขนยาวสำหรับทีมผู้รักษาประตู ทีมออกทริป หรืองานกิจกรรมกลางแจ้ง ให้ความคล่องตัวพร้อมปกป้องแขนจากแสงแดด",
        style: "คอวี / แขนยาว", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / รังผึ้ง (เลือกเนื้อผ้าได้)", size: "S – 4L (มีไซส์เด็ก 26–34\")",
        front: "images/rack/vneck-long-front.webp", back: "images/rack/vneck-long-back.webp", w: 620, h: 660 },
      { id: "polo-short", title: "คอปก · แขนสั้น", cat: "POLO", catLabel: "POLO COLLAR · คอปก",
        desc: "เสื้อคอปกกระดุมสุภาพเรียบร้อย เหมาะสำหรับยูนิฟอร์มองค์กร ร้านค้า โรงเรียน และทีมงานที่ต้องการภาพลักษณ์เป็นทางการแต่ยังระบายอากาศดี",
        style: "คอปกติดกระดุม / แขนสั้น", fabric: "จุติไมโคร / ไมโครเรียบ / เม็ดข้าวโพด (เลือกเนื้อผ้าได้)", size: "SS – 4L (มีไซส์เด็ก 28–34\")",
        front: "images/rack/polo-short-front.webp", back: "images/rack/polo-short-back.webp", w: 620, h: 660 },
      { id: "polo-short-slope", title: "คอปก · แขนสั้นสโลป", cat: "POLO", catLabel: "POLO COLLAR · RAGLAN",
        desc: "เสื้อคอปกทรงไหล่สโลป ให้ลุคกึ่งทางการผสมความสปอร์ต เคลื่อนไหวช่วงไหล่สบายขึ้น เหมาะกับเสื้อทีมสต๊าฟและชุดกิจกรรมองค์กร",
        style: "คอปกติดกระดุม / แขนสั้นสโลป", fabric: "จุติไมโคร / ไมโครเรียบ / เม็ดข้าวโพด (เลือกเนื้อผ้าได้)", size: "SS – 4L (มีไซส์เด็ก 28–34\")",
        front: "images/rack/polo-short-slope-front.webp", back: "images/rack/polo-short-slope-back.webp", w: 620, h: 660 },
      { id: "vpolo-short", title: "คอปกวินเทจ · แขนสั้น", cat: "VPOLO", catLabel: "VINTAGE POLO · คอปกวินเทจ",
        desc: "คอปกเปิดทรงวีไม่มีกระดุม สไตล์เรโทรคลาสสิก ใส่ง่ายไม่ต้องกลัดกระดุม กำลังฮิตสำหรับเสื้อทีมฟุตบอล เสื้อรุ่น และงานออกแบบแนวสตรีท",
        style: "คอวีปกวินเทจ / แขนสั้น", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / ริ้วเงา (เลือกเนื้อผ้าได้)", size: "SS – 4L (มีไซส์เด็ก 28–34\")",
        front: "images/rack/vpolo-short-front.webp", back: "images/rack/vpolo-short-back.webp", w: 620, h: 660 },
      { id: "vpolo-short-slope", title: "คอปกวินเทจ · แขนสั้นสโลป", cat: "VPOLO", catLabel: "VINTAGE POLO · RAGLAN",
        desc: "คอวีปกวินเทจจับคู่ไหล่สโลป เพิ่มมิติช่วงบ่าและแขนเสื้อให้ดูมีสไตล์โดดเด่นแบบเสื้อบอลยุคคลาสสิก พิมพ์ลายได้ไร้รอยต่อ",
        style: "คอวีปกวินเทจ / แขนสั้นสโลป", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / ริ้วเงา (เลือกเนื้อผ้าได้)", size: "SS – 4L (มีไซส์เด็ก 28–34\")",
        front: "images/rack/vpolo-short-slope-front.webp", back: "images/rack/vpolo-short-slope-back.webp", w: 620, h: 660 },
      { id: "vpolo-long-slope", title: "คอปกวินเทจ · แขนยาวสโลป", cat: "VPOLO", catLabel: "VINTAGE POLO · LONG SLEEVE",
        desc: "ทรงเรโทรแขนยาวไหล่สโลป คอวีปกไม่ติดกระดุม ใส่เท่มีเอกลักษณ์ เหมาะกับเสื้อทีมวัฒนธรรม เสื้อชุมชน และคอลเลกชันพิเศษ",
        style: "คอวีปกวินเทจ / แขนยาวสโลป", fabric: "ไมโครเรียบ / เม็ดข้าวสาร / ริ้วเงา (เลือกเนื้อผ้าได้)", size: "SS – 4L (มีไซส์เด็ก 28–34\")",
        front: "images/rack/vpolo-long-slope-front.webp", back: "images/rack/vpolo-long-slope-back.webp", w: 620, h: 660 },
      { id: "mandarin-long", title: "คอจีน · แขนยาว", cat: "MANDARIN", catLabel: "MANDARIN COLLAR · คอจีน",
        desc: "เสื้อคอตั้งทรงคอจีนผ่าหน้าติดกระดุม ดูสุภาพมีเอกลักษณ์สไตล์มลายู-ร่วมสมัย เหมาะสำหรับชุดองค์กร ชมรม ชุดตาดีกา และงานพิธีการ (ไม่มีแขนสโลป)",
        style: "คอจีน / แขนยาว (มีแบบแขนสั้นด้วย)", fabric: "จุติไมโคร / ไมโครเรียบ / ลูกกอล์ฟ (เลือกเนื้อผ้าได้)", size: "SS – 4L (มีไซส์เด็ก 28–34\")",
        front: "images/rack/mandarin-long-front.webp", back: "images/rack/mandarin-long-back.webp", w: 620, h: 660 },
      { id: "muslimah", title: "ทรงมุสลีมะห์", cat: "MUSLIMAH", catLabel: "MUSLIMAH · แขนยาว",
        desc: "แพทเทิร์นสุภาพสตรีมุสลิมโดยเฉพาะ ชายเสื้อยาวคลุมสะโพก (ยาว 32–34 นิ้ว) ทรงบานพลิ้วไม่รัดรูป มาพร้อมแขนยาวเต็มตัว (ไม่มีแขนสั้น/สโลป)",
        style: "ทรงมุสลีมะห์ (คอวี / แขนยาว / ชายยาว)", fabric: "ไมโครเรียบ / เม็ดข้าวสาร (เบาสบาย ไม่แนบตัว)", size: "S – 5L (ความยาว 32–34\")",
        front: "images/rack/muslimah-front.webp", back: "images/rack/muslimah-back.webp", w: 620, h: 920 }
    ];

    var allBtn = document.querySelector('#rackFilters button[data-filter="ALL"]');
    if (allBtn) allBtn.textContent = "ทั้งหมด (" + RACK_ITEMS.length + ")";

    var box = $("rackBox"), vp = $("rackViewport"), shirtsEl = $("rackShirts"), dotsEl = $("rackDots");
    var railBar = $("rackRailBar"), railHi = $("rackRailHighlight"), railL = $("rackRailLeft"), railR = $("rackRailRight");
    if (!box || !vp || !shirtsEl) return;

    var curFilter = "ALL", items = RACK_ITEMS.slice(), active = 0, isDetail = false, wheelLock = false, didSwipe = false;
    var exiting = new Set(), wrapTimers = [];

    function pad2(n) { return n < 10 ? "0" + n : "" + n; }
    function clearTimers() { wrapTimers.forEach(clearTimeout); wrapTimers = []; exiting.clear(); }

    function metrics() {
      var rect = vp.getBoundingClientRect(), vw = rect.width || 640, vh = rect.height || 590, mob = window.innerWidth <= 900;
      var cw = mob ? 248 : 365, ch = cw * (STD_H / CANVAS_W), hx = cw * 0.5, hy = cw * (HOOK_Y_PX / CANVAS_W);
      var sx = mob ? vw * 0.34 : vw * 0.29, sy = (mob ? 16 : 32) + hy;
      var ex = vw * (mob ? 0.95 : 0.96), ey = sy + (mob ? 46 : 74);
      return { vw: vw, vh: vh, mob: mob, cw: cw, ch: ch, hx: hx, hy: hy, sx: sx, sy: sy, ex: ex, ey: ey };
    }
    function cardHeight(item, m) {
      return m.cw * ((item && item.h ? item.h : STD_H) / (item && item.w ? item.w : CANVAS_W));
    }

    function applySlot(card, offset, total, m) {
      if (offset === 0) {
        card.style.transform = "translate3d(" + (m.sx - m.hx) + "px," + (m.sy - m.hy) + "px,0) scale(1) rotateY(0deg)";
        card.style.opacity = "1"; card.style.filter = "brightness(1)"; card.style.zIndex = "30"; card.style.pointerEvents = "auto";
      } else {
        var vis = Math.min(VISIBLE_SLOTS, Math.max(1, total - 1));
        var step = Math.min(offset / Math.max(4.6, vis + 0.4), 1);
        var eased = 1 - Math.pow(1 - step, 1.32), t = 0.24 + eased * 0.70;
        var ax = m.sx + (m.ex - m.sx) * t, ay = m.sy + (m.ey - m.sy) * t;
        var sc = Math.max(0.46, 0.80 - (offset - 1) * 0.068), br = Math.max(0.76, 0.96 - (offset - 1) * 0.045);
        card.style.transform = "translate3d(" + (ax - m.hx) + "px," + (ay - m.hy) + "px,0) scale(" + sc + ") rotateY(-28deg)";
        card.style.opacity = offset > VISIBLE_SLOTS ? "0" : "1"; card.style.filter = "brightness(" + br + ")";
        card.style.zIndex = String(25 - offset); card.style.pointerEvents = offset > VISIBLE_SLOTS ? "none" : "auto";
      }
    }

    function applyLeftExit(card, m) {
      card.style.transform = "translate3d(" + (m.sx - m.hx - 220) + "px," + (m.sy - m.hy - 10) + "px,0) scale(1.06) rotateY(10deg)";
      card.style.opacity = "0"; card.style.filter = "brightness(1)"; card.style.zIndex = "35"; card.style.pointerEvents = "none";
    }

    function layout() {
      var m = metrics();
      if (m.vw < 40) return;
      shirtsEl.style.setProperty("--hook-y", m.hy.toFixed(2) + "px");
      var slope = (m.ey - m.sy) / Math.max(1, m.ex - m.sx), ext = m.mob ? 38 : 64;
      var lx1 = m.sx - ext, ly1 = m.sy - ext * slope;
      railBar.setAttribute("x1", lx1); railBar.setAttribute("y1", ly1); railBar.setAttribute("x2", m.ex); railBar.setAttribute("y2", m.ey);
      railHi.setAttribute("x1", lx1); railHi.setAttribute("y1", ly1 - 2); railHi.setAttribute("x2", m.ex); railHi.setAttribute("y2", m.ey - 2);
      railL.setAttribute("cx", lx1); railL.setAttribute("cy", ly1); railR.setAttribute("cx", m.ex); railR.setAttribute("cy", m.ey);

      var cards = shirtsEl.querySelectorAll(".rack-card"), total = cards.length;
      cards.forEach(function (card, idx) {
        var off = (idx - active + total) % total;
        var ch = cardHeight(items[idx], m);
        card.style.width = m.cw + "px"; card.style.height = ch.toFixed(1) + "px";
        card.classList.toggle("is-active", off === 0);
        if (isDetail) {
          if (off === 0) {
            var availH = m.vh - (m.mob ? 74 : 84);
            var ds = Math.min(m.mob ? 0.98 : 1.06, availH / ch);
            var visH = ch * ds, targetTop = Math.max(m.mob ? 10 : 12, (availH - visH) * 0.48);
            var cy = targetTop - m.hy * (1 - ds), cx = m.vw * 0.50 - m.hx;
            card.style.transform = "translate3d(" + cx + "px," + cy + "px,0) scale(" + ds + ")";
            card.style.opacity = "1"; card.style.filter = "brightness(1)"; card.style.zIndex = "50"; card.style.pointerEvents = "auto";
          } else {
            card.style.transform = "translate3d(" + (m.vw * 0.9) + "px," + (m.sy + 30) + "px,0) scale(.6)";
            card.style.opacity = "0"; card.style.zIndex = "1"; card.style.pointerEvents = "none";
          }
          return;
        }
        if (exiting.has(idx)) { applyLeftExit(card, m); return; }
        applySlot(card, off, total, m);
      });
      dotsEl.querySelectorAll(".rack-dot").forEach(function (d, i) { d.classList.toggle("on", i === active); });
    }
    rackLayout = layout;

    function updateInfo(animate) {
      var item = items[active]; if (!item) return;
      var total = items.length, str = pad2(active + 1) + " / " + pad2(total);
      $("rackMetaIdx").textContent = str; $("rackMetaCat").textContent = item.catLabel;
      $("rackTitle").textContent = item.title; $("rackDesc").textContent = item.desc;
      $("rackStyle").textContent = item.style; $("rackFabric").textContent = item.fabric;
      $("rackSize").textContent = item.size;
      $("rackCount").textContent = str;
      $("rackPrevBtn").disabled = total <= 1; $("rackNextBtn").disabled = total <= 1;

      $("rackDetailCat").textContent = item.catLabel; $("rackDetailTitle").textContent = item.title;
      $("rackDetailDesc").textContent = item.desc; $("rackDetailFabric").textContent = item.fabric;
      $("rackThumbFrontImg").src = safeUrl(item.front); $("rackThumbBackImg").src = safeUrl(item.back);

      if (animate) {
        var panel = $("rackInfo");
        panel.classList.remove("rack-swap"); void panel.offsetWidth; panel.classList.add("rack-swap");
      }
    }

    function teleportBack(idx) {
      var cards = shirtsEl.querySelectorAll(".rack-card"), card = cards[idx], total = cards.length;
      if (!card || isDetail) return;
      var m = metrics(), off = (idx - active + total) % total;
      card.style.transition = "none"; applySlot(card, off, total, m); card.style.opacity = "0";
      void card.offsetWidth; card.style.transition = "";
      if (off <= VISIBLE_SLOTS) card.style.opacity = "1";
    }

    function stepBy(dir) {
      var total = items.length; if (total <= 1) return;
      clearTimers();
      var cards = shirtsEl.querySelectorAll(".rack-card"), m = metrics(), prev = active, next = (active + dir + total) % total;
      if (dir > 0) {
        exiting.add(prev); active = next; layout(); updateInfo(true);
        wrapTimers.push(setTimeout(function () { exiting.delete(prev); teleportBack(prev); }, 420));
      } else {
        var inc = cards[next];
        if (inc) { inc.style.transition = "none"; applyLeftExit(inc, m); void inc.offsetWidth; inc.style.transition = ""; }
        active = next; layout(); updateInfo(true);
      }
    }

    function goTo(target) {
      var total = items.length; if (total <= 1) return;
      var norm = ((target % total) + total) % total; if (norm === active) return;
      var fwd = (norm - active + total) % total;
      if (fwd === 1) { stepBy(1); return; }
      if (fwd === total - 1) { stepBy(-1); return; }
      clearTimers();
      var wrapped = [];
      for (var i = 0; i < total; i++) { if (((i - active + total) % total) < fwd) { exiting.add(i); wrapped.push(i); } }
      active = norm; layout(); updateInfo(true);
      wrapTimers.push(setTimeout(function () { wrapped.forEach(function (i) { exiting.delete(i); teleportBack(i); }); }, 420));
    }

    function setSide(side) {
      var item = items[active], img = shirtsEl.querySelector('.rack-card[data-index="' + active + '"] .rack-img');
      if (img && item) {
        img.style.opacity = ".25";
        setTimeout(function () { img.src = safeUrl(side === "back" ? item.back : item.front); img.style.opacity = "1"; }, 110);
      }
      document.querySelectorAll("#rackToggle button").forEach(function (b) { b.classList.toggle("on", b.dataset.side === side); });
      $("rackThumbFront").classList.toggle("on", side === "front");
      $("rackThumbBack").classList.toggle("on", side === "back");
    }

    function enterDetail() {
      clearTimers(); isDetail = true; box.classList.add("detail-mode"); setSide("front"); layout();
    }
    function exitDetail() {
      if (!isDetail) return;
      var item = items[active], img = shirtsEl.querySelector('.rack-card[data-index="' + active + '"] .rack-img');
      if (img && item) img.src = safeUrl(item.front);
      isDetail = false; box.classList.remove("detail-mode"); layout();
    }

    function build() {
      clearTimers(); shirtsEl.textContent = ""; dotsEl.textContent = "";
      items.forEach(function (item, idx) {
        var c = document.createElement("div");
        c.className = "rack-card"; c.dataset.index = idx;
        var inner = document.createElement("div");
        inner.className = "rack-inner";
        var img = document.createElement("img");
        img.className = "rack-img";
        img.src = safeUrl(item.front);
        img.alt = String(item.title || "");
        img.draggable = false;
        inner.appendChild(img);
        c.appendChild(inner);
        c.addEventListener("click", function () { if (didSwipe || isDetail) return; if (idx === active) enterDetail(); else goTo(idx); });
        shirtsEl.appendChild(c);

        var d = document.createElement("button");
        d.type = "button"; d.className = "rack-dot"; d.setAttribute("aria-label", "เลือก " + item.title);
        d.addEventListener("click", function () { if (isDetail) exitDetail(); goTo(idx); });
        dotsEl.appendChild(d);
      });
      layout(); updateInfo(false);
    }

    $("rackPrevBtn").addEventListener("click", function () { stepBy(-1); });
    $("rackNextBtn").addEventListener("click", function () { stepBy(1); });
    $("rackDetailBtn").addEventListener("click", enterDetail);
    $("rackBackBtn").addEventListener("click", exitDetail);
    $("rackQuoteBtn").addEventListener("click", function () { exitDetail(); });
    document.querySelectorAll("#rackToggle button, .rack-thumb").forEach(function (el) {
      el.addEventListener("click", function () { setSide(el.dataset.side); });
    });
    document.querySelectorAll("#rackFilters button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.dataset.filter; if (f === curFilter) return;
        curFilter = f;
        document.querySelectorAll("#rackFilters button").forEach(function (b) { b.classList.toggle("on", b === btn); });
        exitDetail();
        items = f === "ALL" ? RACK_ITEMS.slice() : RACK_ITEMS.filter(function (p) { return p.cat === f; });
        active = 0; build();
      });
    });

    /* เลื่อนซ้าย-ขวาเฉพาะบนราว (ไม่แย่ง scroll แนวตั้งของหน้าเว็บ) */
    vp.addEventListener("wheel", function (e) {
      if (isDetail || wheelLock) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 14) {
        e.preventDefault(); wheelLock = true;
        stepBy(e.deltaX > 0 ? 1 : -1);
        setTimeout(function () { wheelLock = false; }, 360);
      }
    }, { passive: false });

    $("rackNav").addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    vp.addEventListener("dragstart", function (e) { e.preventDefault(); });

    var pStartX = null;
    vp.addEventListener("pointerdown", function (e) {
      if (isDetail || e.target.closest("button")) return;
      if (e.pointerType === "mouse") e.preventDefault();
      pStartX = e.clientX;
    });
    vp.addEventListener("pointerup", function (e) {
      if (pStartX === null || isDetail) return;
      var dx = e.clientX - pStartX; pStartX = null;
      if (Math.abs(dx) > 40) {
        if (window.getSelection) window.getSelection().removeAllRanges();
        didSwipe = true; setTimeout(function () { didSwipe = false; }, 60);
        stepBy(dx < 0 ? 1 : -1);
      }
    });
    vp.addEventListener("pointercancel", function () { pStartX = null; });

    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { exitDetail(); return; }
      if (isDetail) {
        if (e.key === "ArrowRight") { e.preventDefault(); setSide("back"); }
        if (e.key === "ArrowLeft") { e.preventDefault(); setSide("front"); }
        return;
      }
      if (e.key === "ArrowRight") { e.preventDefault(); stepBy(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepBy(-1); }
      else if (e.key === "Enter" && e.target === box) { e.preventDefault(); enterDetail(); }
    });

    if ("ResizeObserver" in window) { new ResizeObserver(layout).observe(vp); }
    else { addEventListener("resize", layout); }

    build();
  })();

  /* --- ฟีเจอร์คำนวณราคาเบื้องต้น (#calculator) --- */
  (function () {
    if (!window.IdeaSportPricing || !$("calcStyleGrid")) return;
    var P = window.IdeaSportPricing, CFG = P.PRICING_CONFIG;
    var MAX_QTY = CFG.MAX_QTY || 9999;

    $("calcLineLink").href = safeUrl(CFG.LINE_URL);
    $("calcFbLink").href = safeUrl(CFG.FB_PAGE);
    $("calcTelLink").href = safeUrl("tel:" + String(CFG.PHONE).replace(/\s+/g, ""), true);
    $("calcTelLink").textContent = CFG.PHONE;
    $("calcLineIdLabel").textContent = CFG.LINE_ID;
    $("calcLongSleeveBadge").textContent = "+" + CFG.LONG_SLEEVE_EXTRA + " บ.";

    if (P.hasNumericPocketPrice(CFG)) {
      $("calcPocketDesc").textContent = "บวกเพิ่มตัวละ " + P.formatNumber(CFG.POCKET_EXTRA) + " บาท (คำนวณรวมในยอดทันที)";
      $("calcPocketBadge").textContent = "+" + P.formatNumber(CFG.POCKET_EXTRA) + "/ตัว";
    } else {
      $("calcPocketDesc").textContent = "มีค่าใช้จ่ายเพิ่มเติม (รอยืนยันราคาจากร้าน)";
      $("calcPocketBadge").textContent = "รอยืนยันราคา";
    }

    var state = { selectedStyleId: CFG.STYLES[0].id, sleeve: "short", hasPocket: false, items: [] };
    var lastQuote = P.calculateQuote([], CFG), lastJpegDataUrl = "", lastJpegFilename = "ideasport-quote.jpg", toastTimer = null;

    function showToast(msg, showPreview) {
      $("calcToastMsg").textContent = msg;
      $("calcToastPreviewBtn").hidden = !showPreview;
      $("calcToast").classList.add("on");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { $("calcToast").classList.remove("on"); }, showPreview ? 5000 : 2600);
    }

    function syncSleeveButtons() {
      var btns = $("calcSleeveRow").querySelectorAll(".calc-seg-btn");
      for (var i = 0; i < btns.length; i++) {
        var isOn = btns[i].dataset.sleeve === state.sleeve;
        btns[i].classList.toggle("on", isOn);
        btns[i].setAttribute("aria-checked", isOn ? "true" : "false");
      }
    }

    function renderStyleGrid() {
      $("calcStyleGrid").innerHTML = CFG.STYLES.map(function (st) {
        var minPrice = st.prices[st.prices.length - 1], isOn = st.id === state.selectedStyleId;
        return '<button type="button" class="calc-style-opt' + (isOn ? " on" : "") + '" data-style="' + esc(st.id) + '" role="radio" aria-checked="' + (isOn ? "true" : "false") + '"><span class="st-name">' + esc(st.name) + '</span><span class="st-price">เริ่มต้น ' + esc(P.formatNumber(minPrice)) + " บ.</span></button>";
      }).join("");
      var styleObj = P.getStyleById(state.selectedStyleId, CFG);
      var hasOption = styleObj && styleObj.hasSleeveOption, hasSlope = styleObj && styleObj.hasSlopeOption;
      $("calcSleeveRow").hidden = !hasOption; $("calcSleeveLocked").hidden = hasOption; $("calcSleeveHint").hidden = !hasOption;
      if (hasOption) {
        $("calcShortSleeveText").textContent = hasSlope ? "แขนสั้น/สโลป" : "แขนสั้น";
        $("calcLongSleeveText").textContent = hasSlope ? "แขนยาว/สโลป" : "แขนยาว";
        $("calcSleeveHint").textContent = (hasSlope ? "แขนยาว/สโลป +" : "แขนยาว +") + CFG.LONG_SLEEVE_EXTRA + " บาท/ตัว";
      }
      if (!hasOption) { state.sleeve = "fixed"; } else if (state.sleeve === "fixed") { state.sleeve = "short"; }
      syncSleeveButtons();
    }

    $("calcStyleGrid").addEventListener("click", function (e) {
      var btn = e.target.closest(".calc-style-opt"); if (!btn) return;
      state.selectedStyleId = btn.dataset.style; renderStyleGrid();
    });
    $("calcSleeveRow").addEventListener("click", function (e) {
      var btn = e.target.closest(".calc-seg-btn"); if (!btn) return;
      state.sleeve = btn.dataset.sleeve; syncSleeveButtons();
    });
    $("calcPocketCheck").addEventListener("change", function () {
      state.hasPocket = $("calcPocketCheck").checked;
      $("calcPocketWrap").classList.toggle("on", state.hasPocket);
    });

    function readQtyInput() {
      var v = parseInt($("calcQtyInput").value, 10);
      return isFinite(v) && v > 0 ? Math.min(MAX_QTY, v) : 1;
    }
    $("calcQtyMinus").addEventListener("click", function () { $("calcQtyInput").value = Math.max(1, readQtyInput() - 1); });
    $("calcQtyPlus").addEventListener("click", function () { $("calcQtyInput").value = Math.min(MAX_QTY, readQtyInput() + 1); });
    $("calcQtyClear").addEventListener("click", function () { $("calcQtyInput").value = ""; $("calcQtyInput").focus(); });
    document.querySelectorAll(".calc-quick-qty button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var delta = parseInt(btn.dataset.add, 10) || 0;
        var raw = $("calcQtyInput").value.trim(), cur = raw === "" ? 0 : (parseInt(raw, 10) || 0);
        $("calcQtyInput").value = Math.min(MAX_QTY, cur <= 1 ? delta : cur + delta);
      });
    });

    function loadSample() {
      state.items = CFG.SAMPLE_ITEMS.map(function (it) { return { styleId: it.styleId, sleeve: it.sleeve, hasPocket: it.hasPocket, qty: it.qty }; });
      renderAll(); showToast("โหลดตัวอย่าง 33 ตัวเรียบร้อย ✓");
    }
    $("calcAddBtn").addEventListener("click", function () {
      state.items = P.addOrMergeItem(state.items, { styleId: state.selectedStyleId, sleeve: state.sleeve, hasPocket: state.hasPocket, qty: readQtyInput() }, CFG);
      $("calcQtyInput").value = 1; renderAll(); showToast("เพิ่มรายการแล้ว ✓");
    });
    $("calcSampleBtn").addEventListener("click", loadSample);
    $("calcClearBtn").addEventListener("click", function () { state.items = []; renderAll(); });

    function renderAll() {
      lastQuote = P.calculateQuote(state.items, CFG);
      var q = lastQuote, hasItems = q.lines.length > 0;
      $("calcClearBtn").hidden = !hasItems;
      $("calcListCount").textContent = hasItems ? "(" + q.lines.length + " รายการ)" : "";

      if (!hasItems) {
        $("calcItemsContainer").innerHTML = '<div class="calc-empty"><p>ยังไม่มีรายการเสื้อที่เลือก<br>เลือกแบบเสื้อด้านบนแล้วกด <b>เพิ่มลงรายการ</b></p><button type="button" class="btn o calc-sm" id="calcEmptySampleBtn">ลองใส่ตัวอย่าง 33 ตัว</button></div>';
        var es = $("calcEmptySampleBtn"); if (es) es.addEventListener("click", loadSample);
      } else {
        $("calcItemsContainer").innerHTML = '<div class="calc-item-list">' + q.lines.map(function (line, idx) {
          var tags = [];
          if (line.hasSleeveOption) {
            tags.push(line.sleeve === "long" ? '<span class="calc-tag hi">' + esc(line.sleeveLabel) + " +" + esc(CFG.LONG_SLEEVE_EXTRA) + " บ.</span>" : '<span class="calc-tag">' + esc(line.sleeveLabel) + "</span>");
          } else { tags.push('<span class="calc-tag">ทรงมุสลีมะห์ (แขนยาว)</span>'); }
          if (line.hasPocket) {
            tags.push(line.pocketUnpriced ? '<span class="calc-tag warn">เพิ่มกระเป๋า (รอยืนยันราคา)</span>' : '<span class="calc-tag hi">เพิ่มกระเป๋า +' + esc(P.formatNumber(line.pocketExtra)) + " บ.</span>");
          }
          var bp = [P.formatNumber(line.basePrice)];
          if (line.sleeveExtra > 0) bp.push("+" + P.formatNumber(line.sleeveExtra));
          if (line.pocketExtra > 0) bp.push("+" + P.formatNumber(line.pocketExtra));
          var unitText = bp.length > 1 ? bp.join(" ") + " = " + P.formatNumber(line.unitPrice) + " บ./ตัว (เรท " + q.tier + " ตัว)" : P.formatNumber(line.unitPrice) + " บ./ตัว (เรท " + q.tier + " ตัว)";
          return '<div class="calc-item-row" data-idx="' + idx + '"><div class="calc-item-info"><div class="calc-item-name">' + esc(line.styleName) + '</div><div class="calc-item-tags">' + tags.join("") + '</div><div class="calc-item-unit">' + esc(unitText) + '</div></div><div class="calc-item-controls"><div class="calc-mini-stepper"><button type="button" data-act="dec" aria-label="ลดจำนวน">−</button><input type="number" min="1" max="' + MAX_QTY + '" value="' + Number(line.qty) + '" data-act="input" inputmode="numeric" aria-label="จำนวน ' + esc(line.styleName) + '"><button type="button" data-act="inc" aria-label="เพิ่มจำนวน">+</button></div><div class="calc-item-sub">' + esc(P.formatNumber(line.lineTotal)) + ' บ.</div><button type="button" class="calc-btn-del" data-act="del" aria-label="ลบรายการ">×</button></div></div>';
        }).join("") + "</div>";
      }

      $("calcSumTotalQty").textContent = P.formatNumber(q.totalQty) + " ตัว";
      $("calcSumTier").textContent = hasItems ? "เรท " + q.tier + " ตัว" : "—";
      $("calcBelowMinAlert").hidden = !q.belowMin;
      $("calcSumGrandTotal").textContent = P.formatNumber(q.grandTotal);
      $("calcSumLines").innerHTML = hasItems ? q.lines.map(function (line) {
        var ex = line.pocketUnpriced ? " · กระเป๋ารอยืนยันราคา" : "";
        return '<div class="calc-sum-line"><span class="sl-name">' + esc(line.label) + '<span class="sl-meta">' + esc(P.formatNumber(line.qty)) + " ตัว × " + esc(P.formatNumber(line.unitPrice)) + " บ." + esc(ex) + '</span></span><span class="sl-val">' + esc(P.formatNumber(line.lineTotal)) + " บ.</span></div>";
      }).join("") : '<div class="calc-sum-empty">ยังไม่มีรายการเสื้อ — เลือกแบบเสื้อด้านซ้ายเพื่อเริ่มคำนวณ</div>';

      if (q.hasUnpricedPocket) {
        $("calcPocketNote").hidden = false;
        $("calcPocketNote").textContent = "* ยอดรวมยังไม่รวมค่าเพิ่มกระเป๋า (" + P.formatNumber(q.totalPocketQty) + " ตัว) กรุณาสอบถามราคากับทางร้าน";
      } else { $("calcPocketNote").hidden = true; }
      $("calcJpegBtn").disabled = !hasItems; $("calcCopyBtn").disabled = !hasItems;
    }

    $("calcItemsContainer").addEventListener("click", function (e) {
      var row = e.target.closest(".calc-item-row"); if (!row) return;
      var idx = parseInt(row.dataset.idx, 10), act = e.target.dataset.act;
      if (!act || isNaN(idx) || !state.items[idx]) return;
      if (act === "dec") { if (state.items[idx].qty > 1) state.items[idx].qty -= 1; else state.items.splice(idx, 1); renderAll(); }
      else if (act === "inc") { state.items[idx].qty = Math.min(MAX_QTY, state.items[idx].qty + 1); renderAll(); }
      else if (act === "del") { state.items.splice(idx, 1); renderAll(); }
    });
    $("calcItemsContainer").addEventListener("change", function (e) {
      if (e.target.dataset.act !== "input") return;
      var row = e.target.closest(".calc-item-row"); if (!row) return;
      var idx = parseInt(row.dataset.idx, 10);
      if (isNaN(idx) || !state.items[idx]) return;
      var v = parseInt(e.target.value, 10);
      if (!isFinite(v) || v < 1) { e.target.value = state.items[idx].qty; return; }
      state.items[idx].qty = Math.min(MAX_QTY, v); renderAll();
    });

    function copyFallback(text) {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.focus(); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); return ok;
    }
    $("calcCopyBtn").addEventListener("click", function () {
      var text = P.formatSummaryText(lastQuote, CFG); if (!text) return;
      function done() {
        $("calcCopyBtnText").textContent = "คัดลอกแล้ว ✓";
        showToast("คัดลอกสรุปรายการเรียบร้อย นำไปวางในแชทได้เลย");
        setTimeout(function () { $("calcCopyBtnText").textContent = "คัดลอกสรุป"; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, function () { if (copyFallback(text)) done(); }); }
      else if (copyFallback(text)) { done(); }
    });

    function fmtThaiDate(d) {
      var m = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
      return d.getDate() + " " + m[d.getMonth()] + " " + (d.getFullYear() + 543);
    }
    function fmtDateSlug(d) {
      return "" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    }
    function rrect(ctx, x, y, w, h, r) {
      var rad = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath();
    }
    function wrapTxt(ctx, text, maxW) {
      var chars = Array.from(String(text || "")), lines = [], cur = "";
      for (var i = 0; i < chars.length; i++) {
        var t = cur + chars[i];
        if (ctx.measureText(t).width > maxW && cur.length > 0) { lines.push(cur); cur = chars[i]; } else { cur = t; }
      }
      if (cur) lines.push(cur); return lines.length ? lines : [""];
    }
    function drawMark(ctx, cx, cy, sz) {
      ctx.save(); ctx.translate(cx, cy); rrect(ctx, -sz / 2, -sz / 2, sz, sz, sz * 0.24); ctx.fillStyle = "#90AD2E"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-sz * 0.28, -sz * 0.22); ctx.lineTo(0, sz * 0.28); ctx.lineTo(sz * 0.28, -sz * 0.22);
      ctx.lineTo(sz * 0.13, -sz * 0.22); ctx.lineTo(0, sz * 0.04); ctx.lineTo(-sz * 0.13, -sz * 0.22); ctx.closePath();
      ctx.fillStyle = "#123F1B"; ctx.fill();
      ctx.beginPath(); ctx.arc(0, -sz * 0.22, sz * 0.09, 0, Math.PI * 2); ctx.fillStyle = "#E8EDD6"; ctx.fill(); ctx.restore();
    }
    function renderJpeg(quote) {
      var now = new Date(), W = 1080, PAD = 56, CW = W - PAD * 2, F = 'Prompt, "Noto Sans Thai", system-ui, sans-serif';
      var pc = document.createElement("canvas").getContext("2d"); pc.font = "600 26px " + F;
      var rows = quote.lines.map(function (line, idx) {
        var tl = wrapTxt(pc, (idx + 1) + ". " + line.label, 520);
        var sub = line.pocketUnpriced ? "หมายเหตุ: เพิ่มกระเป๋า (รอยืนยันราคาจากร้าน)" : "";
        return { line: line, tl: tl, sub: sub, h: Math.max(82, 34 + tl.length * 34 + (sub ? 28 : 0)) };
      });
      var headerH = 210, metaH = 110, warnH = quote.belowMin ? 94 : 0, thH = 58;
      var tbH = rows.reduce(function (a, r) { return a + r.h; }, 0), totH = 124;
      var notesH = (quote.hasUnpricedPocket ? 78 : 0) + 118, footH = 148;
      var H = headerH + 34 + metaH + (warnH ? warnH + 20 : 0) + 26 + thH + tbH + 30 + totH + 24 + notesH + 28 + footH;

      var c = document.createElement("canvas"); c.width = W; c.height = H; var ctx = c.getContext("2d");
      ctx.fillStyle = "#E8EDD6"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#123F1B"; ctx.fillRect(0, 0, W, headerH);
      ctx.fillStyle = "rgba(189,211,167,0.09)"; ctx.beginPath(); ctx.arc(W - 60, 40, 180, 0, Math.PI * 2); ctx.fill();
      drawMark(ctx, PAD + 44, 102, 86);
      ctx.fillStyle = "#E8EDD6"; ctx.font = '700 40px "Zen Antique", ' + F; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillText(CFG.SHOP_NAME, PAD + 108, 96);
      ctx.fillStyle = "#BDD3A7"; ctx.font = "500 24px " + F; ctx.fillText("ใบประเมินราคาเบื้องต้น · เสื้อพิมพ์ลาย Sublimation", PAD + 108, 138);
      ctx.fillStyle = "#90AD2E"; ctx.font = "500 22px " + F; ctx.textAlign = "right"; ctx.fillText("วันที่ " + fmtThaiDate(now), W - PAD, 96);
      ctx.fillStyle = "#cfd9bd"; ctx.font = "400 20px " + F; ctx.fillText("ออกแบบฟรีเมื่อสั่ง 10 ตัวขึ้นไป", W - PAD, 134);
      ctx.fillStyle = "#90AD2E"; ctx.fillRect(0, headerH - 6, W, 6);

      var y = headerH + 34, hw = (CW - 20) / 2;
      rrect(ctx, PAD, y, hw, metaH, 20); ctx.fillStyle = "#F6F8EC"; ctx.fill(); ctx.strokeStyle = "#cbd6b0"; ctx.lineWidth = 2; ctx.stroke();
      ctx.textAlign = "left"; ctx.fillStyle = "#4f6552"; ctx.font = "500 21px " + F; ctx.fillText("จำนวนเสื้อรวมทั้งออเดอร์", PAD + 26, y + 40);
      ctx.fillStyle = "#123F1B"; ctx.font = "700 36px " + F; ctx.fillText(P.formatNumber(quote.totalQty) + " ตัว", PAD + 26, y + 86);

      var rx = PAD + hw + 20;
      rrect(ctx, rx, y, hw, metaH, 20); ctx.fillStyle = "#F6F8EC"; ctx.fill(); ctx.strokeStyle = "#90AD2E"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#4f6552"; ctx.font = "500 21px " + F; ctx.fillText("เรทราคาที่ใช้คำนวณ", rx + 26, y + 40);
      ctx.fillStyle = "#3f5a12"; ctx.font = "700 36px " + F; ctx.fillText("เรท " + quote.tier + " ตัว", rx + 26, y + 86);
      y += metaH;

      if (quote.belowMin) {
        y += 20; rrect(ctx, PAD, y, CW, warnH, 18); ctx.fillStyle = "#FFF6DB"; ctx.fill(); ctx.strokeStyle = "#E5B94C"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#6E4B00"; ctx.font = "600 22px " + F; ctx.fillText("หมายเหตุ: สั่งไม่ถึง 10 ตัว อาจมีค่าออกแบบหรือราคาเพิ่มเติม กรุณาสอบถามร้าน", PAD + 24, y + 40);
        ctx.font = "400 20px " + F; ctx.fillText("(ระบบคำนวณยอดเบื้องต้นโดยอ้างอิงจากเรทราคา 10 ตัว)", PAD + 24, y + 72); y += warnH;
      }
      y += 26;

      var tAllH = thH + tbH;
      rrect(ctx, PAD, y, CW, tAllH, 20); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = "#cbd6b0"; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); rrect(ctx, PAD, y, CW, tAllH, 20); ctx.clip(); ctx.fillStyle = "#123F1B"; ctx.fillRect(PAD, y, CW, thH); ctx.restore();

      var cx1 = PAD + 24, cx2 = PAD + 625, cx3 = PAD + 780, cx4 = W - PAD - 24;
      ctx.fillStyle = "#E8EDD6"; ctx.font = "600 22px " + F;
      ctx.textAlign = "left"; ctx.fillText("รายการเสื้อ", cx1, y + 37);
      ctx.textAlign = "center"; ctx.fillText("จำนวน", cx2, y + 37);
      ctx.textAlign = "right"; ctx.fillText("ราคา/ตัว", cx3, y + 37); ctx.fillText("รวม (บาท)", cx4, y + 37);

      var ry = y + thH;
      rows.forEach(function (item, idx) {
        if (idx % 2 === 1) { ctx.fillStyle = "#F8FAF2"; ctx.fillRect(PAD + 1, ry, CW - 2, item.h); }
        if (idx > 0) { ctx.strokeStyle = "#e3ead0"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(PAD + 16, ry); ctx.lineTo(W - PAD - 16, ry); ctx.stroke(); }
        ctx.textAlign = "left"; ctx.fillStyle = "#123F1B"; ctx.font = "600 25px " + F;
        item.tl.forEach(function (t, li) { ctx.fillText(t, cx1, ry + 42 + li * 34); });
        if (item.sub) { ctx.fillStyle = "#8a5a00"; ctx.font = "500 19px " + F; ctx.fillText(item.sub, cx1 + 24, ry + 42 + item.tl.length * 34); }
        var my = ry + Math.min(48, item.h / 2 + 8);
        ctx.textAlign = "center"; ctx.fillStyle = "#123F1B"; ctx.font = "600 25px " + F; ctx.fillText(P.formatNumber(item.line.qty) + " ตัว", cx2, my);
        ctx.textAlign = "right"; ctx.fillStyle = "#4f6552"; ctx.font = "500 24px " + F; ctx.fillText(P.formatNumber(item.line.unitPrice), cx3, my);
        ctx.fillStyle = "#123F1B"; ctx.font = "700 26px " + F; ctx.fillText(P.formatNumber(item.line.lineTotal), cx4, my);
        ry += item.h;
      });

      y += tAllH + 30;
      rrect(ctx, PAD, y, CW, totH, 22); ctx.fillStyle = "#123F1B"; ctx.fill();
      ctx.textAlign = "left"; ctx.fillStyle = "#BDD3A7"; ctx.font = "500 24px " + F; ctx.fillText("ยอดรวมประมาณการทั้งหมด", PAD + 32, y + 52);
      ctx.fillStyle = "#90AD2E"; ctx.font = "500 20px " + F; ctx.fillText("คำนวณจากยอดรวม " + P.formatNumber(quote.totalQty) + " ตัว (เรท " + quote.tier + " ตัว)", PAD + 32, y + 88);
      ctx.textAlign = "right"; ctx.fillStyle = "#E8EDD6"; ctx.font = "700 48px " + F; ctx.fillText(P.formatNumber(quote.grandTotal) + " บาท", W - PAD - 32, y + 78);
      y += totH + 24;

      if (quote.hasUnpricedPocket) {
        rrect(ctx, PAD, y, CW, 64, 14); ctx.fillStyle = "#FFF6DB"; ctx.fill(); ctx.strokeStyle = "#E5B94C"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.textAlign = "left"; ctx.fillStyle = "#6E4B00"; ctx.font = "500 21px " + F; ctx.fillText("* ยอดรวมยังไม่รวมค่าเพิ่มกระเป๋า (" + P.formatNumber(quote.totalPocketQty) + " ตัว) กรุณาสอบถามราคาจากร้าน", PAD + 22, y + 40);
        y += 78;
      }
      ctx.textAlign = "left"; ctx.fillStyle = "#4f6552"; ctx.font = "400 21px " + F;
      ctx.fillText("* ราคาประเมินเบื้องต้น อาจปรับตามรายละเอียดงานจริง (เช่น ไซส์พิเศษ หรือเงื่อนไขเพิ่มเติม)", PAD + 4, y + 28);
      ctx.fillText("* มุสลีมะห์และคอจีนไม่มีแขนสโลป · แขนยาว/สโลป +20 บ./ตัว (ยกเว้นทรงมุสลีมะห์)", PAD + 4, y + 60);
      ctx.fillText("* พิมพ์ด้วยเครื่อง Epson สีสด ติดทนนาน · เพิ่มกระเป๋า +" + (P.hasNumericPocketPrice(CFG) ? P.formatNumber(CFG.POCKET_EXTRA) + " บ./ตัว" : "รอยืนยันราคา"), PAD + 4, y + 92);

      var fy = H - footH; ctx.fillStyle = "#DDE5C8"; ctx.fillRect(0, fy, W, footH); ctx.fillStyle = "#cbd6b0"; ctx.fillRect(0, fy, W, 2);
      ctx.textAlign = "center"; ctx.fillStyle = "#123F1B"; ctx.font = "700 24px " + F; ctx.fillText("ติดต่อสั่งทำ / ส่งภาพใบประเมินราคานี้ให้แอดมินได้เลย", W / 2, fy + 50);
      ctx.fillStyle = "#2f5233"; ctx.font = "600 23px " + F; ctx.fillText("LINE ID: " + CFG.LINE_ID + "   ·   FB: " + CFG.FB_NAME + "   ·   โทร: " + CFG.PHONE, W / 2, fy + 96);
      return { dataUrl: c.toDataURL("image/jpeg", 0.93), filename: "ideasport-quote-" + fmtDateSlug(now) + ".jpg" };
    }

    $("calcJpegBtn").addEventListener("click", function () {
      if (!lastQuote.lines.length) return;
      var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      ready.then(function () {
        var res = renderJpeg(lastQuote); lastJpegDataUrl = res.dataUrl; lastJpegFilename = res.filename;
        var a = document.createElement("a"); a.href = res.dataUrl; a.download = res.filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        showToast("บันทึกภาพใบประเมินราคา (.jpg) แล้ว ✓", true);
      });
    });
    function openPreview() {
      if (!lastJpegDataUrl) return;
      $("calcPreviewImg").src = lastJpegDataUrl; $("calcPreviewDownloadBtn").href = lastJpegDataUrl; $("calcPreviewDownloadBtn").download = lastJpegFilename;
      $("calcPreviewModal").classList.add("on");
    }
    function closePreview() { $("calcPreviewModal").classList.remove("on"); }
    $("calcToastPreviewBtn").addEventListener("click", openPreview);
    $("calcPreviewClose").addEventListener("click", closePreview);
    $("calcPreviewCloseBtn").addEventListener("click", closePreview);
    $("calcPreviewModal").addEventListener("click", function (e) { if (e.target === $("calcPreviewModal")) closePreview(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePreview(); });

    renderStyleGrid(); renderAll();
  })();

  /* --- หมวดสินค้าพร้อมราคา (#products · ดึงข้อมูลจาก Supabase) --- */
  (function () {
    var grid = $("prodGrid"), filtersEl = $("prodFilters"), stateEl = $("prodState");
    var sbCfg = window.IDEASPORT_SUPABASE;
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

      var h3 = document.createElement("h3");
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
        var opened = typeof window.openCrispInquiry === "function" && window.openCrispInquiry(item);
        if (!opened) {
          var ct = $("contact");
          if (ct) ct.scrollIntoView({ behavior: "smooth" });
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
      var list = activeCat === "ALL"
        ? allProducts
        : allProducts.filter(function (p) { return String(p.category || "").trim() === activeCat; });

      if (!list.length) {
        showState(
          allProducts.length ? "ยังไม่มีสินค้าในหมวดหมู่นี้" : "ยังไม่มีสินค้าพร้อมราคาในขณะนี้ — ทักแชทสอบถามงานสั่งทำได้เลย",
          allProducts.length ? "ดูทั้งหมด" : "ทักแชทสอบถาม",
          function () {
            if (allProducts.length) {
              activeCat = "ALL";
              renderFilters();
              renderGrid();
            } else if (!(typeof window.openCrispInquiry === "function" && window.openCrispInquiry(null))) {
              var ct = $("contact");
              if (ct) ct.scrollIntoView({ behavior: "smooth" });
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

    loadProducts();
  })();

  /* --- สลับหน้า หน้าหลัก <-> แกลเลอรี่ ด้วย #gallery / #svc ฯลฯ --- */
  var VALID_SECTIONS = Object.create(null);
  ["rack", "products", "order", "work", "svc", "price", "calculator", "size", "spec", "map", "contact"].forEach(function (id) {
    VALID_SECTIONS[id] = true;
  });
  var TAB_HASH_MAP = Object.create(null);
  TAB_HASH_MAP["gallery-collar"] = 0;
  TAB_HASH_MAP["gallery-style"] = 1;
  TAB_HASH_MAP["gallery-fabric"] = 2;

  function route() {
    var h = location.hash.slice(1), isG = h.indexOf("gallery") === 0;
    if (Object.prototype.hasOwnProperty.call(TAB_HASH_MAP, h)) showTab(TAB_HASH_MAP[h]);
    $("home").hidden = isG; $("gallery").hidden = !isG;
    if (isG) {
      setActiveNav("gallery");
    } else {
      var navH = h === "price" ? "calculator" : (h === "svc" ? "rack" : h);
      setActiveNav(navH && ["rack", "products", "calculator", "size"].indexOf(navH) > -1 ? navH : "top");
      if (rackLayout) requestAnimationFrame(rackLayout);
    }
    if (isG || !h || h === "top") {
      scrollTo(0, 0);
    } else if (Object.prototype.hasOwnProperty.call(VALID_SECTIONS, h)) {
      var t = $(h);
      if (t) t.scrollIntoView();
    }
  }
  addEventListener("hashchange", route);
  route();
})();

/* =====================================================================
   gallery.js — หน้าแกลเลอรี่ผลงานและชนิดผ้า (gallery.html)
   ดึงรายการจาก works.js แยกดูได้ 3 แท็บ (ตามประเภทคอ / ตามสไตล์งาน / ชนิดผ้า)
   ===================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var shell = window.IdeaSportShell || {};
  var safeUrl = shell.safeUrl || function (u) { return u || "#"; };
  var openLb = shell.openLb || function () {};

  var WORKS = typeof window.WORKS !== "undefined" && Array.isArray(window.WORKS) ? window.WORKS : [];
  var TABS = [
    {
      id: "collar",
      k: "collar",
      t: "ตามประเภทคอ",
      list: ["คอกลม", "คอวี", "คอปก", "คอจีน", "คอปกวินเทจ", "คอวีปก", "คอวี Muslimah", "อื่นๆ"]
    },
    {
      id: "style",
      k: "style",
      t: "ตามสไตล์งาน",
      list: ["กึ่งทางการ", "กีฬา", "วินเทจ", "มลายู", "อิสลามิก", "แคมป์ปิ้ง", "ทีมงาน", "กลุ่มเพื่อน", "องค์กร", "Team set"]
    },
    {
      id: "fabric",
      k: "fabric",
      t: "ชนิดผ้า",
      list: ["ไมโครเรียบ", "เม็ดข้าวสาร", "เม็ดข้าวโพด", "จุติไมโคร", "ริ้วเงา", "หกเหลี่ยม/รังผึ้ง", "ลูกกอล์ฟ", "ดาวกระจาย", "ผ้าตาราง", "ผ้าสายฟ้า (เสื้อพละ)", "ผ้าวอร์ม (กางเกงพละ)", "อื่นๆ"],
      flat: true
    }
  ];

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

  function createEmptyNote(msg) {
    var div = document.createElement("div");
    div.className = "empty";
    div.textContent = msg;
    return div;
  }

  function showTab(i) {
    var tab = TABS[i];
    if (!tab || !$("tabs") || !$("gbody")) return;

    var tabsEl = $("tabs");
    tabsEl.textContent = "";
    TABS.forEach(function (t, j) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === j ? "true" : "false");
      if (i === j) btn.className = "on";
      btn.textContent = t.t;
      btn.addEventListener("click", function () { showTab(j); });
      tabsEl.appendChild(btn);
    });

    var gbody = $("gbody");
    gbody.textContent = "";

    if (tab.flat) {
      var all = [];
      tab.list.forEach(function (c) {
        WORKS.forEach(function (w) {
          if ([].concat(w[tab.k] || []).indexOf(c) > -1 && all.indexOf(w) < 0) all.push(w);
        });
      });
      if (all.length) {
        var gal = document.createElement("div");
        gal.className = "gal";
        all.forEach(function (w) { gal.appendChild(createCard(w)); });
        gbody.appendChild(gal);
      } else {
        gbody.appendChild(createEmptyNote("ยังไม่มีผลงานในหมวดนี้ — เพิ่มได้ที่ works.js"));
      }
      return;
    }

    var renderedCount = 0;
    tab.list.forEach(function (cat) {
      var items = WORKS.filter(function (w) { return [].concat(w[tab.k] || []).indexOf(cat) > -1; });
      if (!items.length) return;
      renderedCount++;
      var catDiv = document.createElement("div");
      catDiv.className = "cat";
      var h3 = document.createElement("h3");
      h3.textContent = cat;
      var sm = document.createElement("small");
      sm.textContent = items.length + " ผลงาน";
      h3.appendChild(sm);
      catDiv.appendChild(h3);

      var galDiv = document.createElement("div");
      galDiv.className = "gal";
      items.forEach(function (w) { galDiv.appendChild(createCard(w)); });
      catDiv.appendChild(galDiv);
      gbody.appendChild(catDiv);
    });

    if (!renderedCount) {
      gbody.appendChild(createEmptyNote("ยังไม่มีผลงานในหมวดนี้ — เพิ่มได้ที่ works.js"));
    }
  }

  function resolveInitialTab() {
    var h = (location.hash || "").replace(/^#/, "").toLowerCase();
    var q = "";
    try { q = (new URLSearchParams(location.search).get("tab") || "").toLowerCase(); } catch (e) {}
    var key = q || h;
    if (key === "style" || key === "gallery-style") return 1;
    if (key === "fabric" || key === "gallery-fabric") return 2;
    return 0;
  }

  addEventListener("hashchange", function () { showTab(resolveInitialTab()); });
  showTab(resolveInitialTab());
})();

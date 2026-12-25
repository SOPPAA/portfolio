/* =====================================================================
   app.js — โค้ดหน้าแรก (index.html)
   - ส่งต่อลิงก์เก่า (#calculator, #size, #gallery*) ไปยังหน้าใหม่โดยอัตโนมัติ
   - โปสเตอร์ Hero, Interactive Rack Showcase 13 แบบ, ตัวอย่างผลงาน 6 รูป, แผนที่ & ติดต่อ
   ===================================================================== */
(function () {
  "use strict";

  /* --- รองรับลิงก์เก่าแบบ #hash ส่งต่อไปยังหน้าแยกใหม่ทันที --- */
  var LEGACY_REDIRECTS = Object.create(null);
  LEGACY_REDIRECTS["calculator"] = "pricing.html#calculator";
  LEGACY_REDIRECTS["price"] = "pricing.html#price";
  LEGACY_REDIRECTS["size"] = "pricing.html#size";
  LEGACY_REDIRECTS["gallery"] = "gallery.html";
  LEGACY_REDIRECTS["gallery-collar"] = "gallery.html#collar";
  LEGACY_REDIRECTS["gallery-style"] = "gallery.html#style";
  LEGACY_REDIRECTS["gallery-fabric"] = "gallery.html#fabric";

  function checkLegacyHash() {
    var h = (location.hash || "").replace(/^#/, "");
    if (Object.prototype.hasOwnProperty.call(LEGACY_REDIRECTS, h)) {
      location.replace(LEGACY_REDIRECTS[h]);
      return true;
    }
    return false;
  }
  if (checkLegacyHash()) return;
  addEventListener("hashchange", checkLegacyHash);

  var CONFIG = {
    PHONES: ["095 438 2679"],
    LINE_ID: "ideasport2018",
    FB_PAGE: "https://www.facebook.com/IDEASPORT2018",
    FB_PERSONAL: "https://www.facebook.com/idea.sport.338",
    FB_PAGE_NAME: "IDEA SPORT pattani",
    FB_PERSONAL_NAME: "Idea Sport (ส่วนตัว)",
    MAP_URL: "https://www.google.com/maps/search/?api=1&query=IDEA+SPORT+%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B9%82%E0%B8%81%E0%B8%A1%E0%B8%B8%E0%B8%97+%E0%B8%9B%E0%B8%B1%E0%B8%95%E0%B8%95%E0%B8%B2%E0%B8%99%E0%B8%B5",
    ADDRESS: "22 19-20 ม.10 ถ.รามโกมุท ตำบล บานา อำเภอเมืองปัตตานี ปัตตานี 94000",
    MAP_IMG: "images/map.jpg",
    HERO: ["images/hero-1.jpg", "images/hero-2.jpg", "images/hero-3.jpg"],
    WORKS: (typeof window.WORKS !== "undefined" ? window.WORKS : [])
  };

  var $ = function (id) { return document.getElementById(id); };
  var shell = window.IdeaSportShell || {};
  var safeUrl = shell.safeUrl || function (u) { return u || "#"; };
  var openLb = shell.openLb || function () {};

  /* --- โปสเตอร์ Hero 3 ใบ --- */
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
      img.alt = "ตัวอย่างโปสเตอร์งานออกแบบ IDEA SPORT ปัตตานี";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLb(safeSrc, "ตัวอย่างโปสเตอร์งานออกแบบ", btn);
      });
      heroWrap.appendChild(btn);
    });
  })();

  /* --- แผนที่ --- */
  if ($("addr")) $("addr").textContent = CONFIG.ADDRESS;
  if ($("mapbtn")) $("mapbtn").href = safeUrl(CONFIG.MAP_URL);
  if ($("mapimg")) {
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
  }

  /* --- ไอคอนส่วนติดต่อ --- */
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

  /* --- ตัวอย่างผลงาน 6 รูปแรกหน้าแรก --- */
  (function () {
    var galHome = $("gal-home");
    if (!galHome) return;
    galHome.textContent = "";
    CONFIG.WORKS.slice(0, 6).forEach(function (w) {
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
      galHome.appendChild(btn);
    });
  })();

  /* --- ราวแขวนเสื้อ Interactive (#rack) --- */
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
})();

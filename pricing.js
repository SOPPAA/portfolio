/* =====================================================================
   pricing.js — ระบบคำนวณราคาเบื้องต้น + ตารางไซส์มือถือ (pricing.html)
   ===================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var shell = window.IdeaSportShell || {};
  var esc = shell.esc || function (s) { return String(s || ""); };
  var safeUrl = shell.safeUrl || function (u) { return u || "#"; };

  /* --- ตารางไซส์สำหรับมือถือ (แท็บ 3 ทรง) --- */
  var SIZES = [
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
  ];

  function populateTable(tableEl, head, rows) {
    if (!tableEl) return;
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

  function showSizeTab(i) {
    var s = SIZES[i];
    if (!s || !$("stabs")) return;
    var stabs = $("stabs");
    stabs.textContent = "";
    SIZES.forEach(function (item, j) {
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
    if (skids) {
      skids.textContent = "";
      var kidsEl = buildKidsEl(s.kids);
      if (kidsEl) skids.appendChild(kidsEl);
    }
  }
  showSizeTab(0);

  /* --- ฟีเจอร์คำนวณราคาเบื้องต้น (#calculator) --- */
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

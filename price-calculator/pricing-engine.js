/* =====================================================================
   IDEA SPORT pattani — Pricing Config & Calculation Engine
   ส่วนที่ 1: PRICING_CONFIG (แก้ราคา / เพิ่มเงื่อนไขบวกเพิ่มได้ที่นี่)
   ===================================================================== */
(function (root) {
  "use strict";

  var PRICING_CONFIG = {
    /* ข้อมูลร้าน (ใช้แสดงบนหน้าเว็บ ข้อความคัดลอก และภาพใบประเมินราคา JPEG) */
    SHOP_NAME: "IDEA SPORT pattani",
    LINE_ID: "ideasport2018",
    LINE_URL: "https://line.me/ti/p/~ideasport2018",
    FB_PAGE: "https://www.facebook.com/IDEASPORT2018",
    FB_NAME: "IDEA SPORT pattani",
    PHONE: "095 438 2679",

    /* กฎขั้นต่ำ เพดานสูงสุดต่อรายการ และเรทจำนวน (นับจากจำนวนเสื้อรวมทุกแบบในออเดอร์เดียวกัน) */
    MIN_QTY: 10,
    MAX_QTY: 9999,
    TIERS: [10, 20, 30, 50, 100],

    /* ราคาบวกเพิ่มต่อตัว (บาท) */
    LONG_SLEEVE_EXTRA: 20,
    /* ราคาเพิ่มกระเป๋าต่อตัว (บาท):
       - ใส่ null หากยังไม่กำหนดราคา (ระบบจะแสดงป้าย "รอยืนยันราคา" และยังไม่บวกเงิน)
       - ใส่ตัวเลข เช่น 10 หรือ 20 เพื่อคำนวณบวกเพิ่มอัตโนมัติ */
    POCKET_EXTRA: 10,

    /* ตารางราคาแต่ละแบบเสื้อ: prices เรียงตามลำดับ TIERS [10, 20, 30, 50, 100] */
    STYLES: [
      { id: "crew",     name: "คอกลม",    hasSleeveOption: true,  hasSlopeOption: true,  prices: [220, 210, 200, 190, 180] },
      { id: "vneck",    name: "คอวี",     hasSleeveOption: true,  hasSlopeOption: true,  prices: [220, 210, 200, 190, 180] },
      { id: "mandarin", name: "คอจีน",    hasSleeveOption: true,  hasSlopeOption: false, prices: [250, 240, 230, 220, 200] },
      { id: "vpolo",    name: "คอวีปก",   hasSleeveOption: true,  hasSlopeOption: true,  prices: [250, 240, 230, 220, 200] },
      { id: "polo",     name: "คอปก",     hasSleeveOption: true,  hasSlopeOption: true,  prices: [270, 260, 250, 240, 220] },
      { id: "muslimah", name: "Muslimah", hasSleeveOption: false, hasSlopeOption: false, prices: [270, 260, 250, 240, 220] }
    ],

    /* ชุดตัวอย่าง 33 ตัว สำหรับปุ่มทดลองกดคำนวณ */
    SAMPLE_ITEMS: [
      { styleId: "crew",     sleeve: "short", hasPocket: false, qty: 18 },
      { styleId: "crew",     sleeve: "long",  hasPocket: false, qty: 3  },
      { styleId: "polo",     sleeve: "short", hasPocket: false, qty: 6  },
      { styleId: "muslimah", sleeve: "fixed", hasPocket: false, qty: 6  }
    ]
  };

  /* -------------------------------------------------------------------
     Helper Functions
     ------------------------------------------------------------------- */
  function getStyleById(styleId, config) {
    var cfg = config || PRICING_CONFIG;
    for (var i = 0; i < cfg.STYLES.length; i++) {
      if (cfg.STYLES[i].id === styleId) return cfg.STYLES[i];
    }
    return null;
  }

  function hasNumericPocketPrice(config) {
    var cfg = config || PRICING_CONFIG;
    return typeof cfg.POCKET_EXTRA === "number" && isFinite(cfg.POCKET_EXTRA) && cfg.POCKET_EXTRA > 0;
  }

  /**
   * หาเรทราคาจากจำนวนเสื้อรวมทุกแบบ
   * - ถ้ารวม < MIN_QTY (1–9 ตัว): ใช้เรท index 0 (10 ตัว) พร้อม flag belowMin = true
   * - ถ้ารวม >= 10 ตัว: เลือกเรทสูงสุดที่ <= totalQty (เช่น 33 ตัว -> เรท 30 ตัว)
   */
  function resolveTier(totalQty, config) {
    var cfg = config || PRICING_CONFIG;
    var tiers = cfg.TIERS;
    var qty = Math.max(0, Math.floor(Number(totalQty) || 0));

    if (qty === 0) {
      return { tier: tiers[0], tierIndex: 0, belowMin: false };
    }
    if (qty < cfg.MIN_QTY) {
      return { tier: tiers[0], tierIndex: 0, belowMin: true };
    }

    var idx = 0;
    for (var i = 0; i < tiers.length; i++) {
      if (qty >= tiers[i]) idx = i;
    }
    return { tier: tiers[idx], tierIndex: idx, belowMin: false };
  }

  function getMaxQty(config) {
    var cfg = config || PRICING_CONFIG;
    return typeof cfg.MAX_QTY === "number" && isFinite(cfg.MAX_QTY) && cfg.MAX_QTY > 0
      ? Math.floor(cfg.MAX_QTY)
      : 9999;
  }

  /**
   * ปรับค่า item ให้ถูกต้อง (เช่น Muslimah ล็อก sleeve เป็น "fixed" เสมอ และจำกัดเพดานจำนวนสูงสุด)
   */
  function normalizeItem(rawItem, config) {
    var cfg = config || PRICING_CONFIG;
    if (!rawItem) return null;
    var style = getStyleById(rawItem.styleId, cfg);
    if (!style) return null;
    var qty = Math.floor(Number(rawItem.qty) || 0);
    if (qty <= 0) return null;
    qty = Math.min(getMaxQty(cfg), qty);

    var sleeve = style.hasSleeveOption
      ? (rawItem.sleeve === "long" ? "long" : "short")
      : "fixed";

    return {
      styleId: style.id,
      sleeve: sleeve,
      hasPocket: Boolean(rawItem.hasPocket),
      qty: qty
    };
  }

  /**
   * เพิ่มรายการใหม่ลงในลิสต์ หากสเปกตรงกัน (แบบเสื้อ + แขน + กระเป๋า) จะรวมจำนวนเข้าแถวเดิม
   */
  function addOrMergeItem(list, newItem, config) {
    var cfg = config || PRICING_CONFIG;
    var maxQty = getMaxQty(cfg);
    var norm = normalizeItem(newItem, cfg);
    var next = (list || []).map(function (it) {
      return {
        styleId: it.styleId,
        sleeve: it.sleeve,
        hasPocket: Boolean(it.hasPocket),
        qty: Math.min(maxQty, Math.max(0, Math.floor(Number(it.qty) || 0)))
      };
    });
    if (!norm) return next;

    for (var i = 0; i < next.length; i++) {
      if (
        next[i].styleId === norm.styleId &&
        next[i].sleeve === norm.sleeve &&
        Boolean(next[i].hasPocket) === norm.hasPocket
      ) {
        next[i].qty = Math.min(maxQty, next[i].qty + norm.qty);
        return next;
      }
    }
    next.push(norm);
    return next;
  }

  /**
   * คำนวณใบประเมินราคาทั้งหมดจากรายการเสื้อ
   */
  function calculateQuote(rawItems, config) {
    var cfg = config || PRICING_CONFIG;
    var cleanItems = [];
    var totalQty = 0;

    (rawItems || []).forEach(function (raw) {
      var item = normalizeItem(raw, cfg);
      if (item) {
        cleanItems.push(item);
        totalQty += item.qty;
      }
    });

    var tierInfo = resolveTier(totalQty, cfg);
    var pocketPriced = hasNumericPocketPrice(cfg);
    var pocketExtraValue = pocketPriced ? cfg.POCKET_EXTRA : 0;

    var lines = [];
    var grandTotal = 0;
    var hasUnpricedPocket = false;
    var totalPocketQty = 0;

    cleanItems.forEach(function (item) {
      var style = getStyleById(item.styleId, cfg);
      var basePrice = style.prices[tierInfo.tierIndex];
      var sleeveExtra = style.hasSleeveOption && item.sleeve === "long" ? cfg.LONG_SLEEVE_EXTRA : 0;
      var pocketExtra = item.hasPocket ? pocketExtraValue : 0;
      var pocketUnpriced = item.hasPocket && !pocketPriced;

      if (item.hasPocket) totalPocketQty += item.qty;
      if (pocketUnpriced) hasUnpricedPocket = true;

      var unitPrice = basePrice + sleeveExtra + pocketExtra;
      var lineTotal = unitPrice * item.qty;
      grandTotal += lineTotal;

      var sleeveLabel = !style.hasSleeveOption
        ? "แขนยาว (ทรงมุสลีมะห์)"
        : style.hasSlopeOption
          ? (item.sleeve === "long" ? "แขนยาว/สโลป" : "แขนสั้น/สโลป")
          : (item.sleeve === "long" ? "แขนยาว" : "แขนสั้น");

      var titleParts = [style.name];
      if (style.hasSleeveOption) {
        titleParts.push(sleeveLabel);
      }
      if (item.hasPocket) {
        titleParts.push(pocketPriced ? "เพิ่มกระเป๋า (+" + pocketExtraValue + " บ.)" : "เพิ่มกระเป๋า");
      }

      lines.push({
        styleId: style.id,
        styleName: style.name,
        hasSleeveOption: style.hasSleeveOption,
        hasSlopeOption: Boolean(style.hasSlopeOption),
        sleeve: item.sleeve,
        sleeveLabel: sleeveLabel,
        hasPocket: item.hasPocket,
        pocketUnpriced: pocketUnpriced,
        qty: item.qty,
        basePrice: basePrice,
        sleeveExtra: sleeveExtra,
        pocketExtra: pocketExtra,
        unitPrice: unitPrice,
        lineTotal: lineTotal,
        label: titleParts.join(" · ")
      });
    });

    return {
      totalQty: totalQty,
      tier: tierInfo.tier,
      tierIndex: tierInfo.tierIndex,
      belowMin: tierInfo.belowMin,
      lines: lines,
      grandTotal: grandTotal,
      pocketExtraConfig: cfg.POCKET_EXTRA,
      hasUnpricedPocket: hasUnpricedPocket,
      totalPocketQty: totalPocketQty
    };
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString("th-TH");
  }

  /**
   * สร้างข้อความสรุปรายการสำหรับคัดลอกส่งแชท LINE / Facebook
   */
  function formatSummaryText(quote, config) {
    var cfg = config || PRICING_CONFIG;
    if (!quote || !quote.lines || !quote.lines.length) return "";

    var out = [];
    out.push("ใบประเมินราคาเบื้องต้น — " + cfg.SHOP_NAME);
    out.push("จำนวนรวม: " + formatNumber(quote.totalQty) + " ตัว (คำนวณเรท " + quote.tier + " ตัว)");
    out.push("----------------------------");

    quote.lines.forEach(function (line, idx) {
      var pocketSuffix = line.pocketUnpriced ? " [เพิ่มกระเป๋า: รอยืนยันราคา]" : "";
      out.push(
        (idx + 1) + ". " + line.label + " x " + formatNumber(line.qty) + " ตัว" +
        " = " + formatNumber(line.lineTotal) + " บ. (" + formatNumber(line.unitPrice) + " บ./ตัว)" +
        pocketSuffix
      );
    });

    out.push("----------------------------");
    out.push("ยอดรวมประมาณการ: " + formatNumber(quote.grandTotal) + " บาท");

    if (quote.belowMin) {
      out.push("* หมายเหตุ: สั่งไม่ถึง " + cfg.MIN_QTY + " ตัว อาจมีค่าออกแบบหรือราคาเพิ่มเติม กรุณาสอบถามร้าน");
    }
    if (quote.hasUnpricedPocket) {
      out.push("* หมายเหตุ: ยอดรวมยังไม่รวมค่าเพิ่มกระเป๋า (" + formatNumber(quote.totalPocketQty) + " ตัว) กรุณาสอบถามราคากับทางร้าน");
    }
    out.push("* หมายเหตุ: มุสลีมะห์และคอจีนไม่มีแขนสโลป");
    out.push("* ราคาประเมินเบื้องต้น อาจปรับตามรายละเอียดงานจริง");
    out.push("ติดต่อร้าน: LINE " + cfg.LINE_ID + " | โทร " + cfg.PHONE);

    return out.join("\n");
  }

  var api = {
    PRICING_CONFIG: PRICING_CONFIG,
    getStyleById: getStyleById,
    hasNumericPocketPrice: hasNumericPocketPrice,
    resolveTier: resolveTier,
    normalizeItem: normalizeItem,
    addOrMergeItem: addOrMergeItem,
    calculateQuote: calculateQuote,
    formatNumber: formatNumber,
    formatSummaryText: formatSummaryText
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.IdeaSportPricing = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

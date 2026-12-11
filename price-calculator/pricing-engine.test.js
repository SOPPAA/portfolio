"use strict";

var assert = require("node:assert");
var P = require("./pricing-engine.js");
var CFG = P.PRICING_CONFIG;

var passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log("PASS:", name);
}

/* 1. โจทย์ตัวอย่างของร้าน (33 ตัว) */
test("User 33-shirt example uses 30-tier across all styles and totals 7,260 THB", function () {
  var q = P.calculateQuote(CFG.SAMPLE_ITEMS, CFG);
  assert.strictEqual(q.totalQty, 33);
  assert.strictEqual(q.tier, 30);
  assert.strictEqual(q.belowMin, false);
  assert.strictEqual(q.lines.length, 4);

  // คอกลมแขนสั้น 18 ตัว -> 200/ตัว = 3,600
  assert.strictEqual(q.lines[0].unitPrice, 200);
  assert.strictEqual(q.lines[0].lineTotal, 3600);

  // คอกลมแขนยาว 3 ตัว -> 220/ตัว = 660
  assert.strictEqual(q.lines[1].unitPrice, 220);
  assert.strictEqual(q.lines[1].lineTotal, 660);

  // คอปกแขนสั้น 6 ตัว -> 250/ตัว = 1,500
  assert.strictEqual(q.lines[2].unitPrice, 250);
  assert.strictEqual(q.lines[2].lineTotal, 1500);

  // Muslimah 6 ตัว -> 250/ตัว = 1,500 (ไม่บวกแขนยาว +20)
  assert.strictEqual(q.lines[3].unitPrice, 250);
  assert.strictEqual(q.lines[3].lineTotal, 1500);
  assert.strictEqual(q.lines[3].sleeveExtra, 0);

  assert.strictEqual(q.grandTotal, 7260);
});

/* 2. จุดเปลี่ยนเรททุกช่วง */
test("Tier boundaries map accurately across 1 to 150 shirts", function () {
  var cases = [
    [0, 10, false],
    [1, 10, true],
    [9, 10, true],
    [10, 10, false],
    [19, 10, false],
    [20, 20, false],
    [29, 20, false],
    [30, 30, false],
    [49, 30, false],
    [50, 50, false],
    [99, 50, false],
    [100, 100, false],
    [150, 100, false]
  ];
  cases.forEach(function (c) {
    var r = P.resolveTier(c[0], CFG);
    assert.strictEqual(r.tier, c[1], "qty=" + c[0] + " expected tier " + c[1]);
    assert.strictEqual(r.belowMin, c[2], "qty=" + c[0] + " expected belowMin " + c[2]);
  });
});

/* 3. กรณีสั่งน้อยกว่า 10 ตัว */
test("Orders below 10 shirts calculate with 10-tier rates and flag belowMin", function () {
  var q = P.calculateQuote([
    { styleId: "crew", sleeve: "short", hasPocket: false, qty: 4 },
    { styleId: "vneck", sleeve: "long", hasPocket: false, qty: 2 }
  ], CFG);
  assert.strictEqual(q.totalQty, 6);
  assert.strictEqual(q.tier, 10);
  assert.strictEqual(q.belowMin, true);
  assert.strictEqual(q.lines[0].unitPrice, 220);
  assert.strictEqual(q.lines[1].unitPrice, 240);
  assert.strictEqual(q.grandTotal, 4 * 220 + 2 * 240);
});

/* 4. Muslimah ไม่บวกแขนยาว +20 แม้ส่ง sleeve="long" เข้ามา */
test("Muslimah never adds long sleeve surcharge", function () {
  var q = P.calculateQuote([
    { styleId: "muslimah", sleeve: "long", hasPocket: false, qty: 10 },
    { styleId: "muslimah", sleeve: "short", hasPocket: false, qty: 10 }
  ], CFG);
  assert.strictEqual(q.totalQty, 20);
  assert.strictEqual(q.tier, 20);
  assert.strictEqual(q.lines[0].sleeve, "fixed");
  assert.strictEqual(q.lines[0].sleeveExtra, 0);
  assert.strictEqual(q.lines[0].unitPrice, 260);
  assert.strictEqual(q.lines[1].unitPrice, 260);
});

/* 5. เพิ่มกระเป๋าด้วยค่าเริ่มต้น 10 บาท/ตัว */
test("Pocket add-on calculates +10 THB/shirt by default", function () {
  var q = P.calculateQuote([
    { styleId: "polo", sleeve: "short", hasPocket: true, qty: 10 }
  ], CFG);
  assert.strictEqual(CFG.POCKET_EXTRA, 10);
  assert.strictEqual(q.hasUnpricedPocket, false);
  assert.strictEqual(q.totalPocketQty, 10);
  assert.strictEqual(q.lines[0].pocketExtra, 10);
  assert.strictEqual(q.lines[0].pocketUnpriced, false);
  assert.strictEqual(q.lines[0].unitPrice, 280);
  assert.strictEqual(q.grandTotal, 2800);
});

/* 6. เพิ่มกระเป๋าตอนตั้ง POCKET_EXTRA = null และตอนตั้งราคาเอง */
test("Pocket add-on supports null (unpriced) and custom numeric surcharge", function () {
  var nullCfg = Object.assign({}, CFG, { POCKET_EXTRA: null });
  var qNull = P.calculateQuote([
    { styleId: "polo", sleeve: "short", hasPocket: true, qty: 10 }
  ], nullCfg);
  assert.strictEqual(qNull.hasUnpricedPocket, true);
  assert.strictEqual(qNull.lines[0].unitPrice, 270);

  var customCfg = Object.assign({}, CFG, { POCKET_EXTRA: 25 });
  var q = P.calculateQuote([
    { styleId: "polo", sleeve: "long", hasPocket: true, qty: 50 }
  ], customCfg);
  assert.strictEqual(q.tier, 50);
  assert.strictEqual(q.hasUnpricedPocket, false);
  // คอปก เรท 50 = 240, แขนยาว +20, กระเป๋า +25 -> 285
  assert.strictEqual(q.lines[0].unitPrice, 285);
  assert.strictEqual(q.grandTotal, 50 * 285);
});

/* 7. ข้อความแขนสั้น/สโลป, แขนยาว/สโลป และข้อยกเว้นคอจีน/มุสลีมะห์ */
test("Sleeve labels include /สโลป except คอจีน and Muslimah", function () {
  var q = P.calculateQuote([
    { styleId: "crew", sleeve: "short", hasPocket: false, qty: 5 },
    { styleId: "polo", sleeve: "long", hasPocket: false, qty: 5 },
    { styleId: "mandarin", sleeve: "short", hasPocket: false, qty: 5 },
    { styleId: "mandarin", sleeve: "long", hasPocket: false, qty: 5 },
    { styleId: "muslimah", sleeve: "fixed", hasPocket: false, qty: 5 }
  ], CFG);
  assert.strictEqual(q.lines[0].sleeveLabel, "แขนสั้น/สโลป");
  assert.strictEqual(q.lines[1].sleeveLabel, "แขนยาว/สโลป");
  assert.strictEqual(q.lines[2].sleeveLabel, "แขนสั้น");
  assert.strictEqual(q.lines[3].sleeveLabel, "แขนยาว");
  assert.strictEqual(q.lines[4].sleeveLabel, "แขนยาว (ทรงมุสลีมะห์)");
});

/* 8. การรวมรายการที่สเปกเหมือนกัน */
test("addOrMergeItem merges identical specs and keeps distinct pocket/sleeve rows separate", function () {
  var list = [];
  list = P.addOrMergeItem(list, { styleId: "crew", sleeve: "short", hasPocket: false, qty: 5 }, CFG);
  list = P.addOrMergeItem(list, { styleId: "crew", sleeve: "short", hasPocket: false, qty: 7 }, CFG);
  list = P.addOrMergeItem(list, { styleId: "crew", sleeve: "short", hasPocket: true, qty: 3 }, CFG);
  list = P.addOrMergeItem(list, { styleId: "muslimah", sleeve: "short", hasPocket: false, qty: 2 }, CFG);
  list = P.addOrMergeItem(list, { styleId: "muslimah", sleeve: "long", hasPocket: false, qty: 4 }, CFG);

  assert.strictEqual(list.length, 3);
  assert.strictEqual(list[0].qty, 12);
  assert.strictEqual(list[1].qty, 3);
  assert.strictEqual(list[1].hasPocket, true);
  assert.strictEqual(list[2].qty, 6);
  assert.strictEqual(list[2].sleeve, "fixed");
});

/* 9. ข้อความสรุปรายการมีชื่อร้าน ข้อมูลครบ และหมายเหตุแขนสโลป */
test("formatSummaryText includes exact shop name, totals, slope note, and contact info", function () {
  var q = P.calculateQuote(CFG.SAMPLE_ITEMS, CFG);
  var txt = P.formatSummaryText(q, CFG);
  assert.ok(txt.indexOf("IDEA SPORT pattani") > -1);
  assert.ok(txt.indexOf("33 ตัว") > -1);
  assert.ok(txt.indexOf("เรท 30 ตัว") > -1);
  assert.ok(txt.indexOf("7,260 บาท") > -1);
  assert.ok(txt.indexOf("มุสลีมะห์และคอจีนไม่มีแขนสโลป") > -1);
  assert.ok(txt.indexOf("ideasport2018") > -1);
});

/* 10. จำกัดเพดานจำนวนสูงสุดต่อรายการ (MAX_QTY = 9999) */
test("normalizeItem and addOrMergeItem clamp quantities to MAX_QTY", function () {
  var norm = P.normalizeItem({ styleId: "crew", sleeve: "short", hasPocket: false, qty: 25000 }, CFG);
  assert.strictEqual(norm.qty, CFG.MAX_QTY);

  var list = [{ styleId: "crew", sleeve: "short", hasPocket: false, qty: 9000 }];
  list = P.addOrMergeItem(list, { styleId: "crew", sleeve: "short", hasPocket: false, qty: 2000 }, CFG);
  assert.strictEqual(list.length, 1);
  assert.strictEqual(list[0].qty, CFG.MAX_QTY);

  var q = P.calculateQuote([{ styleId: "crew", sleeve: "short", hasPocket: false, qty: 999999 }], CFG);
  assert.strictEqual(q.totalQty, CFG.MAX_QTY);
});

console.log("\nAll " + passed + " tests passed!");

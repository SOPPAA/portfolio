/* =====================================================================
   tests/verify-all.js — Developer Test Gate (รันก่อนส่งงานทุกครั้ง)
   1) JS Syntax Check (node --check ทุกไฟล์ .js)
   2) Pricing Engine Unit Tests (pricing-engine.test.js)
   3) HTML Integrity, Local Asset/Link Check & Strict CSP Compliance
   4) SEO, AEO (JSON-LD, Static Tables, sitemap.xml, llms.txt) & Security Audit
   ===================================================================== */
"use strict";

var fs = require("node:fs");
var path = require("node:path");
var cp = require("node:child_process");
var assert = require("node:assert");

var ROOT = path.resolve(__dirname, "..");
var passed = 0;
var failed = 0;

function check(name, fn) {
  try {
    fn();
    passed++;
    console.log("  [PASS] " + name);
  } catch (err) {
    failed++;
    console.error("  [FAIL] " + name);
    console.error("         " + (err && err.message ? err.message : String(err)));
  }
}

function read(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function exists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

console.log("\n=== 1) JavaScript Syntax Validation ===");
var JS_FILES = [
  "site-shell.js",
  "app.js",
  "products.js",
  "pricing.js",
  "gallery.js",
  "chat-widget.js",
  "admin.js",
  "works.js",
  "supabase-config.js",
  "price-calculator/pricing-engine.js",
  "price-calculator/pricing-engine.test.js"
];

JS_FILES.forEach(function (file) {
  check("Syntax OK: " + file, function () {
    assert.ok(exists(file), "Missing file: " + file);
    var res = cp.spawnSync(process.execPath, ["--check", path.join(ROOT, file)], { encoding: "utf8" });
    assert.strictEqual(res.status, 0, res.stderr || "Syntax check failed");
  });
});

console.log("\n=== 2) Unit Tests (Pricing Engine) ===");
check("pricing-engine.test.js passes all cases", function () {
  var res = cp.spawnSync(process.execPath, [path.join(ROOT, "price-calculator/pricing-engine.test.js")], { encoding: "utf8" });
  assert.strictEqual(res.status, 0, (res.stderr || "") + "\n" + (res.stdout || ""));
});

console.log("\n=== 3) HTML Integrity, Local Links & CSP Compliance ===");
var ALL_HTML = ["index.html", "products.html", "pricing.html", "gallery.html", "admin.html"];

ALL_HTML.forEach(function (file) {
  var html = read(file);

  check("CSP strictness (no inline executable <script> or on*= handlers): " + file, function () {
    var scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    var m;
    while ((m = scriptRe.exec(html)) !== null) {
      var attrs = m[1] || "";
      var body = (m[2] || "").trim();
      var hasSrc = /\bsrc\s*=/i.test(attrs);
      var isJsonLd = /\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs);
      assert.ok(hasSrc || isJsonLd || body === "", "Disallowed inline <script> found in " + file);
    }
    var inlineEventRe = /\s(on(?:click|change|submit|load|error|input|keydown|keyup|mouseover))\s*=/i;
    var evMatch = html.match(inlineEventRe);
    assert.strictEqual(evMatch, null, "Inline event handler found in " + file + ": " + (evMatch && evMatch[0]));
  });

  check("All local src/href assets resolve on disk: " + file, function () {
    var attrRe = /\b(?:src|href)\s*=\s*"([^"]+)"/gi;
    var m;
    var missing = [];
    while ((m = attrRe.exec(html)) !== null) {
      var raw = m[1].trim();
      if (!raw || raw.indexOf("#") === 0 || /^(?:https?:|mailto:|tel:|data:|blob:)/i.test(raw)) continue;
      var clean = raw.split("#")[0].split("?")[0];
      if (!clean) continue;
      if (!exists(clean)) missing.push(clean);
    }
    assert.strictEqual(missing.length, 0, "Missing local assets in " + file + ": " + missing.join(", "));
  });
});

console.log("\n=== 4) Multi-Page Navigation, Mobile Bottom Tab Bar, SEO & AEO ===");
var PUBLIC_PAGES = [
  { file: "index.html", canonical: "https://ideasportpattani.com/" },
  { file: "products.html", canonical: "https://ideasportpattani.com/products" },
  { file: "pricing.html", canonical: "https://ideasportpattani.com/pricing" },
  { file: "gallery.html", canonical: "https://ideasportpattani.com/gallery" }
];

var seenTitles = Object.create(null);

PUBLIC_PAGES.forEach(function (pg) {
  var html = read(pg.file);

  check("SEO tags (unique title, description, canonical, OG, single h1): " + pg.file, function () {
    var titleM = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleM && titleM[1].trim().length > 5, "Missing <title>");
    var title = titleM[1].trim();
    assert.ok(!seenTitles[title], "Duplicate <title>: " + title);
    seenTitles[title] = true;

    assert.ok(/<meta\s+name="description"\s+content="[^"]{20,}"/i.test(html), "Missing/short meta description");
    assert.ok(html.indexOf('<link rel="canonical" href="' + pg.canonical + '"') > -1, "Canonical mismatch (expected " + pg.canonical + ")");
    assert.ok(/property="og:title"/i.test(html) && /property="og:image"/i.test(html), "Missing Open Graph tags");

    var h1Matches = html.match(/<h1\b/gi) || [];
    assert.strictEqual(h1Matches.length, 1, "Expected exactly 1 <h1>, found " + h1Matches.length);
  });

  check("Valid JSON-LD structured data: " + pg.file, function () {
    var ldRe = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
    var count = 0;
    var m;
    while ((m = ldRe.exec(html)) !== null) {
      count++;
      var parsed = JSON.parse(m[1]);
      assert.strictEqual(parsed["@context"], "https://schema.org", "Missing schema.org @context");
    }
    assert.ok(count >= 1, "No JSON-LD block found in " + pg.file);
  });

  check("Desktop 4-item navbar + Mobile 5-slot Bottom Tab Bar: " + pg.file, function () {
    var navBlock = html.match(/<div class="menu" id="mainMenu">([\s\S]*?)<\/div>/i);
    assert.ok(navBlock, "Missing #mainMenu");
    var desktopLinks = navBlock[1].match(/<a\b/gi) || [];
    assert.strictEqual(desktopLinks.length, 4, "Expected 4 desktop nav links, found " + desktopLinks.length);

    var mobBlock = html.match(/<nav class="mob-bar"[\s\S]*?<\/nav>/i);
    assert.ok(mobBlock, "Missing .mob-bar");
    var mobTabs = mobBlock[0].match(/class="mob-tab(?:\s|")/gi) || [];
    assert.strictEqual(mobTabs.length, 5, "Expected 5 mobile bottom tabs, found " + mobTabs.length);
    assert.ok(mobBlock[0].indexOf('id="mobChatBadge"') > -1, "Missing #mobChatBadge inside .mob-bar");
    assert.ok(mobBlock[0].indexOf("data-open-chat") > -1, "Missing data-open-chat trigger inside .mob-bar");
  });
});

check("products.html uses requested heading & description", function () {
  var html = read("products.html");
  assert.ok(html.indexOf("<h1>สินค้าของเรา</h1>") > -1, "Expected <h1>สินค้าของเรา</h1>");
  assert.ok(html.indexOf("เลือกชมสินค้าจากทางร้าน แตะที่รูปเพื่อดูขยาย หรือกดทักสอบถามผ่านแชทได้ทันที") > -1, "Expected requested products subtitle");
});

check("pricing.html contains static HTML pricing & size tables for non-JS AI crawlers", function () {
  var html = read("pricing.html");
  assert.ok(html.indexOf("<tr><td>คอกลม</td><td><b>220</b></td>") > -1, "Missing static pricing rows");
  assert.ok(html.indexOf("<tr><td>5L</td><td><b>48</b></td><td>34</td>") > -1, "Missing static Muslimah size rows");
  assert.ok(html.indexOf('"@type": "FAQPage"') > -1, "Missing FAQPage JSON-LD");
});

check("gallery.html contains static semantic collar/style/fabric specs", function () {
  var html = read("gallery.html");
  assert.ok(html.indexOf("ไมโครเรียบ") > -1 && html.indexOf("หกเหลี่ยม/รังผึ้ง") > -1, "Missing static fabric list");
  assert.ok(html.indexOf('"@type": "ImageGallery"') > -1, "Missing ImageGallery JSON-LD");
});

check("admin.html & _headers security and noindex hygiene", function () {
  var adminHtml = read("admin.html");
  assert.ok(/name="robots"\s+content="noindex,\s*nofollow"/i.test(adminHtml), "admin.html missing noindex meta");
  var headers = read("_headers");
  assert.ok(headers.indexOf("X-Robots-Tag: noindex, nofollow") > -1, "_headers missing admin X-Robots-Tag");
  assert.strictEqual(headers.indexOf("crisp.chat"), -1, "Leftover crisp.chat found in _headers");
});

check("admin.html & admin.js support Add/Edit Product modal, sort_order, and atomic old-image cleanup", function () {
  var adminHtml = read("admin.html");
  var adminJs = read("admin.js");
  assert.ok(adminHtml.indexOf('id="productModal"') > -1, "Missing #productModal in admin.html");
  assert.ok(adminHtml.indexOf('id="openAddModalBtn"') > -1, "Missing #openAddModalBtn in admin.html");
  assert.ok(adminHtml.indexOf('id="prodSort"') > -1, "Missing #prodSort in admin.html");
  assert.ok(adminHtml.indexOf("60 วัน") > -1, "Missing 60-day retention note in admin.html");
  assert.ok(adminJs.indexOf("openProductModal(item)") > -1, "Missing edit button handler in admin.js");
  assert.ok(adminJs.indexOf("remove([oldImagePath])") > -1, "Missing old Storage image cleanup on edit in admin.js");
  assert.ok(adminJs.indexOf("remove([uploadedPath])") > -1, "Missing Storage rollback on DB insert/update error in admin.js");
});

check("sitemap.xml lists all 4 public URLs", function () {
  var sm = read("sitemap.xml");
  PUBLIC_PAGES.forEach(function (pg) {
    assert.ok(sm.indexOf("<loc>" + pg.canonical + "</loc>") > -1, "Missing from sitemap.xml: " + pg.canonical);
  });
});

check("llms.txt exists with key AEO facts and all 4 page URLs", function () {
  assert.ok(exists("llms.txt"), "Missing llms.txt");
  var txt = read("llms.txt");
  assert.ok(txt.indexOf("IDEA SPORT Pattani") > -1, "Missing brand name in llms.txt");
  assert.ok(txt.indexOf("ideasport2018") > -1, "Missing LINE ID in llms.txt");
  PUBLIC_PAGES.forEach(function (pg) {
    assert.ok(txt.indexOf(pg.canonical) > -1, "Missing URL in llms.txt: " + pg.canonical);
  });
});

check(".assetsignore excludes tests/ from Cloudflare deploy", function () {
  var ig = read(".assetsignore");
  assert.ok(/^tests\/$/m.test(ig.replace(/\r/g, "")), "tests/ not excluded in .assetsignore");
});

console.log("\n========================================");
console.log("Developer Test Gate Summary: " + passed + " passed, " + failed + " failed");
console.log("========================================\n");

if (failed > 0) process.exit(1);

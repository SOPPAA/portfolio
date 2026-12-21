/* =====================================================================
   crisp-chat.js — Crisp Live Chat Widget (IDEA SPORT Pattani)
   แยกไฟล์ภายนอกเพื่อให้ทำงานร่วมกับ CSP (script-src 'self') ได้โดยไม่ต้องเปิด unsafe-inline
   ===================================================================== */
(function () {
  "use strict";

  window.$crisp = window.$crisp || [];
  window.CRISP_WEBSITE_ID = "75573395-3506-4e4c-855c-a9b062363ba1";

  /* บนมือถือ (<= 861px) วางปุ่มแชทไว้มุมซ้ายล่าง เพื่อไม่ให้ทับปุ่มเมนูวงกลม (.fab-nav) มุมขวาล่าง */
  function syncCrispPosition() {
    var isMobile = window.matchMedia && window.matchMedia("(max-width: 861px)").matches;
    window.$crisp.push(["config", "position:reverse", [Boolean(isMobile)]]);
  }
  syncCrispPosition();
  if (window.matchMedia) {
    var mq = window.matchMedia("(max-width: 861px)");
    if (mq.addEventListener) mq.addEventListener("change", syncCrispPosition);
    else if (mq.addListener) mq.addListener(syncCrispPosition);
  }

  /* Helper สำหรับเปิดแชทพร้อมข้อความสอบถามสินค้า */
  window.openCrispInquiry = function (product) {
    var msg = "";
    if (product && product.name) {
      var priceStr = (typeof product.price === "number" || product.price)
        ? Number(product.price).toLocaleString("th-TH") + " บาท"
        : "";
      msg = "สวัสดีครับ สอบถามสินค้า: " + product.name + (priceStr ? " (" + priceStr + ")" : "");
      if (product.category) msg += " [" + product.category + "]";
    }

    if (window.$crisp && typeof window.$crisp.push === "function") {
      try {
        if (msg) {
          window.$crisp.push(["set", "message:text", [msg]]);
        }
        window.$crisp.push(["do", "chat:open"]);
        return true;
      } catch (e) {
        /* fallback ด้านล่าง */
      }
    }
    return false;
  };

  /* โหลดสคริปต์ Crisp แบบ async */
  var d = document;
  var s = d.createElement("script");
  s.src = "https://client.crisp.chat/l.js";
  s.async = true;
  (d.head || d.getElementsByTagName("head")[0]).appendChild(s);
})();

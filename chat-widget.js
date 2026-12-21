/* =====================================================================
   chat-widget.js — ระบบแชทสดของร้าน IDEA SPORT ปัตตานี (Supabase RPC)
   - ใช้ Token ลับ 256-bit ต่อเครื่อง (แยกห้องแชทส่วนตัวลูกค้าแต่ละคน 100%)
   - ไม่ใช้ Crisp / ไม่ติด 451 / ไม่เกะกะหน้าจอมือถือ
   ===================================================================== */
(function () {
  "use strict";

  var cfg = window.IDEASPORT_SUPABASE;
  if (!cfg || !cfg.URL || !cfg.PUBLISHABLE_KEY) return;

  var BASE_URL = cfg.URL.replace(/\/+$/, "");
  var API_KEY = cfg.PUBLISHABLE_KEY;
  var TOKEN_KEY = "ideasport_chat_token_v1";
  var NAME_KEY = "ideasport_chat_name_v1";
  var CONTACT_KEY = "ideasport_chat_contact_v1";

  var CHAT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  var USER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  var SEND_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';

  function safeUrl(url) {
    var raw = String(url || "").trim();
    if (!raw || /[\u0000-\u001F\u007F]/.test(raw)) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) && raw.indexOf("//") !== 0) return raw;
    return "";
  }

  function svgFragment(markup) {
    var t = document.createElement("template");
    t.innerHTML = markup;
    return t.content.cloneNode(true);
  }

  function generateToken() {
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint8Array(32);
      window.crypto.getRandomValues(arr);
      return Array.prototype.map.call(arr, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    var fallback = "";
    for (var i = 0; i < 64; i++) fallback += Math.floor(Math.random() * 16).toString(16);
    return fallback;
  }

  function getStoredToken() {
    try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; }
  }
  function getOrCreateToken() {
    var tok = getStoredToken();
    if (tok && tok.length >= 32) return tok;
    tok = generateToken();
    try { localStorage.setItem(TOKEN_KEY, tok); } catch (e) {}
    return tok;
  }

  function getLocal(key) {
    try { return localStorage.getItem(key) || ""; } catch (e) { return ""; }
  }
  function setLocal(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  function formatTime(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
  }

  function formatPrice(val) {
    var n = Number(val);
    if (!isFinite(n)) return "";
    var hasDec = Math.round(n * 100) % 100 !== 0;
    return n.toLocaleString("th-TH", { minimumFractionDigits: hasDec ? 2 : 0, maximumFractionDigits: hasDec ? 2 : 0 });
  }

  function callRpc(name, payload) {
    return fetch(BASE_URL + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers: {
        apikey: API_KEY,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload || {})
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        if (!res.ok) {
          var msg = (data && (data.message || data.error)) || ("HTTP " + res.status);
          throw new Error(msg);
        }
        return data;
      });
    });
  }

  /* --- สร้าง DOM ของกล่องแชท --- */
  var launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "isc-launcher";
  launcher.setAttribute("aria-label", "เปิดกล่องแชทคุยกับร้าน IDEA SPORT");
  launcher.appendChild(svgFragment(CHAT_ICON));
  var launcherLbl = document.createElement("span");
  launcherLbl.textContent = "แชทกับร้าน";
  launcher.appendChild(launcherLbl);
  var badgeEl = document.createElement("span");
  badgeEl.className = "isc-badge";
  badgeEl.hidden = true;
  badgeEl.textContent = "0";
  launcher.appendChild(badgeEl);

  /* จุดแดงเล็กๆ บนปุ่มเมนูมือถือถ้ามีข้อความที่ร้านตอบกลับมาแล้ว */
  var fabDot = null;
  var fabBtn = document.getElementById("fabBtn");
  if (fabBtn) {
    fabDot = document.createElement("span");
    fabDot.className = "isc-fab-dot";
    fabDot.hidden = true;
    fabDot.setAttribute("aria-hidden", "true");
    fabBtn.appendChild(fabDot);
  }

  var panel = document.createElement("section");
  panel.className = "isc-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-label", "แชทสด IDEA SPORT ปัตตานี");
  panel.setAttribute("aria-hidden", "true");

  /* Header */
  var head = document.createElement("div");
  head.className = "isc-head";

  var headLeft = document.createElement("div");
  headLeft.className = "isc-head-left";
  var avatar = document.createElement("div");
  avatar.className = "isc-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "IS";
  var headTxt = document.createElement("div");
  var hTitle = document.createElement("h3");
  hTitle.className = "isc-head-title";
  hTitle.textContent = "IDEA SPORT ปัตตานี";
  var hSub = document.createElement("div");
  hSub.className = "isc-head-sub";
  var dot = document.createElement("span");
  dot.className = "isc-online-dot";
  hSub.appendChild(dot);
  hSub.appendChild(document.createTextNode("แชทสดกับแอดมินร้าน"));
  headTxt.appendChild(hTitle);
  headTxt.appendChild(hSub);
  headLeft.appendChild(avatar);
  headLeft.appendChild(headTxt);

  var headActs = document.createElement("div");
  headActs.className = "isc-head-actions";

  var profileBtn = document.createElement("button");
  profileBtn.type = "button";
  profileBtn.className = "isc-icon-btn";
  profileBtn.title = "ฝากชื่อ / เบอร์โทรหรือ LINE";
  profileBtn.setAttribute("aria-label", "ฝากชื่อหรือช่องทางติดต่อกลับ");
  profileBtn.appendChild(svgFragment(USER_ICON));

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "isc-icon-btn";
  closeBtn.title = "ปิดกล่องแชท";
  closeBtn.setAttribute("aria-label", "ปิดกล่องแชท");
  closeBtn.textContent = "×";

  headActs.appendChild(profileBtn);
  headActs.appendChild(closeBtn);
  head.appendChild(headLeft);
  head.appendChild(headActs);

  /* Profile Bar (optional) */
  var profileBar = document.createElement("div");
  profileBar.className = "isc-profile-bar";
  profileBar.hidden = true;

  var pRow = document.createElement("div");
  pRow.className = "isc-profile-row";
  var nameInp = document.createElement("input");
  nameInp.type = "text";
  nameInp.maxLength = 80;
  nameInp.placeholder = "ชื่อของคุณ (ไม่บังคับ)";
  nameInp.value = getLocal(NAME_KEY);
  var contactInp = document.createElement("input");
  contactInp.type = "text";
  contactInp.maxLength = 120;
  contactInp.placeholder = "เบอร์โทร หรือ LINE ID";
  contactInp.value = getLocal(CONTACT_KEY);
  pRow.appendChild(nameInp);
  pRow.appendChild(contactInp);

  var pFoot = document.createElement("div");
  pFoot.className = "isc-profile-foot";
  var pNote = document.createElement("span");
  pNote.textContent = "ฝากไว้เผื่อแอดมินติดต่อกลับ";
  var pSave = document.createElement("button");
  pSave.type = "button";
  pSave.className = "isc-profile-save";
  pSave.textContent = "บันทึก";
  pFoot.appendChild(pNote);
  pFoot.appendChild(pSave);

  profileBar.appendChild(pRow);
  profileBar.appendChild(pFoot);

  /* Error banner */
  var errBar = document.createElement("div");
  errBar.className = "isc-error";
  errBar.hidden = true;

  /* Messages area */
  var msgBox = document.createElement("div");
  msgBox.className = "isc-messages";
  msgBox.setAttribute("aria-live", "polite");

  /* Product attach preview */
  var attachBar = document.createElement("div");
  attachBar.className = "isc-attach";
  attachBar.hidden = true;
  var attachImg = document.createElement("img");
  attachImg.alt = "";
  var attachInfo = document.createElement("div");
  attachInfo.className = "isc-attach-info";
  var attachName = document.createElement("b");
  var attachPrice = document.createElement("span");
  attachInfo.appendChild(attachName);
  attachInfo.appendChild(attachPrice);
  var attachRm = document.createElement("button");
  attachRm.type = "button";
  attachRm.className = "isc-attach-rm";
  attachRm.setAttribute("aria-label", "นำสินค้าที่แนบออก");
  attachRm.textContent = "×";
  attachBar.appendChild(attachImg);
  attachBar.appendChild(attachInfo);
  attachBar.appendChild(attachRm);

  /* Input form */
  var form = document.createElement("form");
  form.className = "isc-form";
  var inputEl = document.createElement("textarea");
  inputEl.rows = 1;
  inputEl.maxLength = 2000;
  inputEl.placeholder = "พิมพ์ข้อความถึงร้าน...";
  inputEl.setAttribute("aria-label", "พิมพ์ข้อความถึงร้าน");
  var sendBtn = document.createElement("button");
  sendBtn.type = "submit";
  sendBtn.className = "isc-send";
  sendBtn.setAttribute("aria-label", "ส่งข้อความ");
  sendBtn.appendChild(svgFragment(SEND_ICON));
  form.appendChild(inputEl);
  form.appendChild(sendBtn);

  panel.appendChild(head);
  panel.appendChild(profileBar);
  panel.appendChild(errBar);
  panel.appendChild(msgBox);
  panel.appendChild(attachBar);
  panel.appendChild(form);

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  /* --- State --- */
  var state = {
    open: false,
    loaded: false,
    sending: false,
    messages: [],
    seenIds: Object.create(null),
    lastTs: null,
    attachedProduct: null,
    pollTimer: null
  };

  function showErr(msg) {
    if (!msg) { errBar.hidden = true; errBar.textContent = ""; return; }
    errBar.textContent = msg;
    errBar.hidden = false;
  }

  function setUnread(n) {
    var count = Number(n) || 0;
    badgeEl.hidden = count <= 0;
    badgeEl.textContent = count > 9 ? "9+" : String(count);
    if (fabDot) fabDot.hidden = count <= 0;
  }

  function setAttachedProduct(prod) {
    if (!prod || !prod.name) {
      state.attachedProduct = null;
      attachBar.hidden = true;
      return;
    }
    state.attachedProduct = {
      name: String(prod.name),
      price: prod.price !== undefined && prod.price !== null ? Number(prod.price) : null,
      category: String(prod.category || ""),
      image_url: safeUrl(prod.image_url)
    };
    if (state.attachedProduct.image_url) {
      attachImg.src = state.attachedProduct.image_url;
      attachImg.hidden = false;
    } else {
      attachImg.hidden = true;
    }
    attachName.textContent = state.attachedProduct.name;
    var pText = state.attachedProduct.price !== null && isFinite(state.attachedProduct.price)
      ? formatPrice(state.attachedProduct.price) + " บาท"
      : "";
    attachPrice.textContent = pText + (state.attachedProduct.category ? (pText ? " · " : "") + state.attachedProduct.category : "");
    attachBar.hidden = false;
  }
  attachRm.addEventListener("click", function () { setAttachedProduct(null); });

  function renderWelcome() {
    var wrap = document.createElement("div");
    wrap.className = "isc-msg admin";
    var bub = document.createElement("div");
    bub.className = "isc-bubble";
    bub.textContent = "สวัสดีครับ ยินดีต้อนรับสู่ IDEA SPORT ปัตตานี\nสอบถามสินค้าพร้อมส่ง หรือสั่งทำเสื้อพิมพ์ลาย พิมพ์คุยได้เลยครับ";
    wrap.appendChild(bub);

    var quick = document.createElement("div");
    quick.className = "isc-quick";
    ["สอบถามสินค้าพร้อมส่ง", "สั่งทำเสื้อทีม (10 ตัวขึ้นไป)", "สอบถามไซส์และเนื้อผ้า"].forEach(function (txt) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = txt;
      b.addEventListener("click", function () {
        inputEl.value = txt;
        sendCurrentMessage();
      });
      quick.appendChild(b);
    });
    wrap.appendChild(quick);
    return wrap;
  }

  function buildMessageEl(m) {
    var wrap = document.createElement("div");
    wrap.className = "isc-msg " + (m.sender === "admin" ? "admin" : "visitor");

    var bub = document.createElement("div");
    bub.className = "isc-bubble";

    if (m.product_meta && m.product_meta.name) {
      var pc = document.createElement("div");
      pc.className = "isc-prod-card";
      var imgSrc = safeUrl(m.product_meta.image_url);
      if (imgSrc) {
        var im = document.createElement("img");
        im.src = imgSrc;
        im.alt = String(m.product_meta.name);
        pc.appendChild(im);
      }
      var pi = document.createElement("div");
      var pb = document.createElement("b");
      pb.textContent = String(m.product_meta.name);
      pi.appendChild(pb);
      if (m.product_meta.price !== undefined && m.product_meta.price !== null) {
        var ps = document.createElement("span");
        ps.textContent = formatPrice(m.product_meta.price) + " บาท";
        pi.appendChild(ps);
      }
      pc.appendChild(pi);
      bub.appendChild(pc);
    }

    var textNode = document.createTextNode(String(m.body || ""));
    bub.appendChild(textNode);
    wrap.appendChild(bub);

    if (m.created_at) {
      var tm = document.createElement("span");
      tm.className = "isc-time";
      tm.textContent = (m.sender === "admin" ? "แอดมิน · " : "") + formatTime(m.created_at);
      wrap.appendChild(tm);
    }
    return wrap;
  }

  function scrollToBottom() {
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  function renderAllMessages() {
    msgBox.textContent = "";
    msgBox.appendChild(renderWelcome());
    state.messages.forEach(function (m) {
      msgBox.appendChild(buildMessageEl(m));
    });
    scrollToBottom();
  }

  function appendNewMessages(list) {
    var added = false;
    (list || []).forEach(function (m) {
      if (!m || !m.id || state.seenIds[m.id]) return;
      state.seenIds[m.id] = true;
      state.messages.push(m);
      if (!state.lastTs || m.created_at > state.lastTs) state.lastTs = m.created_at;
      if (state.loaded) msgBox.appendChild(buildMessageEl(m));
      added = true;
    });
    if (added && state.open) scrollToBottom();
  }

  function syncMessages(markRead) {
    var tok = getStoredToken();
    if (!tok) {
      if (!state.loaded) { state.loaded = true; renderAllMessages(); }
      return Promise.resolve();
    }
    return callRpc("chat_visitor_fetch", {
      p_token: tok,
      p_after: state.loaded ? state.lastTs : null,
      p_mark_read: Boolean(markRead)
    }).then(function (data) {
      if (!data) return;
      if (data.visitor_name && data.visitor_name !== "ลูกค้า" && !nameInp.value) {
        nameInp.value = data.visitor_name;
      }
      if (data.visitor_contact && !contactInp.value) {
        contactInp.value = data.visitor_contact;
      }
      if (!state.loaded) {
        state.loaded = true;
        state.messages = [];
        state.seenIds = Object.create(null);
        appendNewMessages(data.messages || []);
        renderAllMessages();
      } else if (data.messages && data.messages.length) {
        appendNewMessages(data.messages);
      }
      setUnread(state.open ? 0 : (data.unread_visitor || 0));
    }).catch(function () {
      /* ไม่รบกวนหน้าเว็บหลักเมื่อเน็ตสะดุด */
    });
  }

  function schedulePoll() {
    clearTimeout(state.pollTimer);
    if (document.hidden) return;
    if (!state.open && !getStoredToken()) return;
    var delay = state.open ? 3000 : 15000;
    state.pollTimer = setTimeout(function () {
      syncMessages(state.open).finally(schedulePoll);
    }, delay);
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      if (state.open || getStoredToken()) syncMessages(state.open).finally(schedulePoll);
    } else {
      clearTimeout(state.pollTimer);
    }
  });

  function openChat(product) {
    state.open = true;
    panel.classList.add("on");
    panel.setAttribute("aria-hidden", "false");
    launcher.classList.add("is-open");
    setUnread(0);
    showErr("");

    if (product && product.name) {
      setAttachedProduct(product);
      var pStr = (product.price !== undefined && product.price !== null) ? " (" + formatPrice(product.price) + " บาท)" : "";
      if (!inputEl.value.trim()) {
        inputEl.value = "สวัสดีครับ สอบถามสินค้า: " + product.name + pStr;
      }
    }

    syncMessages(true).finally(schedulePoll);
    setTimeout(function () { inputEl.focus(); }, 220);
  }

  function closeChat() {
    state.open = false;
    panel.classList.remove("on");
    panel.setAttribute("aria-hidden", "true");
    launcher.classList.remove("is-open");
    schedulePoll();
  }

  function sendCurrentMessage() {
    if (state.sending) return;
    var body = inputEl.value.trim();
    if (!body) return;
    showErr("");

    var tok = getOrCreateToken();
    var vName = nameInp.value.trim();
    var vContact = contactInp.value.trim();
    if (vName) setLocal(NAME_KEY, vName);
    if (vContact) setLocal(CONTACT_KEY, vContact);

    state.sending = true;
    sendBtn.disabled = true;

    callRpc("chat_visitor_send", {
      p_token: tok,
      p_body: body,
      p_visitor_name: vName || null,
      p_visitor_contact: vContact || null,
      p_page_url: location.pathname + location.hash,
      p_product_meta: state.attachedProduct
    }).then(function (res) {
      inputEl.value = "";
      inputEl.style.height = "auto";
      setAttachedProduct(null);
      if (!state.loaded) { state.loaded = true; renderAllMessages(); }
      if (res && res.message) appendNewMessages([res.message]);
      schedulePoll();
    }).catch(function (err) {
      showErr("ส่งข้อความไม่สำเร็จ: " + ((err && err.message) || "กรุณาลองใหม่"));
    }).finally(function () {
      state.sending = false;
      sendBtn.disabled = false;
      inputEl.focus();
    });
  }

  /* Events */
  launcher.addEventListener("click", function () { openChat(null); });
  closeBtn.addEventListener("click", closeChat);
  profileBtn.addEventListener("click", function () {
    profileBar.hidden = !profileBar.hidden;
    if (!profileBar.hidden) nameInp.focus();
  });

  pSave.addEventListener("click", function () {
    var vName = nameInp.value.trim();
    var vContact = contactInp.value.trim();
    setLocal(NAME_KEY, vName);
    setLocal(CONTACT_KEY, vContact);
    var tok = getStoredToken();
    if (tok) {
      callRpc("chat_visitor_update_info", {
        p_token: tok,
        p_visitor_name: vName || null,
        p_visitor_contact: vContact || ""
      }).catch(function () {});
    }
    pNote.textContent = "บันทึกข้อมูลติดต่อแล้ว ✓";
    setTimeout(function () {
      pNote.textContent = "ฝากไว้เผื่อแอดมินติดต่อกลับ";
      profileBar.hidden = true;
    }, 1100);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    sendCurrentMessage();
  });

  inputEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendCurrentMessage();
    }
  });
  inputEl.addEventListener("input", function () {
    inputEl.style.height = "auto";
    inputEl.style.height = Math.min(110, inputEl.scrollHeight) + "px";
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.open) closeChat();
  });

  /* ผูกกับทุกปุ่มบนหน้าเว็บที่มี data-open-chat (เช่น เมนูมือถือ "แชทสด" หรือปุ่มในส่วนติดต่อ) */
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-open-chat]");
    if (!trigger) return;
    e.preventDefault();
    openChat(null);
  });

  /* Expose Public API */
  window.IdeaSportChat = {
    open: openChat,
    close: closeChat
  };
  /* Alias เผื่อสคริปต์เดิมเรียกชื่อเก่า */
  window.openCrispInquiry = function (product) {
    openChat(product);
    return true;
  };

  /* ถ้าเคยคุยค้างไว้ ให้เช็กข้อความใหม่จากแอดมินเบาๆ ตอนเปิดเว็บ */
  if (getStoredToken()) {
    syncMessages(false).finally(schedulePoll);
  }
})();

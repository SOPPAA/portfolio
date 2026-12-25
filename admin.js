/* =====================================================================
   admin.js — ระบบจัดการสินค้าพร้อมราคา (Supabase Auth + Storage + DB)
   - ย่อขนาดรูปสูงสุด 1200px และแปลงเป็น .webp ก่อนอัปโหลด
   - ลบสินค้าโดยลบทั้งไฟล์รูปใน Storage และข้อมูลใน Database พร้อมกัน
   ===================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var cfg = window.IDEASPORT_SUPABASE;

  if (!cfg || !cfg.URL || !cfg.PUBLISHABLE_KEY || !window.supabase) {
    showAuthError("ไม่พบการตั้งค่า Supabase หรือไม่สามารถโหลด SDK ได้ กรุณารีเฟรชหน้านี้");
    return;
  }

  var BUCKET = cfg.BUCKET || "products";
  var TABLE = cfg.TABLE || "products";
  var sb = window.supabase.createClient(cfg.URL, cfg.PUBLISHABLE_KEY);

  /* --- ธีมสว่าง/มืด (ซิงก์กับหน้าหลักผ่าน localStorage) --- */
  function setTheme(t) {
    var safe = t === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = safe;
    $("themeBtn").textContent = safe === "dark" ? "☾" : "☀";
    try { localStorage.setItem("theme", safe); } catch (e) {}
  }
  var savedTheme = "light";
  try { savedTheme = localStorage.getItem("theme") || "light"; } catch (e) {}
  setTheme(savedTheme);
  $("themeBtn").addEventListener("click", function () {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  /* --- Helpers --- */
  var toastTimer = null;
  function showToast(msg, isError) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.toggle("err", Boolean(isError));
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, isError ? 4200 : 2800);
  }

  function showAuthError(msg) {
    var el = $("authError");
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.textContent = msg;
    el.hidden = false;
  }

  function showFormError(msg) {
    var el = $("formError");
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.textContent = msg;
    el.hidden = false;
  }

  function safeUrl(url) {
    var raw = String(url || "").trim();
    if (!raw || /[\u0000-\u001F\u007F]/.test(raw)) return "";
    if (/^https?:\/\//i.test(raw) || /^blob:/i.test(raw)) return raw;
    return "";
  }

  function formatBytes(bytes) {
    if (!isFinite(bytes) || bytes < 0) return "0 B";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function formatPrice(val) {
    var n = Number(val);
    if (!isFinite(n)) return "0";
    var hasDec = Math.round(n * 100) % 100 !== 0;
    return n.toLocaleString("th-TH", {
      minimumFractionDigits: hasDec ? 2 : 0,
      maximumFractionDigits: hasDec ? 2 : 0
    });
  }

  function formatThaiDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit" });
  }

  function randomId() {
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint8Array(6);
      window.crypto.getRandomValues(arr);
      return Array.prototype.map.call(arr, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    return Math.random().toString(36).slice(2, 10);
  }

  /* --- ย่อขนาดรูปและแปลงเป็น WebP ฝั่ง Browser --- */
  function compressImageToWebP(file, maxDim, quality) {
    maxDim = maxDim || 1200;
    quality = quality || 0.84;

    return new Promise(function (resolve, reject) {
      function drawAndExport(source, origW, origH, cleanup) {
        try {
          var scale = Math.min(1, maxDim / Math.max(origW, origH));
          var w = Math.max(1, Math.round(origW * scale));
          var h = Math.max(1, Math.round(origH * scale));

          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(source, 0, 0, w, h);
          if (cleanup) cleanup();

          canvas.toBlob(function (blob) {
            if (blob && blob.type === "image/webp") {
              resolve({ blob: blob, ext: "webp", width: w, height: h, mime: "image/webp" });
              return;
            }
            /* Fallback กรณีเบราว์เซอร์เก่าไม่รองรับการสร้าง image/webp */
            canvas.toBlob(function (jpgBlob) {
              if (!jpgBlob) { reject(new Error("ไม่สามารถแปลงไฟล์รูปภาพได้")); return; }
              resolve({ blob: jpgBlob, ext: "jpg", width: w, height: h, mime: "image/jpeg" });
            }, "image/jpeg", 0.86);
          }, "image/webp", quality);
        } catch (err) {
          if (cleanup) cleanup();
          reject(err);
        }
      }

      if (window.createImageBitmap) {
        window.createImageBitmap(file).then(function (bmp) {
          drawAndExport(bmp, bmp.width, bmp.height, function () { if (bmp.close) bmp.close(); });
        }).catch(function () {
          loadViaImgTag();
        });
      } else {
        loadViaImgTag();
      }

      function loadViaImgTag() {
        var objUrl = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          drawAndExport(img, img.naturalWidth || img.width, img.naturalHeight || img.height, function () {
            URL.revokeObjectURL(objUrl);
          });
        };
        img.onerror = function () {
          URL.revokeObjectURL(objUrl);
          reject(new Error("ไฟล์รูปภาพไม่ถูกต้องหรือไม่รองรับในเบราว์เซอร์นี้"));
        };
        img.src = objUrl;
      }
    });
  }

  /* --- State --- */
  var state = {
    session: null,
    products: [],
    preparedImage: null,   /* { blob, ext, width, height, mime, previewUrl, origSize } */
    editingProduct: null,  /* product object when editing, null when adding */
    pendingDelete: null
  };

  function clearPreparedImage() {
    if (state.preparedImage && state.preparedImage.previewUrl) {
      URL.revokeObjectURL(state.preparedImage.previewUrl);
    }
    state.preparedImage = null;
    $("prodImage").value = "";
    $("previewBox").hidden = true;
    $("dropzone").hidden = false;
    $("previewImg").removeAttribute("src");
    $("previewMetaText").textContent = "";
  }

  function openProductModal(product) {
    showFormError("");
    clearPreparedImage();
    state.editingProduct = product || null;

    if (product) {
      $("productModalTitle").textContent = "แก้ไขสินค้า";
      $("prodImageLabel").textContent = "รูปสินค้า (เลือกใหม่เฉพาะเมื่อต้องการเปลี่ยน)";
      $("submitBtnText").textContent = "บันทึกการแก้ไข";
      $("prodName").value = String(product.name || "");
      $("prodPrice").value = product.price !== undefined && product.price !== null ? String(product.price) : "";
      $("prodCategory").value = String(product.category || "เสื้อพร้อมส่ง");
      $("prodSort").value = String(Number(product.sort_order) || 0);
      $("prodDesc").value = String(product.description || "");

      if (product.image_url) {
        $("previewImg").src = safeUrl(product.image_url);
        $("previewMetaText").textContent = "รูปปัจจุบันบนระบบ (กด 'เปลี่ยนรูป' หากต้องการอัปโหลดใหม่)";
        $("previewBox").hidden = false;
        $("dropzone").hidden = true;
      }
    } else {
      $("productModalTitle").textContent = "เพิ่มสินค้าใหม่";
      $("prodImageLabel").textContent = "รูปสินค้า *";
      $("submitBtnText").textContent = "เพิ่มสินค้า";
      $("productForm").reset();
      $("prodCategory").value = "เสื้อพร้อมส่ง";
      $("prodSort").value = "0";
    }

    $("productModal").classList.add("on");
    setTimeout(function () { $("prodName").focus(); }, 60);
  }

  function closeProductModal() {
    $("productModal").classList.remove("on");
    state.editingProduct = null;
    clearPreparedImage();
    showFormError("");
  }

  $("openAddModalBtn").addEventListener("click", function () { openProductModal(null); });
  $("productModalClose").addEventListener("click", closeProductModal);
  $("productModalCancel").addEventListener("click", closeProductModal);
  $("productModal").addEventListener("click", function (e) {
    if (e.target === $("productModal")) closeProductModal();
  });

  function handleSelectedFile(file) {
    showFormError("");
    if (!file) return;
    if (!file.type || file.type.indexOf("image/") !== 0) {
      showFormError("กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, WebP)");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      showFormError("ไฟล์ต้นฉบับมีขนาดใหญ่เกิน 25 MB กรุณาเลือกรูปที่เล็กลง");
      return;
    }

    $("previewMetaText").textContent = "กำลังย่อขนาดและแปลงเป็น .webp...";
    $("previewBox").hidden = false;
    $("dropzone").hidden = true;

    compressImageToWebP(file, 1200, 0.84)
      .then(function (res) {
        if (state.preparedImage && state.preparedImage.previewUrl) {
          URL.revokeObjectURL(state.preparedImage.previewUrl);
        }
        var previewUrl = URL.createObjectURL(res.blob);
        state.preparedImage = {
          blob: res.blob,
          ext: res.ext,
          width: res.width,
          height: res.height,
          mime: res.mime,
          previewUrl: previewUrl,
          origSize: file.size
        };
        $("previewImg").src = previewUrl;
        var savedPct = file.size > 0 ? Math.max(0, Math.round((1 - res.blob.size / file.size) * 100)) : 0;
        $("previewMetaText").textContent = "";
        $("previewMetaText").appendChild(document.createTextNode(formatBytes(file.size) + " → "));
        var b = document.createElement("b");
        b.textContent = formatBytes(res.blob.size) + " (." + res.ext + ")";
        $("previewMetaText").appendChild(b);
        $("previewMetaText").appendChild(document.createTextNode(" · " + res.width + "×" + res.height + "px" + (savedPct > 0 ? " (-" + savedPct + "%)" : "")));
      })
      .catch(function (err) {
        clearPreparedImage();
        showFormError(err && err.message ? err.message : "ไม่สามารถประมวลผลรูปภาพได้");
      });
  }

  /* --- Dropzone events --- */
  $("prodImage").addEventListener("change", function (e) {
    if (e.target.files && e.target.files[0]) handleSelectedFile(e.target.files[0]);
  });
  $("previewClearBtn").addEventListener("click", clearPreparedImage);

  var dz = $("dropzone");
  ["dragenter", "dragover"].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add("drag"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove("drag"); });
  });
  dz.addEventListener("drop", function (e) {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSelectedFile(e.dataTransfer.files[0]);
    }
  });

  /* --- Auth UI --- */
  $("togglePassBtn").addEventListener("click", function () {
    var inp = $("loginPassword");
    var isPass = inp.type === "password";
    inp.type = isPass ? "text" : "password";
    $("togglePassBtn").textContent = isPass ? "🙈" : "👁";
  });

  $("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    showAuthError("");
    var email = $("loginEmail").value.trim();
    var password = $("loginPassword").value;
    if (!email || !password) {
      showAuthError("กรุณากรอกอีเมลและรหัสผ่านให้ครบถ้วน");
      return;
    }

    var btn = $("loginBtn");
    btn.disabled = true;
    btn.textContent = "กำลังเข้าสู่ระบบ...";

    sb.auth.signInWithPassword({ email: email, password: password })
      .then(function (res) {
        if (res.error) throw res.error;
        $("loginPassword").value = "";
        showToast("เข้าสู่ระบบเรียบร้อย ✓");
      })
      .catch(function (err) {
        var m = (err && err.message) ? err.message : "";
        if (/invalid login credentials/i.test(m)) {
          showAuthError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        } else if (/email not confirmed/i.test(m)) {
          showAuthError("อีเมลนี้ยังไม่ได้ยืนยัน กรุณายืนยันใน Supabase Dashboard ก่อนใช้งาน");
        } else {
          showAuthError("เข้าสู่ระบบไม่สำเร็จ: " + (m || "กรุณาลองใหม่"));
        }
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = "เข้าสู่ระบบ";
      });
  });

  $("logoutBtn").addEventListener("click", function () {
    sb.auth.signOut().then(function () {
      showToast("ออกจากระบบแล้ว");
    });
  });

  function applySession(session) {
    state.session = session;
    var authed = Boolean(session && session.user);
    $("authView").hidden = authed;
    $("dashView").hidden = !authed;
    $("logoutBtn").hidden = !authed;
    $("userEmailChip").hidden = !authed;

    if (authed) {
      $("userEmailChip").textContent = session.user.email || "Admin";
      loadProducts();
      initAdminChat();
    } else {
      state.products = [];
      clearPreparedImage();
      teardownAdminChat();
    }
  }

  sb.auth.getSession().then(function (res) {
    applySession(res && res.data ? res.data.session : null);
  });
  sb.auth.onAuthStateChange(function (_event, session) {
    applySession(session);
  });

  /* --- โหลดรายการสินค้า --- */
  function updateStatsAndCategoryFilter() {
    var total = state.products.length;
    var active = state.products.filter(function (p) { return p.is_active !== false; }).length;
    var cats = [];
    state.products.forEach(function (p) {
      var c = String(p.category || "").trim();
      if (c && cats.indexOf(c) === -1) cats.push(c);
    });

    $("statTotal").textContent = String(total);
    $("statActive").textContent = String(active);
    $("statCats").textContent = String(cats.length);

    var sel = $("filterCat");
    var prevVal = sel.value || "ALL";
    sel.textContent = "";
    var allOpt = document.createElement("option");
    allOpt.value = "ALL";
    allOpt.textContent = "ทุกหมวดหมู่ (" + total + ")";
    sel.appendChild(allOpt);
    cats.forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = cats.indexOf(prevVal) > -1 ? prevVal : "ALL";
  }

  function renderProducts() {
    var wrap = $("productList");
    var q = $("searchInput").value.trim().toLowerCase();
    var cat = $("filterCat").value || "ALL";

    var list = state.products.filter(function (p) {
      if (cat !== "ALL" && String(p.category || "").trim() !== cat) return false;
      if (!q) return true;
      var hay = (String(p.name || "") + " " + String(p.category || "") + " " + String(p.description || "")).toLowerCase();
      return hay.indexOf(q) > -1;
    });

    wrap.textContent = "";
    if (!list.length) {
      var empty = document.createElement("div");
      empty.className = "empty-box";
      empty.textContent = state.products.length
        ? "ไม่พบสินค้าที่ตรงกับคำค้นหา"
        : "ยังไม่มีสินค้าในระบบ — เพิ่มสินค้าชิ้นแรกจากฟอร์มด้านซ้ายได้เลย";
      wrap.appendChild(empty);
      return;
    }

    list.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "item-card" + (item.is_active === false ? " is-hidden" : "");

      var img = document.createElement("img");
      img.className = "item-thumb";
      img.loading = "lazy";
      img.src = safeUrl(item.image_url);
      img.alt = String(item.name || "");
      card.appendChild(img);

      var info = document.createElement("div");
      info.className = "item-info";

      var top = document.createElement("div");
      top.className = "item-top";
      var catEl = document.createElement("span");
      catEl.className = "item-cat";
      catEl.textContent = String(item.category || "ทั่วไป");
      top.appendChild(catEl);

      var stEl = document.createElement("span");
      stEl.className = "item-status";
      stEl.textContent = item.is_active === false ? "ซ่อนจากหน้าเว็บ" : "แสดงหน้าเว็บ";
      top.appendChild(stEl);
      info.appendChild(top);

      var nameEl = document.createElement("h3");
      nameEl.className = "item-name";
      nameEl.textContent = String(item.name || "");
      info.appendChild(nameEl);

      if (item.description && String(item.description).trim()) {
        var descEl = document.createElement("p");
        descEl.className = "item-desc";
        descEl.textContent = String(item.description).trim();
        info.appendChild(descEl);
      }

      var meta = document.createElement("div");
      meta.className = "item-meta";
      var priceEl = document.createElement("span");
      priceEl.className = "item-price";
      priceEl.textContent = formatPrice(item.price) + " บาท";
      meta.appendChild(priceEl);
      if (item.created_at) {
        var dateEl = document.createElement("span");
        dateEl.textContent = "เพิ่มเมื่อ " + formatThaiDate(item.created_at);
        meta.appendChild(dateEl);
      }
      info.appendChild(meta);
      card.appendChild(info);

      var actions = document.createElement("div");
      actions.className = "item-actions";

      var editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn o sm";
      editBtn.textContent = "แก้ไข";
      editBtn.addEventListener("click", function () { openProductModal(item); });
      actions.appendChild(editBtn);

      var toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "btn o sm";
      toggleBtn.textContent = item.is_active === false ? "เปิดแสดง" : "ซ่อนชั่วคราว";
      toggleBtn.addEventListener("click", function () { toggleVisibility(item, toggleBtn); });
      actions.appendChild(toggleBtn);

      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn danger-o sm";
      delBtn.textContent = "ลบสินค้า";
      delBtn.addEventListener("click", function () { openDeleteModal(item); });
      actions.appendChild(delBtn);

      card.appendChild(actions);
      wrap.appendChild(card);
    });
  }

  function loadProducts() {
    var wrap = $("productList");
    wrap.textContent = "";
    var loading = document.createElement("div");
    loading.className = "empty-box";
    loading.textContent = "กำลังโหลดรายการสินค้า...";
    wrap.appendChild(loading);

    sb.from(TABLE)
      .select("id,name,price,category,description,image_url,image_path,is_active,sort_order,created_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(function (res) {
        if (res.error) throw res.error;
        state.products = Array.isArray(res.data) ? res.data : [];
        updateStatsAndCategoryFilter();
        renderProducts();
      })
      .catch(function (err) {
        wrap.textContent = "";
        var errBox = document.createElement("div");
        errBox.className = "empty-box";
        errBox.textContent = "โหลดข้อมูลไม่สำเร็จ: " + ((err && err.message) || "กรุณาลองใหม่");
        wrap.appendChild(errBox);
      });
  }

  $("refreshBtn").addEventListener("click", loadProducts);
  $("searchInput").addEventListener("input", renderProducts);
  $("filterCat").addEventListener("change", renderProducts);

  /* --- เพิ่ม / แก้ไขสินค้า (อัปโหลด .webp + เปลี่ยนรูปอย่างปลอดภัยไม่ทิ้งไฟล์ค้าง) --- */
  $("productForm").addEventListener("submit", function (e) {
    e.preventDefault();
    showFormError("");

    var editing = state.editingProduct;
    var name = $("prodName").value.trim();
    var priceRaw = $("prodPrice").value.trim();
    var price = Number(priceRaw);
    var category = $("prodCategory").value.trim();
    var sortOrder = parseInt($("prodSort").value, 10);
    if (!isFinite(sortOrder) || sortOrder < 0) sortOrder = 0;
    var description = $("prodDesc").value.trim();
    var hasNewImage = Boolean(state.preparedImage && state.preparedImage.blob);

    if (!editing && !hasNewImage) {
      showFormError("กรุณาเลือกรูปสินค้าก่อนบันทึก");
      return;
    }
    if (!name) {
      showFormError("กรุณากรอกชื่อสินค้า");
      $("prodName").focus();
      return;
    }
    if (priceRaw === "" || !isFinite(price) || price < 0) {
      showFormError("กรุณากรอกราคาเป็นตัวเลขตั้งแต่ 0 ขึ้นไป");
      $("prodPrice").focus();
      return;
    }
    if (!category) {
      showFormError("กรุณาระบุหมวดหมู่สินค้า");
      $("prodCategory").focus();
      return;
    }

    var btn = $("submitBtn");
    var btnText = $("submitBtnText");
    btn.disabled = true;

    var uploadedPath = null;
    var oldImagePath = editing && editing.image_path ? editing.image_path : null;

    var uploadPromise = hasNewImage
      ? (function () {
          btnText.textContent = "กำลังอัปโหลดรูป (.webp)...";
          var img = state.preparedImage;
          var imagePath = "items/" + Date.now() + "-" + randomId() + "." + img.ext;
          return sb.storage
            .from(BUCKET)
            .upload(imagePath, img.blob, {
              contentType: img.mime,
              cacheControl: "31536000",
              upsert: false
            })
            .then(function (upRes) {
              if (upRes.error) throw upRes.error;
              uploadedPath = imagePath;
              var pub = sb.storage.from(BUCKET).getPublicUrl(imagePath);
              var imageUrl = pub && pub.data ? pub.data.publicUrl : "";
              if (!imageUrl) throw new Error("ไม่สามารถสร้างลิงก์รูปภาพได้");
              return { image_url: imageUrl, image_path: imagePath };
            });
        })()
      : Promise.resolve(null);

    uploadPromise
      .then(function (imgInfo) {
        btnText.textContent = editing ? "กำลังบันทึกการแก้ไข..." : "กำลังบันทึกข้อมูลสินค้า...";
        var payload = {
          name: name,
          price: price,
          category: category,
          description: description,
          sort_order: sortOrder
        };
        if (imgInfo) {
          payload.image_url = imgInfo.image_url;
          payload.image_path = imgInfo.image_path;
        }
        if (editing) {
          return sb.from(TABLE).update(payload).eq("id", editing.id);
        }
        payload.is_active = true;
        return sb.from(TABLE).insert(payload);
      })
      .then(function (dbRes) {
        if (dbRes.error) throw dbRes.error;
        /* ถ้าเป็นการแก้ไขและอัปโหลดรูปใหม่สำเร็จ ให้ลบรูปเก่าออกจาก Storage เพื่อไม่ให้เหลือไฟล์ค้าง */
        if (editing && uploadedPath && oldImagePath && oldImagePath !== uploadedPath) {
          sb.storage.from(BUCKET).remove([oldImagePath]).catch(function () {});
        }
        closeProductModal();
        showToast(editing ? "บันทึกการแก้ไขสินค้าเรียบร้อย ✓" : "เพิ่มสินค้าพร้อมรูป .webp เรียบร้อย ✓");
        loadProducts();
      })
      .catch(function (err) {
        /* Rollback: ถ้าอัปโหลดรูปใหม่ขึ้น Storage แล้วแต่บันทึก DB พลาด ให้ลบรูปใหม่ทิ้งทันที */
        if (uploadedPath) {
          sb.storage.from(BUCKET).remove([uploadedPath]).catch(function () {});
        }
        showFormError("บันทึกไม่สำเร็จ: " + ((err && err.message) || "กรุณาลองใหม่"));
      })
      .finally(function () {
        btn.disabled = false;
        btnText.textContent = state.editingProduct ? "บันทึกการแก้ไข" : "เพิ่มสินค้า";
      });
  });

  /* --- ซ่อน / แสดงสินค้า --- */
  function toggleVisibility(item, btn) {
    btn.disabled = true;
    var nextActive = item.is_active === false;
    sb.from(TABLE)
      .update({ is_active: nextActive })
      .eq("id", item.id)
      .then(function (res) {
        if (res.error) throw res.error;
        item.is_active = nextActive;
        updateStatsAndCategoryFilter();
        renderProducts();
        showToast(nextActive ? "เปิดแสดงสินค้าบนหน้าเว็บแล้ว ✓" : "ซ่อนสินค้าจากหน้าเว็บแล้ว");
      })
      .catch(function (err) {
        btn.disabled = false;
        showToast("อัปเดตสถานะไม่สำเร็จ: " + ((err && err.message) || ""), true);
      });
  }

  /* --- ลบสินค้า (ลบทั้งไฟล์รูปใน Storage และข้อมูลใน Database พร้อมกัน) --- */
  function openDeleteModal(item) {
    state.pendingDelete = item;
    $("delModalImg").src = safeUrl(item.image_url);
    $("delModalImg").alt = String(item.name || "");
    $("delModalName").textContent = String(item.name || "");
    $("delModalMeta").textContent = formatPrice(item.price) + " บาท · " + String(item.category || "");
    $("deleteModal").classList.add("on");
    $("delConfirmBtn").focus();
  }

  function closeDeleteModal() {
    $("deleteModal").classList.remove("on");
    state.pendingDelete = null;
  }

  $("delCancelBtn").addEventListener("click", closeDeleteModal);
  $("delCloseBtn").addEventListener("click", closeDeleteModal);
  $("deleteModal").addEventListener("click", function (e) {
    if (e.target === $("deleteModal")) closeDeleteModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if ($("deleteModal").classList.contains("on")) closeDeleteModal();
      else if ($("productModal").classList.contains("on")) closeProductModal();
    }
  });

  $("delConfirmBtn").addEventListener("click", function () {
    var item = state.pendingDelete;
    if (!item) return;

    var btn = $("delConfirmBtn");
    btn.disabled = true;
    btn.textContent = "กำลังลบไฟล์และข้อมูล...";

    var removeStoragePromise = item.image_path
      ? sb.storage.from(BUCKET).remove([item.image_path]).then(function (stRes) {
          if (stRes.error) throw stRes.error;
        })
      : Promise.resolve();

    removeStoragePromise
      .then(function () {
        return sb.from(TABLE).delete().eq("id", item.id);
      })
      .then(function (dbRes) {
        if (dbRes.error) throw dbRes.error;
        state.products = state.products.filter(function (p) { return p.id !== item.id; });
        updateStatsAndCategoryFilter();
        renderProducts();
        closeDeleteModal();
        showToast("ลบสินค้าและไฟล์รูปออกจาก Storage เรียบร้อย ✓");
      })
      .catch(function (err) {
        showToast("ลบไม่สำเร็จ: " + ((err && err.message) || "กรุณาลองใหม่"), true);
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = "ลบสินค้าและรูปถาวร";
      });
  });

  /* =====================================================================
     ระบบแชทลูกค้าในหน้า Admin (Supabase Realtime + ตอบกลับทันที)
     ===================================================================== */
  var BASE_TITLE = document.title;
  var chatState = {
    activeTab: "products",
    sessions: [],
    activeSessionId: null,
    messages: [],
    seenMsgIds: Object.create(null),
    filter: "ALL",
    soundOn: true,
    channel: null,
    fallbackTimer: null,
    sending: false
  };

  function playChime() {
    if (!chatState.soundOn) return;
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(784, ctx.currentTime);
      osc.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.29);
    } catch (e) {}
  }

  function formatRelTime(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var diffMin = Math.floor((Date.now() - d.getTime()) / 60000);
    if (diffMin < 1) return "เมื่อสักครู่";
    if (diffMin < 60) return diffMin + " นาทีที่แล้ว";
    var diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
    return d.toLocaleDateString("th-TH", { day: "numeric", month: "short" });
  }

  function formatMsgClock(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
  }

  function switchAdminTab(tab) {
    chatState.activeTab = tab;
    var isChat = tab === "chat";
    $("tabProductsBtn").classList.toggle("on", !isChat);
    $("tabProductsBtn").setAttribute("aria-selected", !isChat ? "true" : "false");
    $("tabChatBtn").classList.toggle("on", isChat);
    $("tabChatBtn").setAttribute("aria-selected", isChat ? "true" : "false");
    $("tabProductsPane").hidden = isChat;
    $("tabChatPane").hidden = !isChat;
    $("openAddModalBtn").hidden = isChat;
    if (isChat) {
      loadChatSessions();
      if (chatState.activeSessionId) scrollChatBottom();
    }
  }

  $("tabProductsBtn").addEventListener("click", function () { switchAdminTab("products"); });
  $("tabChatBtn").addEventListener("click", function () { switchAdminTab("chat"); });

  $("chatSoundBtn").addEventListener("click", function () {
    chatState.soundOn = !chatState.soundOn;
    $("chatSoundBtn").textContent = chatState.soundOn ? "🔔 เสียงเปิด" : "🔕 ปิดเสียง";
    if (chatState.soundOn) playChime();
  });

  $("chatRefreshBtn").addEventListener("click", function () {
    loadChatSessions();
    if (chatState.activeSessionId) loadChatMessages(chatState.activeSessionId);
  });

  $("chatFilterRow").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-cfilter]");
    if (!btn) return;
    chatState.filter = btn.dataset.cfilter;
    $("chatFilterRow").querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("on", b === btn);
    });
    renderChatSessions();
  });

  $("chatBackBtn").addEventListener("click", function () {
    chatState.activeSessionId = null;
    $("chatShell").classList.remove("has-active");
    $("chatEmptyState").hidden = false;
    $("chatThreadActive").hidden = true;
    renderChatSessions();
  });

  $("chatQuickReplies").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-reply]");
    if (!btn) return;
    var inp = $("chatReplyInput");
    inp.value = btn.dataset.reply || "";
    inp.focus();
  });

  function updateUnreadBadge() {
    var totalUnread = chatState.sessions.reduce(function (sum, s) {
      return sum + (Number(s.unread_admin) || 0);
    }, 0);
    var badge = $("chatUnreadBadge");
    badge.hidden = totalUnread <= 0;
    badge.textContent = totalUnread > 99 ? "99+" : String(totalUnread);
    document.title = totalUnread > 0 ? "(" + totalUnread + ") " + BASE_TITLE : BASE_TITLE;
  }

  function renderChatSessions() {
    var wrap = $("chatSessionList");
    var list = chatState.sessions.filter(function (s) {
      if (chatState.filter === "UNREAD") return (Number(s.unread_admin) || 0) > 0;
      if (chatState.filter === "OPEN") return s.status !== "resolved";
      if (chatState.filter === "RESOLVED") return s.status === "resolved";
      return true;
    });

    wrap.textContent = "";
    if (!list.length) {
      var empty = document.createElement("div");
      empty.className = "empty-box";
      empty.textContent = chatState.sessions.length
        ? "ไม่มีห้องแชทในหมวดนี้"
        : "ยังไม่มีข้อความจากลูกค้า — เมื่อลูกค้าทักจากหน้าเว็บ ข้อความจะเด้งขึ้นมาที่นี่ทันที";
      wrap.appendChild(empty);
      return;
    }

    list.forEach(function (s) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-sess-item" + (s.id === chatState.activeSessionId ? " on" : "");

      var top = document.createElement("div");
      top.className = "chat-sess-top";
      var nm = document.createElement("span");
      nm.className = "chat-sess-name";
      nm.textContent = String(s.visitor_name || "ลูกค้า");
      var tm = document.createElement("span");
      tm.className = "chat-sess-time";
      tm.textContent = formatRelTime(s.last_message_at || s.created_at);
      top.appendChild(nm);
      top.appendChild(tm);
      btn.appendChild(top);

      var prev = document.createElement("div");
      prev.className = "chat-sess-preview";
      prev.textContent = String(s.last_message || "(ยังไม่มีข้อความ)");
      btn.appendChild(prev);

      var foot = document.createElement("div");
      foot.className = "chat-sess-foot";
      var ct = document.createElement("span");
      ct.className = "chat-sess-contact";
      ct.textContent = s.visitor_contact ? String(s.visitor_contact) : (s.page_url || "/");
      foot.appendChild(ct);

      var unread = Number(s.unread_admin) || 0;
      if (unread > 0) {
        var ub = document.createElement("span");
        ub.className = "chat-pill unread";
        ub.textContent = unread + " ใหม่";
        foot.appendChild(ub);
      } else if (s.status === "resolved") {
        var rb = document.createElement("span");
        rb.className = "chat-pill resolved";
        rb.textContent = "จบเคส";
        foot.appendChild(rb);
      }
      btn.appendChild(foot);

      btn.addEventListener("click", function () { openChatSession(s.id); });
      wrap.appendChild(btn);
    });
  }

  function scrollChatBottom() {
    var box = $("chatMessages");
    box.scrollTop = box.scrollHeight;
  }

  function buildAdminMessageEl(m) {
    var wrap = document.createElement("div");
    wrap.className = "chat-msg " + (m.sender === "admin" ? "admin" : "visitor");

    var bub = document.createElement("div");
    bub.className = "chat-bub";

    if (m.product_meta && m.product_meta.name) {
      var pr = document.createElement("div");
      pr.className = "chat-prod-ref";
      var imSrc = safeUrl(m.product_meta.image_url);
      if (imSrc) {
        var im = document.createElement("img");
        im.src = imSrc;
        im.alt = String(m.product_meta.name);
        pr.appendChild(im);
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
      pr.appendChild(pi);
      bub.appendChild(pr);
    }

    bub.appendChild(document.createTextNode(String(m.body || "")));
    wrap.appendChild(bub);

    var tm = document.createElement("span");
    tm.className = "chat-msg-time";
    tm.textContent = (m.sender === "admin" ? "คุณ · " : "ลูกค้า · ") + formatMsgClock(m.created_at);
    wrap.appendChild(tm);
    return wrap;
  }

  function updateThreadHeader(sess) {
    if (!sess) return;
    $("chatActiveName").textContent = String(sess.visitor_name || "ลูกค้า");
    var parts = [];
    if (sess.visitor_contact) parts.push("ติดต่อ: " + sess.visitor_contact);
    if (sess.page_url) parts.push("หน้า: " + sess.page_url);
    $("chatActiveMeta").textContent = parts.join(" · ") || "ผู้เยี่ยมชมหน้าเว็บ";
    $("chatResolveBtn").textContent = sess.status === "resolved" ? "เปิดแชทอีกครั้ง" : "จบเคส";
  }

  function renderChatMessages() {
    var box = $("chatMessages");
    box.textContent = "";
    if (!chatState.messages.length) {
      var emp = document.createElement("div");
      emp.className = "empty-box";
      emp.textContent = "ยังไม่มีข้อความในห้องนี้";
      box.appendChild(emp);
      return;
    }
    chatState.messages.forEach(function (m) {
      box.appendChild(buildAdminMessageEl(m));
    });
    scrollChatBottom();
  }

  function loadChatSessions() {
    if (!state.session) return Promise.resolve();
    return sb.from("chat_sessions")
      .select("id,visitor_name,visitor_contact,page_url,last_message,last_message_at,unread_admin,status,created_at")
      .order("last_message_at", { ascending: false })
      .limit(100)
      .then(function (res) {
        if (res.error) throw res.error;
        chatState.sessions = Array.isArray(res.data) ? res.data : [];
        updateUnreadBadge();
        renderChatSessions();
        if (chatState.activeSessionId) {
          var cur = chatState.sessions.find(function (s) { return s.id === chatState.activeSessionId; });
          if (cur) updateThreadHeader(cur);
        }
      })
      .catch(function () {});
  }

  function loadChatMessages(sessionId) {
    return sb.from("chat_messages")
      .select("id,session_id,sender,body,product_meta,created_at")
      .eq("session_id", sessionId)
      .order("created_at", { ascending: true })
      .limit(200)
      .then(function (res) {
        if (res.error) throw res.error;
        if (chatState.activeSessionId !== sessionId) return;
        chatState.messages = Array.isArray(res.data) ? res.data : [];
        chatState.seenMsgIds = Object.create(null);
        chatState.messages.forEach(function (m) { chatState.seenMsgIds[m.id] = true; });
        renderChatMessages();
      })
      .catch(function (err) {
        showToast("โหลดข้อความไม่สำเร็จ: " + ((err && err.message) || ""), true);
      });
  }

  function markSessionRead(sessionId) {
    var sess = chatState.sessions.find(function (s) { return s.id === sessionId; });
    if (!sess || !(Number(sess.unread_admin) > 0)) return;
    sess.unread_admin = 0;
    updateUnreadBadge();
    renderChatSessions();
    sb.from("chat_sessions").update({ unread_admin: 0 }).eq("id", sessionId).then(function () {});
  }

  function openChatSession(sessionId) {
    chatState.activeSessionId = sessionId;
    var sess = chatState.sessions.find(function (s) { return s.id === sessionId; });
    $("chatShell").classList.add("has-active");
    $("chatEmptyState").hidden = true;
    $("chatThreadActive").hidden = false;
    updateThreadHeader(sess);
    renderChatSessions();
    markSessionRead(sessionId);
    loadChatMessages(sessionId).then(function () {
      $("chatReplyInput").focus();
    });
  }

  function sendAdminReply() {
    if (chatState.sending || !chatState.activeSessionId) return;
    var inp = $("chatReplyInput");
    var body = inp.value.trim();
    if (!body) return;

    chatState.sending = true;
    var sendBtn = $("chatReplySendBtn");
    sendBtn.disabled = true;
    var sid = chatState.activeSessionId;

    sb.from("chat_messages")
      .insert({ session_id: sid, sender: "admin", body: body })
      .select("id,session_id,sender,body,product_meta,created_at")
      .single()
      .then(function (res) {
        if (res.error) throw res.error;
        inp.value = "";
        inp.style.height = "auto";
        if (res.data && !chatState.seenMsgIds[res.data.id]) {
          chatState.seenMsgIds[res.data.id] = true;
          chatState.messages.push(res.data);
          $("chatMessages").appendChild(buildAdminMessageEl(res.data));
          scrollChatBottom();
        }
        loadChatSessions();
      })
      .catch(function (err) {
        showToast("ส่งข้อความไม่สำเร็จ: " + ((err && err.message) || ""), true);
      })
      .finally(function () {
        chatState.sending = false;
        sendBtn.disabled = false;
        inp.focus();
      });
  }

  $("chatReplyForm").addEventListener("submit", function (e) {
    e.preventDefault();
    sendAdminReply();
  });
  $("chatReplyInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendAdminReply();
    }
  });
  $("chatReplyInput").addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = Math.min(120, this.scrollHeight) + "px";
  });

  $("chatResolveBtn").addEventListener("click", function () {
    var sid = chatState.activeSessionId;
    var sess = chatState.sessions.find(function (s) { return s.id === sid; });
    if (!sess) return;
    var nextStatus = sess.status === "resolved" ? "open" : "resolved";
    sb.from("chat_sessions")
      .update({ status: nextStatus, unread_admin: 0 })
      .eq("id", sid)
      .then(function (res) {
        if (res.error) throw res.error;
        sess.status = nextStatus;
        sess.unread_admin = 0;
        updateThreadHeader(sess);
        updateUnreadBadge();
        renderChatSessions();
        showToast(nextStatus === "resolved" ? "บันทึกสถานะจบเคสแล้ว ✓" : "เปิดห้องแชทอีกครั้งแล้ว");
      })
      .catch(function (err) {
        showToast("อัปเดตสถานะไม่สำเร็จ: " + ((err && err.message) || ""), true);
      });
  });

  $("chatDeleteBtn").addEventListener("click", function () {
    var sid = chatState.activeSessionId;
    var sess = chatState.sessions.find(function (s) { return s.id === sid; });
    if (!sess) return;
    if (!window.confirm("ต้องการลบห้องแชทของ \"" + (sess.visitor_name || "ลูกค้า") + "\" และข้อความทั้งหมดอย่างถาวรใช่ไหม?")) return;

    sb.from("chat_sessions")
      .delete()
      .eq("id", sid)
      .then(function (res) {
        if (res.error) throw res.error;
        chatState.sessions = chatState.sessions.filter(function (s) { return s.id !== sid; });
        chatState.activeSessionId = null;
        chatState.messages = [];
        $("chatShell").classList.remove("has-active");
        $("chatEmptyState").hidden = false;
        $("chatThreadActive").hidden = true;
        updateUnreadBadge();
        renderChatSessions();
        showToast("ลบห้องแชทเรียบร้อย ✓");
      })
      .catch(function (err) {
        showToast("ลบแชทไม่สำเร็จ: " + ((err && err.message) || ""), true);
      });
  });

  function teardownAdminChat() {
    if (chatState.channel) {
      try { sb.removeChannel(chatState.channel); } catch (e) {}
      chatState.channel = null;
    }
    clearInterval(chatState.fallbackTimer);
    chatState.fallbackTimer = null;
    chatState.sessions = [];
    chatState.activeSessionId = null;
    chatState.messages = [];
    updateUnreadBadge();
  }

  function initAdminChat() {
    teardownAdminChat();
    loadChatSessions();

    chatState.channel = sb
      .channel("ideasport-admin-chat")
      .on("postgres_changes", { event: "*", schema: "public", table: "chat_sessions" }, function () {
        loadChatSessions();
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "chat_messages" }, function (payload) {
        var m = payload && payload.new;
        if (!m) return;
        if (m.sender === "visitor") {
          playChime();
          if (chatState.activeTab !== "chat" || chatState.activeSessionId !== m.session_id) {
            showToast("มีข้อความใหม่จากลูกค้า!");
          }
        }
        if (m.session_id === chatState.activeSessionId && !chatState.seenMsgIds[m.id]) {
          chatState.seenMsgIds[m.id] = true;
          chatState.messages.push(m);
          if (chatState.messages.length === 1) {
            renderChatMessages();
          } else {
            $("chatMessages").appendChild(buildAdminMessageEl(m));
            scrollChatBottom();
          }
          if (m.sender === "visitor" && chatState.activeTab === "chat") {
            markSessionRead(m.session_id);
          }
        }
        loadChatSessions();
      })
      .subscribe();

    /* สำรองซิงก์เบาๆ ทุก 15 วินาที เผื่อกรณีพักหน้าจอแล้ว WebSocket หลุดชั่วคราว */
    chatState.fallbackTimer = setInterval(function () {
      if (!document.hidden && state.session) loadChatSessions();
    }, 15000);
  }
})();

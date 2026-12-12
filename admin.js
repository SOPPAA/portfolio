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
    } else {
      state.products = [];
      clearPreparedImage();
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

  /* --- เพิ่มสินค้าใหม่ (อัปโหลด .webp ขึ้น Storage + บันทึกลง Database) --- */
  $("productForm").addEventListener("submit", function (e) {
    e.preventDefault();
    showFormError("");

    var name = $("prodName").value.trim();
    var priceRaw = $("prodPrice").value.trim();
    var price = Number(priceRaw);
    var category = $("prodCategory").value.trim();
    var description = $("prodDesc").value.trim();

    if (!state.preparedImage || !state.preparedImage.blob) {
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
    btnText.textContent = "กำลังอัปโหลดรูป (.webp)...";

    var img = state.preparedImage;
    var imagePath = "items/" + Date.now() + "-" + randomId() + "." + img.ext;
    var uploadedPath = null;

    sb.storage
      .from(BUCKET)
      .upload(imagePath, img.blob, {
        contentType: img.mime,
        cacheControl: "31536000",
        upsert: false
      })
      .then(function (upRes) {
        if (upRes.error) throw upRes.error;
        uploadedPath = imagePath;
        btnText.textContent = "กำลังบันทึกข้อมูลสินค้า...";

        var pub = sb.storage.from(BUCKET).getPublicUrl(imagePath);
        var imageUrl = pub && pub.data ? pub.data.publicUrl : "";
        if (!imageUrl) throw new Error("ไม่สามารถสร้างลิงก์รูปภาพได้");

        return sb.from(TABLE).insert({
          name: name,
          price: price,
          category: category,
          description: description,
          image_url: imageUrl,
          image_path: imagePath,
          is_active: true
        });
      })
      .then(function (insRes) {
        if (insRes.error) throw insRes.error;
        $("productForm").reset();
        $("prodCategory").value = category;
        clearPreparedImage();
        showToast("เพิ่มสินค้าพร้อมรูป .webp เรียบร้อย ✓");
        loadProducts();
      })
      .catch(function (err) {
        /* ถ้าอัปโหลดรูปขึ้น Storage แล้ว แต่บันทึกลง DB พลาด ให้ลบรูปทิ้งเพื่อไม่ให้เหลือไฟล์ขยะ */
        if (uploadedPath) {
          sb.storage.from(BUCKET).remove([uploadedPath]).catch(function () {});
        }
        showFormError("บันทึกไม่สำเร็จ: " + ((err && err.message) || "กรุณาลองใหม่"));
      })
      .finally(function () {
        btn.disabled = false;
        btnText.textContent = "เพิ่มสินค้า";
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
  $("deleteModal").addEventListener("click", function (e) {
    if (e.target === $("deleteModal")) closeDeleteModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && $("deleteModal").classList.contains("on")) closeDeleteModal();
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
})();

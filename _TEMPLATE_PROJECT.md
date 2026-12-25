# 📋 Project Board & State Management (Antigravity)

> **โปรเจกต์:** IDEA SPORT Pattani — Portfolio & Storefront Website (`SOPPAA/portfolio`)  
> **โดเมนจริง:** `https://ideasportpattani.com` (Cloudflare Workers Static Assets)  
> **Supabase Project:** `ideasport-portfolio` (`tlfynltgfnxhabesislj` · Region `ap-southeast-1` Singapore · Free plan)  
> **เป้าหมายหลัก:** พัฒนาหน้าร้านสินค้า ระบบแชทสดของร้านเอง โครงสร้าง Multi-Page ที่รองรับ SEO/AEO และระบบหลังบ้าน (`admin.html`) พร้อมชุดทดสอบอัตโนมัติก่อนส่งงาน  
> **อัปเดตล่าสุด:** 2026-12-25  

---

## 📌 กฎเหล็กในการทำงานร่วมกับ AI (Golden Rules)
1. **โฟกัสทีละอย่าง (WIP = 1):** AI ทำงานเฉพาะการ์ดในหัวข้อ `DOING` ทีละ 1 ชิ้นเท่านั้น ห้ามสลับไปทำเรื่องอื่นจนกว่าจะเสร็จ
2. **บันทึกสถานะเสมอ (State Persistence):** ทุกครั้งที่งานสำเร็จ หรือผู้ใช้สั่งพัก/ปิดงาน AI ต้องอัปเดตไฟล์นี้เสมอ
3. **บริหารจัดการเครดิต (Credit Management):** ซอยงานเป็นขั้นตอนย่อย (Subtasks) และทำทีละขั้นเพื่อประหยัด Token
4. **ผ่าน Developer Test Gate ทุกครั้ง:** รัน `node tests/verify-all.js` ให้ผ่าน 100% ก่อน Push / เปิด PR เสมอ

---

## 🔄 DOING (กำลังทำ - บังคับ WIP = 1)
> *โซนลงมือทำ: ดึงมาจาก TODO ทีละ 1 รายการเท่านั้น พร้อมแตก Subtasks*

* *(ว่าง — รอตรวจพรีวิวและเมิร์จ PR `feat/multipage-seo-aeo-bottom-nav` ของงาน `#10` ก่อนหยิบ `#9` ขึ้นมาทำ)*

---

## 📋 TODO (คิวงานที่ต้องทำถัดไป)
> *โซนที่ผู้ใช้กำหนด: ใส่รายการงานที่ต้องการให้ AI หยิบมาทำตามลำดับ*

- [ ] **[#9] ปรับโครงสร้างหน้าแอดมิน (`admin.html` / `admin.js`) + เพิ่มฟังก์ชันแก้ไขสินค้า** `#ui` `#admin` `#refactor` `#feature`
  - **9.1 เพิ่มปุ่ม "แก้ไขสินค้า":** แก้ไขสินค้าที่ลงไปแล้วได้ครบทุกช่อง (ชื่อสินค้า, ราคา, หมวดหมู่, รายละเอียดเพิ่มเติม, และเปลี่ยนรูปสินค้าใหม่พร้อมแปลง `.webp` อัตโนมัติ + ลบรูปเก่าใน Storage ออกให้ไม่เหลือไฟล์ค้าง)
  - **9.2 ปรับโครงสร้าง Layout หน้าแอดมิน:** จัดระเบียบหน้าจัดการสินค้าและหน้าแชทลูกค้าให้ใช้งานสะดวกขึ้นทั้งเดสก์ท็อปและมือถือ *(รอรับรายละเอียดจุดที่อยากปรับเพิ่มจากเจ้าของร้าน)*

- [ ] **[#12] ตั้งอายุจัดเก็บและลบแชทเก่าอัตโนมัติ (60 วัน)** `#chat` `#supabase` `#privacy`
  - ตั้งค่า `pg_cron` บน Supabase ให้ลบห้องแชท (`chat_sessions` + `chat_messages` แบบ cascade) ที่ไม่มีความเคลื่อนไหวเกิน **60 วัน** ทุกคืนเวลา 03:00 น. (PDPA + ประหยัดพื้นที่)

- [ ] **[#11] ทำระบบแจ้งเตือนเข้ามือถือผ่าน LINE (LINE Messaging API) เมื่อลูกค้าทักแชท** `#feature` `#notification` `#backend`
  - แจ้งเตือนแอดมินเข้าแอป LINE ทันทีที่มีข้อความใหม่ใน `public.chat_messages` โดยใช้ Supabase Edge Function + `pg_net` Trigger (พร้อม cooldown กันส่งรัว และแนบลิงก์เปิด `admin.html`)

- [ ] **[#13] รายการปรับปรุงเพิ่มเติมอื่นๆ (รอระบุรายละเอียด)** `#enhancement`
  - เตรียมรองรับฟีเจอร์/จุดแก้เพิ่มเติมที่เจ้าของร้านจะแจ้งเพิ่มในรอบถัดไป

---

## 💡 BACKLOG & IDEAS (คลังไอเดียและงานสำรอง)
> *โซนเก็บไอเดีย: ฟีเจอร์หรือข้อคิดเห็นใหม่ๆ พิมพ์แปะไว้ที่นี่ได้ตลอดเวลา (ยังไม่หยิบมาทำจนกว่าจะย้ายไป TODO)*

- [ ] พิจารณารองรับการส่งรูปภาพ/สลิป/แบบเสื้อในกล่องแชทสด (อัปโหลดลง Storage Bucket แยก)
- [ ] พิจารณาแปลงรูป PNG ขนาดใหญ่ (`work-15.png`, `work-17.png`) เป็น WebP/JPEG เพื่อลดขนาดเพิ่มเติม
- [ ] **[#3]** 2.5D Depth-Stacked Carousel โชว์ผลงานเสื้อในหน้าแรก (ดึงข้อมูลจาก `WORKS`) — *พักไว้ก่อนหลังมี Interactive Rack Showcase แล้ว*

---

## ✅ RECENTLY COMPLETED (งานที่เสร็จแล้ว)
> *โซนรายงานความสำเร็จ: AI จะย้ายงานที่ทำเสร็จแล้วมาไว้ที่นี่โดยอัตโนมัติ*

- [x] **[#10] ปรับโครงสร้างเว็บเป็น Multi-Page 4 หน้าหลัก + Bottom Tab Bar มือถือ 5 ช่อง + SEO & AEO + Developer Test Suite** — สร้าง `site.css`, `site-shell.js`, หน้าแยก `pricing.html`/`pricing.js` (ตารางราคา & ไซส์เป็น Static HTML + เครื่องคำนวณ + FAQ + JSON-LD), หน้าแยก `gallery.html`/`gallery.js` (ผลงาน + สเปกผ้า Semantic HTML + JSON-LD), ปรับ `index.html`/`app.js` และ `products.html`/`products.js` (หัวข้อ **"สินค้าของเรา"**), เพิ่ม `llms.txt`, อัปเดต `sitemap.xml`, และสร้าง `tests/verify-all.js` (ผ่านครบ 41/41 เคส) — *Branch `feat/multipage-seo-aeo-bottom-nav` · 2026-12-25* `#architecture` `#ui` `#mobile` `#seo` `#aeo` `#testing`
- [x] **[#8] ถอด Crisp Chat และสร้างระบบแชทสดของร้านเองบน Supabase + ตอบในหน้า Admin** — *Merged PR #13 (`6f983a6`) · 2026-12-21* `#feature` `#chat` `#supabase` `#security`
- [x] **[#7] สร้างโปรเจกต์ Supabase + หน้าสินค้าแยก (`products.html`) + หน้า Admin (`admin.html`)** — *Merged PR #12 · 2026-12-21* `#feature` `#supabase` `#admin`
- [x] **[#6] ย้ายโดเมนจริง `ideasportpattani.com` และ Security Hardening** — *Merged PR #11* `#security` `#infra`
- [x] **[#5] เพิ่มระบบคำนวณราคาเบื้องต้น Sublimation (`#calculator`)** — *Merged PR #10* `#feature`
- [x] **[#4] ปรับ Navbar + Hero ใหม่ และเพิ่ม Interactive Clothing Rack Showcase (13 แบบเสื้อ)** — *Merged PR #9* `#ui` `#feature`
- [x] **[#2] บีบอัดรูปภาพทั้งหมดและอัปเดตเอกสาร path (`img-work/`)** — *Completed 2026-11-28 (PR #8)* `#performance` `#docs`
- [x] **[#1] อัปเดต `works.js` เปิดใช้งานผลงาน `work-18.jpg` – `work-26.jpg`** — *Completed 2026-11-28 (PR #8)* `#content`

---

## 🔄 SESSION LOG & HANDOVER PROTOCOL (บันทึกส่งมอบงานเมื่อจบเซสชัน)
> *บันทึกสรุปความคืบหน้า เพื่อให้เปิดแชทใหม่แล้วอ่านต่อได้ทันที*

### เซสชัน: 2026-12-25 (Phase 1 / `#10`)
- **งานที่ทำสำเร็จแล้ว:**
  - ปรับโครงสร้างเว็บเป็น Multi-Page 4 หน้าชัดเจน: `/` (`index.html`), `/products` (`products.html`), `/pricing` (`pricing.html`), `/gallery` (`gallery.html`)
  - เปลี่ยนหัวข้อหน้าสินค้าเป็น **"สินค้าของเรา"** และคำบรรยายเป็น **"เลือกชมสินค้าจากทางร้าน แตะที่รูปเพื่อดูขยาย หรือกดทักสอบถามผ่านแชทได้ทันที"**
  - แยก CSS/JS กลาง (`site.css`, `site-shell.js`) และเปลี่ยนเมนูมือถือจากปุ่มวงกลมลอยเป็น **Bottom Tab Bar 5 ช่อง** (`หน้าแรก` | `สินค้า` | `ราคา/ไซส์` | `ผลงาน` | `แชทสด` พร้อมตัวเลขแจ้งเตือนเมื่อแอดมินตอบกลับ)
  - วางรากฐาน SEO & AEO: Static HTML ตารางราคา/ตารางไซส์/ชนิดผ้า, FAQ + JSON-LD ครบทุกหน้า, `llms.txt`, อัปเดต `sitemap.xml` ครบ 4 URL, และ Fallback Redirect สำหรับ `#calculator` / `#size` / `#gallery`
  - สร้างชุดทดสอบอัตโนมัติ **Developer Test Gate** (`tests/verify-all.js`) และเพิ่ม `tests/` ลง `.assetsignore`
- **สถานะปัจจุบัน & ก้าวถัดไป:**
  - **สถานะปัจจุบัน:** โค้ด Phase 1 อยู่บน Branch `feat/multipage-seo-aeo-bottom-nav` รอตรวจพรีวิวและเมิร์จเข้า `main`
  - **ก้าวถัดไป:** หลังเมิร์จแล้วเริ่ม Phase 2 (`#9` เพิ่มปุ่มแก้ไขสินค้า + ปรับโครงสร้าง Admin) → Phase 3 (`#12` ลบแชทอัตโนมัติ 60 วัน) → Phase 4 (`#11` แจ้งเตือนเข้า LINE)

### เซสชัน: 2026-12-12 – 2026-12-21
- **งานที่ทำสำเร็จแล้ว:** สร้างโปรเจกต์ Supabase `ideasport-portfolio` (`tlfynltgfnxhabesislj`), ระบบสินค้าพร้อมราคา, หน้า Admin พร้อมบีบอัด `.webp`, และระบบแชทสดของร้านเองบน Supabase (เมิร์จ PR #12 และ PR #13 เข้า `main` เรียบร้อยแล้ว)

### เซสชัน: 2026-11-28
- **งานที่ทำสำเร็จแล้ว:** เพิ่มผลงาน `work-18`–`work-26`, บีบอัดรูปภาพ -71.6%, อัปเดตเอกสารและเมิร์จ PR #8 เข้า `main`

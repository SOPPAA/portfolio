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

* *(ว่าง — งานครบทั้ง Phase 1–4 ผ่าน Developer Test Gate แล้ว รอตรวจพรีวิว, ใส่ Secret LINE 2 ค่า และเมิร์จ PR #14 เข้า `main`)*

---

## 📋 TODO (คิวงานที่ต้องทำถัดไป)
> *โซนที่ผู้ใช้กำหนด: ใส่รายการงานที่ต้องการให้ AI หยิบมาทำตามลำดับ*

- [ ] **[#11-setup] ใส่ LINE Messaging API Secrets 2 ค่าใน Supabase Dashboard (ขั้นตอนเจ้าของร้าน)** `#config` `#notification`
  - ไปที่ Supabase Dashboard → Edge Functions → Secrets เพิ่ม `LINE_CHANNEL_ACCESS_TOKEN` และ `LINE_ADMIN_USER_ID` เพื่อเปิดรับแจ้งเตือนแชทลูกค้าเด้งเข้าแอป LINE ทันที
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

- [x] **[#11] ระบบแจ้งเตือนแชทลูกค้าเข้ามือถือผ่าน LINE (LINE Messaging API)** — Deploy Supabase Edge Function `notify-line-chat` (Flex Message พร้อมปุ่มเปิด `admin.html` + Cooldown 3 นาทีต่อห้องกันเปลืองโควต้า + ตรวจยืนยันข้อความจริงจาก DB) + เปิด `pg_net` และสร้าง Trigger `trg_notify_line_on_visitor_message` — *Completed 2026-12-25 (เหลือใส่ LINE Secrets 2 ค่า)* `#feature` `#notification` `#backend`
- [x] **[#12] ตั้งอายุจัดเก็บและลบแชทเก่าอัตโนมัติ (60 วัน)** — เปิด `pg_cron` สร้าง `public.cleanup_expired_chats(60)` และตั้ง Cron Job `cleanup-old-chats-60d` ทำงานทุกคืนเวลา 03:00 น. (ทดสอบจำลองลบห้อง 61 วัน + ข้อความ cascade สำเร็จ 100%) — *Completed 2026-12-25* `#chat` `#supabase` `#privacy`
- [x] **[#9] ปรับโครงสร้างหน้าแอดมิน (`admin.html` / `admin.js`) + เพิ่มฟังก์ชันแก้ไขสินค้า** — ขยายรายการสินค้าเต็มจอ 2 คอลัมน์, ย้ายฟอร์มเพิ่ม/แก้ไขเข้า Modal `#productModal`, เพิ่มปุ่ม **แก้ไข** (แก้ชื่อ/ราคา/หมวดหมู่/ลำดับแสดง/รายละเอียด + เปลี่ยนรูป `.webp` พร้อมลบรูปเก่าออกจาก Storage และ Rollback หาก DB พลาด) — *PR #14 · 2026-12-25* `#ui` `#admin` `#feature`
- [x] **[#10] ปรับโครงสร้างเว็บเป็น Multi-Page 4 หน้าหลัก + Bottom Tab Bar มือถือ 5 ช่อง + SEO & AEO + Developer Test Suite** — สร้าง `site.css`, `site-shell.js`, `pricing.html`/`pricing.js`, `gallery.html`/`gallery.js`, ปรับ `index.html`/`products.html` (หัวข้อ **"สินค้าของเรา"**), เพิ่ม `llms.txt`, อัปเดต `sitemap.xml`, และสร้าง `tests/verify-all.js` (ผ่านครบ 42/42 เคส) — *PR #14 · 2026-12-25* `#architecture` `#ui` `#mobile` `#seo` `#aeo` `#testing`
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

### เซสชัน: 2026-12-25 (ครบทั้ง Phase 1–4)
- **งานที่ทำสำเร็จแล้ว:**
  - **Phase 1 (`#10`):** โครงสร้าง Multi-Page 4 หน้าหลัก (`/`, `/products`, `/pricing`, `/gallery`) + Bottom Tab Bar 5 ช่องบนมือถือ + หัวข้อหน้าสินค้า **"สินค้าของเรา"** + SEO/AEO (Static HTML tables, FAQ, JSON-LD, `llms.txt`, `sitemap.xml`) + Developer Test Suite `tests/verify-all.js`
  - **Phase 2 (`#9`):** ปรับโครงสร้าง `admin.html` / `admin.js` ขยายรายการสินค้าเต็มจอ + Modal เพิ่ม/แก้ไขสินค้า + ปุ่ม **แก้ไขสินค้า** (เปลี่ยนรูป `.webp` พร้อมลบรูปเก่าออกจาก Storage อัตโนมัติ + Rollback safety)
  - **Phase 3 (`#12`):** เปิด `pg_cron` บน Supabase สร้าง `cleanup_expired_chats(60)` และตั้ง Cron Job ลบห้องแชทที่ไม่มีความเคลื่อนไหวเกิน 60 วันทุกคืนเวลา 03:00 น. (ทดสอบจำลองลบผ่าน 100%)
  - **Phase 4 (`#11`):** เปิด `pg_net`, สร้าง Trigger `trg_notify_line_on_visitor_message` และ Deploy Edge Function `notify-line-chat` ส่ง LINE Flex Message แจ้งเตือนแอดมินพร้อม Cooldown 3 นาทีต่อห้อง
- **สถานะปัจจุบัน & ก้าวถัดไป:**
  - **สถานะปัจจุบัน:** โค้ดครบทุก Phase อยู่บน PR #14 (`feat/multipage-seo-aeo-bottom-nav`), Developer Test Gate ผ่านครบ 42/42 + Supabase tests ผ่านครบทุกข้อ
  - **ก้าวถัดไป:** ตรวจพรีวิว PR #14 แล้วเมิร์จเข้า `main` + ใส่ LINE Secrets 2 ค่า (`LINE_CHANNEL_ACCESS_TOKEN`, `LINE_ADMIN_USER_ID`) ใน Supabase Dashboard เพื่อเปิดแจ้งเตือนเข้า LINE ทันที

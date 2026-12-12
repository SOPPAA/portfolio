/* =====================================================================
   supabase-config.js — ค่าเชื่อมต่อ Supabase โปรเจกต์ ideasport-portfolio
   ใช้ร่วมกันทั้งหน้าเว็บหลัก (index.html) และหน้าจัดการสินค้า (admin.html)
   หมายเหตุ: Publishable Key ออกแบบมาให้ใช้ฝั่ง Frontend ได้อย่างปลอดภัย
   โดยควบคุมสิทธิ์การเขียน/ลบผ่าน Row Level Security (RLS) ใน Supabase
   ===================================================================== */
window.IDEASPORT_SUPABASE = {
  URL: "https://tlfynltgfnxhabesislj.supabase.co",
  PUBLISHABLE_KEY: "sb_publishable_izHpiYZpn8Rcfog1E-cylw_NMpSkY2V",
  BUCKET: "products",
  TABLE: "products"
};

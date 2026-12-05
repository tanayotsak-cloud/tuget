# TU-GET ติวด่วน

เว็บติว TU-GET แบบเร่งด่วน: บทเรียนทีละขั้น + แบบทดสอบท้ายบท, เกมคำศัพท์ 6 แบบ (เรียงคำที่น่าจะออกสอบก่อน, มีเสียงอ่าน), ข้อสอบจำลอง 3 ชุด (100 ข้อ, จับเวลา 3 ชม., เฉลยละเอียด) และหน้าทวนข้อที่ผิด ความคืบหน้าบันทึกในเบราว์เซอร์

เป็นไฟล์ static ล้วน ๆ (ไม่ต้อง build) — เปิดผ่าน GitHub Pages หรือเซิร์ฟเวอร์ใดก็ได้

## ขึ้น GitHub Pages (ผ่านหน้าเว็บ github.com)
1. github.com → New repository → ตั้งชื่อ เช่น `tuget` → Public → Create
2. กด "uploading an existing file" → ลากไฟล์ทั้งหมดในโฟลเดอร์ `site` (รวมโฟลเดอร์ `data`) ลงไป → Commit changes
3. Settings → Pages → Source: Deploy from a branch → Branch `main` / `(root)` → Save
4. รอ 1-2 นาที เว็บจะอยู่ที่ `https://<username>.github.io/tuget/`

## ไฟล์
- `index.html`, `style.css`, `app.js` — ตัวเว็บ
- `data/vocab.js` — คำศัพท์ (สร้างจาก `tools/merge_vocab.py`)
- `data/lessons.js`, `data/mock1-3.js` — บทเรียนและข้อสอบ (รูปแบบใน `data/SCHEMA.md`)

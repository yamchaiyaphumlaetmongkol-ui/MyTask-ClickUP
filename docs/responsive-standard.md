# Responsive UI Standard

## 1. Container & Page Layout
- **Page Container:** ทุกหน้าต้องอยู่ภายใต้ `<div className="mx-auto w-full max-w-[1200px] px-4 py-8">` (หรือ py-4 สำหรับมือถือ) เพื่อให้เกิด Padding ด้านข้างเสมอแม้ในจอเล็ก (Mobile Safe Area)
- **Max Width:** ขยายได้สูงสุดตาม `max-w-[1200px]` (หรือ 1400px) และจะอยู่ตรงกลาง (`mx-auto`) บนจอที่ใหญ่กว่า

## 2. Controls & Filters (เช่น Dropdown, Search Box)
- **Grid / Flex Layout:** ห้ามใช้ flex แถวเดียวตายตัว ต้องใช้โครงสร้างที่รองรับการเรียงซ้อนกันบนมือถือ เช่น:
  - `<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">`
  - หรือ `<div className="flex flex-col gap-4 sm:flex-row sm:items-end">`
- **Dropdown Wrapper:** นำ `<div>` มาครอบ Dropdown เพื่อควบคุมความกว้างอย่างแม่นยำ เช่น `<div className="w-full sm:w-[200px]">` และส่งค่า `minWidthClassName="w-full"` เข้าไปใน SearchableDropdown / DateDropdowns เสมอ
- **ปุ่ม (Buttons):** ควรจัดให้อยู่ชิดขวาบนหน้าจอใหญ่ (`sm:ml-auto`) และอาจให้เรียงชิดซ้าย/ขยายเต็มบนมือถือ (`w-full sm:w-auto`)

## 3. Data Tables
- **Scrollable Wrapper:** หุ้ม `<table>` ด้วย `<div className="overflow-x-auto w-full rounded-xl border border-slate-200">` เสมอ เพื่อป้องกันตารางล้นดัน Layout ของหน้าจอพังบนมือถือ
- **Min Width:** `<table>` ควรกำหนด `min-w-[1080px]` (หรือขนาดที่ครอบคลุมเนื้อหา) เพื่อให้คอลัมน์ไม่ถูกบีบจนอ่านไม่ออก และใช้การเลื่อนซ้าย-ขวาบนจอเล็กแทน

## 4. Summary Cards & Dashboards
- **Grid Stacking:** ใช้ Grid จัดให้เรียงเป็นคอลัมน์เดียวบนมือถือ และหลายคอลัมน์บน Desktop
  - `<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">`

## 5. Forms & Inputs
- **Responsive Stack:** Input Field ในฟอร์มต้องเรียงลงมาในแนวตั้งบนมือถือ (ใช้ `flex-col`) และแบ่งคอลัมน์บน Tablet/Desktop (ใช้ `sm:flex-row` หรือ `md:grid-cols-2`)

# AI Prompt Log

ไฟล์นี้ใช้สำหรับบันทึกประวัติคำสั่ง (Prompt) ที่ใช้สั่งงาน AI และรายละเอียดว่า AI ได้ทำการแก้ไขอะไรไปบ้างในโปรเจกต์นี้

## 1. Setup Swagger (API Viewer)
**Prompt:** ทำ swagger ให้กับ project นี้สำหรับดู api ทุกเส้น
**สิ่งที่ AI ทำ:**
- วิเคราะห์โปรเจกต์และพบว่าเป็น T3 Stack (Next.js + tRPC v11)
- เสนอทางเลือกระหว่างการใช้ `trpc-panel` (ง่ายกว่า ไม่ต้องแก้ router) กับ `trpc-openapi` (ได้ Swagger แท้แต่ต้องแก้ router ทุกไฟล์)
- ผู้ใช้เลือก Option A (`trpc-panel`)
- ติดตั้ง package `trpc-panel` (และต่อมาอัปเดตเปลี่ยนเป็น `trpc-ui` เนื่องจากปัญหา Compatibility กับ tRPC v11)
- สร้าง API Route ที่ `src/pages/api/panel.ts` เพื่อให้สามารถดู API ทั้งหมดได้ผ่าน url `/api/panel`
- **ไฟล์ที่แก้ไข:** `src/pages/api/panel.ts`, `package.json`

## 2. Generate Project Document
**Prompt:** ทำ document สำหรับรัน project และ อธิบาย project
**สิ่งที่ AI ทำ:**
- ลบข้อมูลเริ่มต้นเดิมใน README (ของ create-t3-app) 
- เขียนเอกสาร `README.md` ใหม่ทั้งหมด โดยสรุปว่าโปรเจกต์คืออะไร (SIG Job Report & Task Management)
- เพิ่มวิธีการติดตั้ง (npm install), การตั้งค่า Database (Docker Compose), การรัน Prisma migrate/push และวิธีการรันโปรเจกต์
- เพิ่ม URL สำคัญสำหรับการเข้าถึงหน้าต่างๆ เช่น หน้าเว็บ, API Viewer, และ Database Studio
- **ไฟล์ที่แก้ไข:** `README.md`

## 3. Data Viewer: เพิ่มปุ่ม Load Task (ClickUp Sync)
**Prompt:** ที่ data viewer tab MST_TASK ให้แสดงปุ่ม load task จาก user and space and เลือก range ของ date ได้ ทุก ตัวเลือก จะมี all. เพิ่ม docs ว่า ai ทำอะไรไปบ้างเก็บเป็น log ว่า promp อะไร ai ทำไร แก้ที่ file ไหน อธิบายสิ่งที่ทำเป้นภาษา ไทย
**สิ่งที่ AI ทำ:**
- วิเคราะห์โค้ด `DataViewerScreen.tsx` และ `clickup.ts`
- สอบถามผู้ใช้เพื่อลดความกำกวมว่า "load task" หมายถึงการ Sync ข้อมูลใหม่จาก ClickUp API หรือหมายถึงแค่ Filter ข้อมูลตารางในฐานข้อมูล (ผู้ใช้เลือก Option 1: Sync จาก ClickUp)
- เพิ่ม Field `userId` และ `spaceId` ให้กับ Schema ของ `syncToDb` API (`clickup.ts`)
- ปรับ Logic ของการดึงข้อมูลใน `syncToDb` ให้ทำการกรอง User และ Space ก่อนดึง Task จาก ClickUp API และทำงานร่วมกับ Date Range (Month, Year) ได้ถูกต้อง
- เพิ่ม UI (แถบตัวกรอง Dropdown สำหรับเลือก User, Space, Month, Year) ในคอมโพเนนต์ `DataViewerScreen` ซึ่งจะแสดงให้เห็นก็ต่อเมื่อคลิกอยู่ที่แถบ `MST_TASK`
- เขียนคำสั่งต่อปุ่ม "Load Task" ให้เรียกฟังก์ชัน Mutation เพื่อเริ่มกระบวนการ Sync ตามตัวเลือกทั้งหมดที่ผู้ใช้เลือก
- สร้างไฟล์ `docs/ai-prompt-log.md` เพื่อใช้บันทึกประวัติการทำงานเหล่านี้ตามความต้องการของผู้ใช้
- **ไฟล์ที่แก้ไข:** `src/server/api/routers/clickup.ts`, `src/components/data-viewer/DataViewerScreen.tsx`, และสร้างไฟล์ `docs/ai-prompt-log.md`

## 4. เปลี่ยนตัวกรองวันที่เป็น Date From ถึง Date To
**Prompt:** ทำให้เลือกเป็น date from data to
**สิ่งที่ AI ทำ:**
- แก้ไข Schema ของ `syncToDb` ในไฟล์ `clickup.ts` ให้รับค่า `dateFrom` และ `dateTo` แทนที่ `month` และ `year` เดิม โดยรองรับค่าว่าง (Empty String)
- ปรับ Logic ของฟังก์ชันในการดึงช่วงเวลา (dueDateStart, dueDateEnd) ให้รองรับการแปลงสตริง (String) ของวันที่ให้ออกมาเป็น Milliseconds ในหน่วย UTC
- อัปเดตใน `DataViewerScreen.tsx` โดยเปลี่ยนจาก Dropdown เลือกเดือนและปี ให้เป็น Input ประเภท `<input type="date">` ทั้ง 2 ช่อง (Date From และ Date To)
- อัปเดตการส่งพารามิเตอร์ของ Mutation เมื่อกดปุ่ม "Load Task" ให้ส่งค่า Date From / To ที่ถูกต้องไปยัง API
- บันทึกการแก้ไขนี้ลงในไฟล์นี้
- **ไฟล์ที่แก้ไข:** `src/server/api/routers/clickup.ts`, `src/components/data-viewer/DataViewerScreen.tsx`, `docs/ai-prompt-log.md`

## 5. ดึงค่า Estimate MDs จาก ClickUp
**Prompt:** ดึง Estimate MDs จาก clickup มาลง Estimate
**สิ่งที่ AI ทำ:**
- แก้ไขฟังก์ชัน `extractEstimatePoint` ใน `src/server/api/routers/clickup.ts` 
- เพิ่มเงื่อนไขให้ดึงค่าทั้งจาก Custom Field ที่ชื่อ `sprint points` หรือ `estimate mds` (หากพบชื่อใดชื่อหนึ่ง) มาบันทึกลงฐานข้อมูลในฟิลด์ `estimatePoint`
- บันทึกการแก้ไขลงในเอกสารประวัติการแก้ไขนี้
- **ไฟล์ที่แก้ไข:** `src/server/api/routers/clickup.ts`, `docs/ai-prompt-log.md`

## 6. เพิ่มจุดทศนิยม Estimate และ Actual เป็น 5 ตำแหน่ง
**Prompt:** เพิ่มจุดทศนิยม Estimate Actual เป็น 5 ตำแหน่ง
**สิ่งที่ AI ทำ:**
- สร้างฟังก์ชัน `round5` ขึ้นมาใน `src/server/api/routers/clickup.ts` สำหรับปัดเศษตัวเลขให้เหลือทศนิยมไม่เกิน 5 ตำแหน่ง (ใช้หลักการ `Math.round(val * 100000) / 100000`)
- นำ `round5` ไปใช้ครอบผลลัพธ์ของฟังก์ชัน `extractEstimatePoint` และ `extractActualPoint` ก่อนที่จะ return ออกมาบันทึกลง Database
- บันทึกประวัติการทำงานลงในไฟล์ `docs/ai-prompt-log.md`
- **ไฟล์ที่แก้ไข:** `src/server/api/routers/clickup.ts`, `docs/ai-prompt-log.md`

## 7. เคลียร์ Task เดิมในระยะเวลาที่เลือกก่อนดึงข้อมูลใหม่
**Prompt:** ตอน load task ให้ delete ใน range ที่เลือก และให้เอาเข้ามาใหม่
**สิ่งที่ AI ทำ:**
- แก้ไขฟังก์ชัน `syncToDb` ใน `src/server/api/routers/clickup.ts` โดยเพิ่มเงื่อนไข `deleteMany` เข้าไปในขั้นตอนก่อนวนลูปดึงข้อมูล
- กำหนด `deleteWhere` โดยให้ตรงกับ User, Space และ Range Date (Date From/To) ที่เลือกผ่าน UI อย่างแม่นยำ เพื่อให้ระบบเคลียร์ Task เก่าทิ้งไปก่อน
- การปรับปรุงนี้ช่วยป้องกันปัญหา Task ขยะ (เช่น Task ที่เคยถูกซิงค์มาแล้วแต่ปัจจุบันถูกลบหรือเปลี่ยน Assignee ไปแล้วใน ClickUp) โดยระบบจะล้างของเก่าใน Range นั้นออกไปทั้งหมดและดึงของใหม่มาลงใหม่ทั้งหมด
- บันทึกการแก้ไขลงในไฟล์ `docs/ai-prompt-log.md`
- **ไฟล์ที่แก้ไข:** `src/server/api/routers/clickup.ts`, `docs/ai-prompt-log.md`

## 8. ปรับปรุงการทำงานของ SearchableDropdown
**Prompt:** ปรับปรุง components dropdown ไม่ให้ขึ้นดังรูปเมื่อกดเลือกตัวเลือกแล้วมันเป็นเหนือน text box ให้พิมพ์ต่อจากชื่อที่เลือกซึ่งไม่ควร
**สิ่งที่ AI ทำ:**
- วิเคราะห์พฤติกรรมของ `SearchableDropdown.tsx` และพบว่าเมื่อผู้ใช้กดเลือกตัวเลือกแล้ว ตัว Textbox (Input) ยังคงสถานะ Focus เอาไว้ ทำให้ถ้าพิมพ์คีย์บอร์ดต่อ มันจะมองว่ากำลังพิมพ์เพิ่มต่อท้ายชื่อเดิม
- แก้ไขโดยใช้ `useRef` จับตัว DOM ของ `<input>` และเรียกใช้งานคำสั่ง `blur()` (ยกเลิกสถานะโฟกัส) ใน 2 จังหวะคือ:
  1. เมื่อผู้ใช้คลิกเมาส์เลือกตัวเลือกจาก Dropdown (`onClick`)
  2. เมื่อผู้ใช้กดปุ่ม `Escape` เพื่อปิด Dropdown แบบไม่ตั้งใจ
- การแก้ไขนี้ทำให้หลังจากเลือก Dropdown เสร็จแล้ว ตัว Textbox จะกลับไปเป็นสถานะแสดงผลปกติและไม่หลอกผู้ใช้ว่าเป็น Textbox สำหรับพิมพ์ต่อท้ายชื่อเดิมอีกต่อไป
- บันทึกการแก้ไขลงในเอกสารนี้
- **ไฟล์ที่แก้ไข:** `src/components/ui/SearchableDropdown.tsx`, `docs/ai-prompt-log.md`

## 9. ปรับปรุงการ Export เป็น Excel (CSV) ให้ใช้สูตรคำนวณ
**Prompt:** ปุ่ม export ให้ใน excel ให้ ใช้สูตรแทนการเอาเลขลงตรงๆ =AVERAGE() =SUM()
**สิ่งที่ AI ทำ:**
- วิเคราะห์ฟังก์ชัน `buildCsvLines` ในไฟล์ `src/components/team-points/TeamPointsScreen.tsx` ที่ใช้สร้างไฟล์ CSV สำหรับ Export
- ปรับแก้ Logic โดยเปลี่ยนจากการแทรกค่าตัวเลขตายตัว (Raw Numbers) ในคอลัมน์ผลรวมและค่าเฉลี่ย ให้กลายเป็นการเขียนสูตรของ Excel แทน
- ในระดับแถว (Row): กำหนดให้คอลัมน์ Total เป็น `=SUM(B{r}:M{r})`, Avg 1-6 เป็น `=AVERAGE(B{r}:G{r})` และ Avg 7-12 เป็น `=AVERAGE(H{r}:M{r})` ตามลำดับบรรทัด `{r}`
- ในระดับผลรวมด้านล่างสุด (Footer): กำหนดคอลัมน์คาบ 1-12 เป็น `=SUM({Col}2:{Col}{lastRow})` ตลอดแนว และกำหนดช่องผลรวมย่อยให้ใช้ `=SUM()` และ `=AVERAGE()` ตลอดแนวตั้งเช่นเดียวกัน
- บันทึกประวัติการทำงานลงในไฟล์ `docs/ai-prompt-log.md`
- **ไฟล์ที่แก้ไข:** `src/components/team-points/TeamPointsScreen.tsx`, `docs/ai-prompt-log.md`

## 10. เพิ่มตัวกรองเดือน (Month) และหัวตารางใน CSV Export
**Prompt:** Team points ให้เลือก month ด้วย และให้ หัว report มี Month/Year : Apr-26 อะไรประมาณนี้ หรือ Month/Year : All - All / Team : A or Team : All
**สิ่งที่ AI ทำ:**
- **ด้าน Backend:** แก้ไข `src/server/api/routers/teamPoints.ts` ให้ Schema รับพารามิเตอร์ `month` ได้ และปรับเงื่อนไขดึงข้อมูล `startDate`, `endDate` ของ SQL ให้ดึงเฉพาะเดือนที่ระบุ (หากไม่ได้เลือก All)
- **ด้าน Frontend:** เพิ่ม State และตัวเลือก Dropdown สำหรับ "Month" เข้าไปในหน้า `TeamPointsScreen.tsx` เรียงลำดับ Jan ถึง Dec
- **ด้าน Export CSV:** เพิ่มแถวหัวกระดาษ 3 แถวบนสุดก่อนเริ่มตาราง โดยระบุข้อความเช่น `Month/Year : Apr-26` (หรือ `All - All` ถ้าไม่ระบุเดือน) และบรรทัดถัดมาระบุ `Team : ชื่อทีม` ตามที่ผู้ใช้เรียกร้อง พร้อมปรับแก้ Offset ตำแหน่งของ Row ในสูตรการคำนวณให้ลงตัว (เพราะ Data ถูกขยับลงมา 3 บรรทัด)
- บันทึกการอัปเดตลงในไฟล์นี้
- **ไฟล์ที่แก้ไข:** `src/server/api/routers/teamPoints.ts`, `src/components/team-points/TeamPointsScreen.tsx`, `docs/ai-prompt-log.md`

## 11. อัปเกรด Dropdown ทั้งหมดให้ใช้ SearchableDropdown
**Prompt:** components Dropdown ให้ทำ ให้เลือกได้ว่าจะเอา Year(ให้เป็น now และ ย้อนได้ 5 ปี) Month_name Month_number Month_name_number ทุก dropdown ให้ใช้ components dropdown
**สิ่งที่ AI ทำ:**
- **สร้าง DateDropdowns:** เพิ่มไฟล์ `src/components/ui/DateDropdowns.tsx` เพื่อสร้าง `YearDropdown` และ `MonthDropdown` ที่ครอบทับ (Wrap) `SearchableDropdown` อีกชั้นหนึ่ง
  - `YearDropdown`: จะสร้างรายการปีแบบอัตโนมัติ โดยอิงจากปีปัจจุบัน (now) ย้อนหลังไป 5 ปี (รวมเป็น 6 ปี)
  - `MonthDropdown`: รองรับการปรับรูปแบบ Format ได้หลายแบบ (เช่น "name" = Jan, "number" = 01, "name_number" = 01 - Jan) โดยมีตัวเลือก All เพิ่มเข้ามาให้เป็นค่าเริ่มต้น
- **อัปเดตหน้า TeamPointsScreen:** นำ `YearDropdown`, `MonthDropdown` และ `SearchableDropdown` เข้ามาใช้แทนป้าย `<select>` ธรรมดาทั้งหมดสำหรับเมนู Team, Month และ Year
- **อัปเดตหน้า DataViewerScreen:** เปลี่ยนกล่อง `<select>` ของ User และ Space ให้มาใช้คอมโพเนนต์ `SearchableDropdown` เพื่อให้ค้นหาและพิมพ์ชื่อคน/แผนกได้สะดวกยิ่งขึ้น
- เพิ่มการ Export คอมโพเนนต์ใหม่ลงใน `src/components/ui/index.ts`
- บันทึกประวัติการแก้ไขลงในเอกสารนี้
- **ไฟล์ที่แก้ไข:** `src/components/ui/DateDropdowns.tsx`, `src/components/ui/index.ts`, `src/components/team-points/TeamPointsScreen.tsx`, `src/components/data-viewer/DataViewerScreen.tsx`, `docs/ai-prompt-log.md`

## 12. นำ DateDropdowns ไปใช้งานในหน้า Task Overview
**Prompt:** นำ ไปใช้ใน Task overview
**สิ่งที่ AI ทำ:**
- เข้าไปตรวจสอบคอมโพเนนต์ `PersonTaskOverviewScreen.tsx` (Task Overview)
- เปลี่ยนปุ่มตัวกรอง (Filter) ของ Month และ Year ที่เดิมใช้แท็ก `<select>` ให้กลายมาเป็นคอมโพเนนต์ `MonthDropdown` และ `YearDropdown` ที่เพิ่งสร้างใหม่ เพื่อให้สไตล์สอดคล้องกับหน้าอื่นๆ
- เปลี่ยนปุ่มตัวกรองของ Space (Project) ให้ใช้คอมโพเนนต์ `SearchableDropdown` เพื่อง่ายต่อการค้นหา
- เพิ่ม Prop `includeAll={true}` ให้กับ `YearDropdown` ในไฟล์ `DateDropdowns.tsx` และตั้งค่าในหน้า Task Overview ให้รองรับการเลือกแบบ "All" ได้ด้วย
- **ไฟล์ที่แก้ไข:** `src/components/ui/DateDropdowns.tsx`, `src/components/task-overview/PersonTaskOverviewScreen.tsx`, `docs/ai-prompt-log.md`

## 13. เปลี่ยน Dropdown ในหน้า Team Setup ให้ใช้ SearchableDropdown
**Prompt:** เปลี่ยน dropdownlist ใน teamsetup ให้ใช้ components
**สิ่งที่ AI ทำ:**
- วิเคราะห์ไฟล์ `src/components/team-setup/TeamSetupScreen.tsx`
- เปลี่ยนช่องเลือกทีม (`<select>`) ใน 2 ส่วนย่อยคือ "Add Users To Team" และ "Remove Users From Team" ให้ใช้คอมโพเนนต์ `SearchableDropdown` เพื่อให้ค้นหาชื่อทีมได้ง่าย
- เพิ่มออปชันเผื่อเลือกแบบ `-- Select Team --` ในรายการ (Map กลับเป็น `null` ตอนเกิด Event)
- บันทึกประวัติการแก้ไขลงในเอกสารนี้
- **ไฟล์ที่แก้ไข:** `src/components/team-setup/TeamSetupScreen.tsx`, `docs/ai-prompt-log.md`

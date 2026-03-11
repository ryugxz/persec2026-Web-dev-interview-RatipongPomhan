# Persec Web Developer Logic Test
**Candidate:** Ratipong Pomhan (ริว)
**Language:** TypeScript  
**Tools:** ts-node

จัดทำขึ้นเพื่อส่งแบบทดสอบตำแหน่ง Web Developer ของบริษัท Persec โดยใช้ภาษา **TypeScript** ในการแก้ไขโจทย์ Logic ทั้ง 6 ข้อ

## แบบทดสอบ Logic Test
- `task1.ts`: ตรวจสอบความถูกต้องของวงเล็บ
- `task2.ts`: เรียงลำดับข้อมูล
- `task3.ts`: จัดลำดับความสำคัญ
- `task4.ts`: แปลงเลขโรมัน
- `task5.ts`: เรียงลำดับตัวเลขจากมากไปน้อย
- `task6.ts`: คำนวณลำดับ

## เครื่องของคุณต้องมีการติดตั้งสิ่งต่อไปนี้:
* [Node.js](https://nodejs.org/) (แนะนำเวอร์ชัน LTS)
* npm (ติดตั้งมาพร้อมกับ Node.js)

## วิธีการรันโค้ด
1. ติดตั้ง Dependencies:
   npm install

2. รันไฟล์ที่ต้องการตรวจสอบ: ใช้คำสั่ง npx ts-node ตามด้วยชื่อไฟล์ เช่น:
   npx ts-node task1.ts
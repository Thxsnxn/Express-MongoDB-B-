//---------------------------------------------------------//
// index.js - จุดเริ่มต้นของแอปพลิเคชัน Express กับ MongoDB      //
//การสร้าง server, เชื่อมต่อฐานข้อมูล, ตั้งค่า middleware และ routes//
//---------------------------------------------------------//

// โหลด dotenv เพื่ออ่านค่า environment variables จากไฟล์ .env
require('dotenv').config();

// import libraries หลักที่จำเป็น
const express = require('express'); // web framework หลัก
const mongoose = require('mongoose'); // ODM สำหรับ MongoDB
const cors = require('cors'); // middleware จัดการ Cross-Origin Resource Sharing


// สร้าง express app instance
const app = express();

// กำหนดค่า PORT จาก env หรือใช้ค่า default 3000
const PORT = process.env.PORT || 3000;
// กำหนด MongoDB URI จาก env หรือใช้ localhost
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/myusersdb';

// Middleware setup
// แปลง JSON request body เป็น JavaScript object
app.use(express.json());
// เปิดใช้ CORS เพื่อให้ frontend เรียก API ได้
app.use(cors());

// MongoDB setup
// ปิด strictQuery warning ใน Mongoose เวอร์ชันใหม่
mongoose.set('strictQuery', false);

// เชื่อมต่อ MongoDB ด้วย async/await pattern
(async () => {
    try {
        // รอการเชื่อมต่อ MongoDB สำเร็จก่อนเริ่ม server
        await mongoose.connect(MONGO_URI);
        console.log('เชื่อมต่อ MongoDB แล้ว:', MONGO_URI);

        // Routes setup - import และกำหนด route prefix
        const userRoutes = require('./routes/userRoutes');
        app.use('/users', userRoutes);

        // เริ่ม HTTP server หลังจาก DB พร้อมแล้ว
        const server = app.listen(PORT, () => {
            console.log(`Server กำลังรันที่ http://localhost:${PORT}`);
        });

        // Graceful shutdown function
        const shutdown = async () => {
            console.log('กำลังปิด server และตัดการเชื่อมต่อ MongoDB...');
            // ปิดการเชื่อมต่อ MongoDB
            await mongoose.disconnect();
            // ปิด HTTP server
            server.close(() => process.exit(0));
        };

        // จัดการ shutdown signals
        process.on('SIGINT', shutdown); // Ctrl+C
        process.on('SIGTERM', shutdown); // kill command

    } catch (err) {
        // จัดการ error กรณีเชื่อมต่อ MongoDB ไม่สำเร็จ
        console.error('เชื่อมต่อ MongoDB ไม่ได้:', err);
        process.exit(1);
    }
})();
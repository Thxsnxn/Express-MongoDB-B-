// ไฟล์นี้เก็บค่าคงที่ (constants) ที่ใช้ทั่วทั้งโปรเจกต์
// วัตถุประสงค์: ลดการใช้ค่าซ้ำในโค้ด, ง่ายต่อการเปลี่ยนแปลง, และช่วยให้ข้อความ/รหัสสถานะเป็นกลางเดียวกัน

// รหัสสถานะ HTTP ที่ใช้บ่อย เพื่อให้โค้ดอ่านง่ายขึ้น (เช่น res.status(STATUS_CODES.CREATED))
exports.STATUS_CODES = {
    SUCCESS: 200,        // คำขอสำเร็จ (ทั่วไป)
    CREATED: 201,        // สร้าง resource สำเร็จ
    BAD_REQUEST: 400,    // ข้อมูลจาก client ผิดพลาด
    UNAUTHORIZED: 401,   // ยังไม่ได้ยืนยันตัวตน / token ผิด
    FORBIDDEN: 403,      // ไม่มีสิทธิ์เข้าถึง
    NOT_FOUND: 404,      // ไม่พบ resource
    SERVER_ERROR: 500    // ข้อผิดพลาดฝั่ง server
};

// ข้อความแสดงข้อผิดพลาดที่ใช้ซ้ำบ่อย ๆ เพื่อให้ response สม่ำเสมอ (สามารถแปล/เปลี่ยนได้จากที่เดียว)
exports.ERROR_MESSAGES = {
    INVALID_TOKEN: 'Invalid token',            // token ไม่ถูกต้อง
    USER_NOT_FOUND: 'User not found',          // ไม่พบผู้ใช้
    UNAUTHORIZED: 'Unauthorized access',       // การเข้าถึงไม่ได้รับอนุญาต
    VALIDATION_ERROR: 'Validation error',      // ตรวจสอบข้อมูลไม่ผ่าน
    SERVER_ERROR: 'Internal server error'      // ข้อผิดพลาดภายในเซิร์ฟเวอร์
};

// เงื่อนไข/ค่าที่ใช้ในการตรวจสอบ input (เช่น ระยะความยาวรหัสผ่าน รูปแบบอีเมล)
exports.VALIDATION = {
    PASSWORD_MIN_LENGTH: 8,                    // ความยาวขั้นต่ำของรหัสผ่าน
    USERNAME_MIN_LENGTH: 3,                    // ความยาวขั้นต่ำของชื่อผู้ใช้
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/  // Regular expression สำหรับตรวจสอบ email
};

// ขอบเขตและค่าจำกัดต่าง ๆ เช่น ขนาดไฟล์ เวลา timeout ฯลฯ
exports.LIMITS = {
    FILE_SIZE: 5 * 1024 * 1024, // 5MB - ขนาดไฟล์สูงสุดที่อนุญาต (ตัวอย่างสำหรับอัพโหลด)
    UPLOAD_FILES: 5,            // จำนวนไฟล์สูงสุดที่อนุญาตต่อการอัพโหลด
    REQUEST_TIMEOUT: 30000      // 30 วินาที - timeout สำหรับคำขอ (ms)
};

// ค่าดีฟอลต์ที่ใช้ทั่วแอป เช่น การแบ่งหน้า (pagination) และการเก็บ cache
exports.DEFAULTS = {
    PAGINATION: {
        PAGE: 1,               // หน้าดีฟอลต์
        LIMIT: 10,             // จำนวนรายการต่อหน้า
        SORT_BY: 'createdAt',  // ค่าดีฟอลต์สำหรับการเรียง
        SORT_ORDER: 'desc'     // คำสั่งเรียง (asc/desc)
    },
    CACHE: {
        TTL: 3600,             // เวลาเก็บ cache เป็นวินาที (1 ชั่วโมง)
        PREFIX: 'api_cache:'   // prefix สำหรับคีย์ cache เพื่อแยก namespace
    }
};

/*
ตัวอย่างการนำไปใช้ (import) ในไฟล์อื่น:
const { STATUS_CODES, ERROR_MESSAGES } = require('../config/constants');

res.status(STATUS_CODES.CREATED).json({ message: 'Created' });
res.status(STATUS_CODES.BAD_REQUEST).json({ error: ERROR_MESSAGES.VALIDATION_ERROR });

เหตุผลที่ควรใช้ไฟล์ constants:
- ลดการพิมพ์ค่าซ้ำและช่วยให้เปลี่ยนค่าได้จากที่เดียว
- ทำให้ข้อความ/รหัสสถานะใน API สม่ำเสมอ
- ช่วยให้โค้ดอ่านง่ายขึ้นสำหรับทีม
*/
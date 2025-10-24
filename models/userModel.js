const mongoose = require('mongoose'); // เชื่อมต่อไลบรารี mongoose เพื่อใช้งานกับ MongoDB

//------------------------------------//
// สร้าง Schema สำหรับ collection 'users'//
//------------------------------------//

// Schema คือโครงสร้างของเอกสาร (document) ใน MongoDB จะกำหนดชนิดข้อมูล, เงื่อนไข และค่าเริ่มต้นได้
// การกำหนด Schema ช่วยให้ข้อมูลสม่ำเสมอและช่วยตรวจสอบความถูกต้องก่อนบันทึก
const userSchema = new mongoose.Schema({
    // ชื่อฟิลด์ 'name' เป็น String และต้องมีค่า (required: true)
    // เหมาะสำหรับเก็บชื่อผู้ใช้ เช่น "Somchai"
    name: { type: String, required: true },

    // ชื่อฟิลด์ 'age' เป็น Number และต้องมีค่า (required: true)
    // ใช้เก็บอายุ เช่น 30
    // ถ้าต้องการเงื่อนไขเพิ่มเติม เช่นค่าต้องเป็นบวก สามารถใส่ validate เพิ่มได้
    age: { type: Number, required: true }
},
    {
        // ตัวเลือก Schema: timestamps จะเพิ่มฟิลด์ createdAt และ updatedAt ให้โดยอัตโนมัติ
        // ช่วยติดตามว่าเอกสารถูกสร้าง/แก้ไขเมื่อไหร่
        timestamps: true
    });

// สร้าง Model จาก Schema
// Model เป็นคลาสที่ใช้ติดต่อกับ collection จริงใน MongoDB เช่น User.find(), User.create()
// ชื่อ 'User' จะถูก Mongoose แปลงเป็นชื่อ collection เป็นพหูพจน์แบบเล็ก (โดยปกติจะเป็น 'users')
module.exports = mongoose.model('User', userSchema);
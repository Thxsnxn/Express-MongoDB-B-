const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController'); // นำเข้า controller

//---------------------------------------------------------//
//การสร้างเส้นทาง (routes) สำหรับจัดการคำขอที่เกี่ยวข้องกับผู้ใช้ (User)//
//---------------------------------------------------------//

//ทำไมต้องมีrouter//
//เพราะrouterคือส่วนที่ใช้กำหนดเส้นทางURLต่างๆ
//เพื่อเชื่อมโยงคำขอที่เข้ามากับฟังก์ชันcontrollerที่เหมาะสม
//เช่นถ้ามีคำขอGETไปที่ /users
//routerจะส่งคำขอนั้นไปที่ฟังก์ชันgetAllUsersในuserController
//--------------------------------------------------// 

// Mapping เส้นทาง API → ฟังก์ชัน controller
//อธิบายทุกบรรทัด
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

//export router ไปใช้ที่index.js
module.exports = router;

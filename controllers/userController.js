const User = require('../models/userModel'); //ดึงuserจากmodelมาใช้

//------------------------------------------------------------------------//
//การสร้างฟังก์ชัน controller เพื่อจัดการคำขอ (request) ต่างๆ ที่เกี่ยวข้องกับผู้ใช้ (User)//
//------------------------------------------------------------------------//

// ➤ GET: ดึงผู้ใช้ทั้งหมด
//ทำไมต้องใช้try catch ---------------------------------//
//เพราะไว้สำหรับจัดการerrorที่เกิดขึ้นระหว่างทำงาน
//ถ้าเกิดerrorจะได้จับได้ไม่ให้โปรแกรมหยุดทำงานหรือcrashนั่นล่ะ
//และก็จะส่งresponseกลับไปบอกclientว่าเกิดอะไรขึ้นด้วย
//----------------------------------------------------//
//ทำไมต้องใช้async await//
//เพราะการทำงานกับฐานข้อมูลต้องมีการใช้เวลารอผลถ้าเราไม่ใช่await
//โปรแกรมจะไม่รอให้คำสั่งนั้นเสร็จแล้วไปทำงานบรรทัดถัดไปเลย
//ซึ่งอาจจะทำให้เราไม่ได้ผลลัพธ์ที่ต้องการหรือเกิดข้อผิดพลาดได้
//---------------------------------------------------//
//ทำไมต้องต้องมีasync//
//เพราะถ้าไม่มีasyncจะไม่สามารถใช้awaitข้างในฟังก์ชันได้
//---------------------------------------------------//
//ทำไมต้องexports.//
//เพื่อที่เราจะดึงฟังก์ชันพวกนี้ไปใช้ที่ไฟล์อื่นๆได้
exports.getAllUsers = async (req, res) => { 
  try {
    const users = await User.find(); // ดึงข้อมูลทั้งหมดจาก MongoDB
    res.json(users); //ส่งข้อมูลผู้ใช้กลับมาเป็นjson
  } catch (err) {
    //500ตืออะไร 
    //คือรหัสสถานะ HTTP ที่หมายถึง "Internal Server Error" หรือเรียกว่าข้อผิดพลาดที่เกิดในserverเองจ้า
    //message errคืออะไร
    //คือข้อความที่อธิบายรายละเอียดของข้อผิดพลาดที่เกิดขึ้น
    res.status(500).json({ message: err.message });
  }
};

// ➤ GET: ดึงผู้ใช้ตาม id

//req.params.id มาจากไหน------------------//
//มาจากการที่เราส่งคำขอไปที่เส้นทางที่มีพารามิเตอร์id
//เช่นถ้าเรามีเส้นทางแบบนี้ /users/:id
//แล้วเราส่งคำขอไปที่ /users/123
//req.params.idก็จะมีค่าเป็น123
//-----------------------------------------//
//paramsคืออะไร//
//paramsคือวัตถุที่เก็บค่าพารามิเตอร์ที่ส่งมาผ่าน URL
//เช่นถ้าเรามีเส้นทางแบบนี้ /users/:id
//แล้วเราส่งคำขอไปที่ /users/123
//-----------------------------------------//
//exports คืออะไร ทำไม
//ทำให้สามารถนำฟังก์ชันนี้ไปใช้ในไฟล์อื่นๆได้
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    //ถ้าไม่เจอuserให้ส่งstatus404กลับไปบอกclientว่า "User not found"
    if (!user) return res.status(404).json({ message: "User not found" });
    //แต่ถ้าเจอส่งUserกลับไป
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ POST: เพิ่มผู้ใช้ใหม่
exports.createUser = async (req, res) => {
  try {
    //ทำไมต้องใส่name, age = req.body//
    //เพราะreq.bodyคือข้อมูลที่clientส่งมาพร้อมกับคำขอPOST
    //ซึ่งในที่นี้เราคาดหวังว่าจะมีฟิลด์nameและageอยู่ในนั้น
    const { name, age } = req.body;
    //อินสแตนซ์ของโมเดลUserคืออะไร//
    //คือสร้างobjectใหม่เพิ่มเพิ่มในdatabase
    //สร้างอินสแตนซ์ใหม่ของโมเดลUser
    const newUser = new User({ name, age });
    //saveผUserใหม่ลงmongodb
    await newUser.save(); // บันทึกลง MongoDB
    //ส่งresponseบอกclientว่าสร้างuserเสร็จแล้วพวก
    res.status(201).json(newUser);
  } catch (err) {
    //ส่งกลับถ้าเจอเอ๋อแดก
    res.status(400).json({ message: err.message });
  }
};

// ➤ PUT: แก้ไขผู้ใช้
exports.updateUser = async (req, res) => {
  try {
    //ดึงname,ageจากreq.body
    //req.bodyคืออะไร//
    //คือข้อมูลที่clientส่งมาพร้อมกับคำขอPUT
    //เปรียบเสทมือนเราไปขอformจากclientมาแล้วclientกรอกข้อมูลใส่formแล้วส่งกลับมา
    //เพราะreq.bodyคือข้อมูลที่clientส่งมาพร้อมกับคำขอPUT
    const { name, age } = req.body;
    //ค้นหาuserตามidแล้วอัปเดตnameกับageลงไปใหม่
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, age },
      { new: true } // ให้คืนค่าหลังอัปเดต
    );
    //ถ้าไม่เจอให้ส่งเอ๋อแดกกับไป
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ➤ DELETE: ลบผู้ใช้
exports.deleteUser = async (req, res) => {
  try {
    //สร้างตัวแปรdeletedUserเพื่อเก็บค่าผู้ใช้ที่ถูกลบ
    //แล้วใช้ฟังก์ชันfindByIdAndDeleteเพื่อลบผู้ใช้ตามidที่ส่งมาในreq.params.id
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    //ถ้าไม่เจอuserให้ส่งเอ๋อแดกกลับไปอีกเช่นกัน
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//ต้องอธิบายทุกบรรทัดจากการอ่านdocumentation ของ mongoose และ express
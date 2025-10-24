# Express MongoDB API Project

## โครงสร้างโปรเจค 📁
```
Express-MongoDB/
├── config/               # การตั้งค่าต่างๆ
├── middleware/          # Middleware functions
├── models/             # Mongoose Models
├── controllers/        # Controllers
├── routes/            # Route definitions
├── utils/             # Utility functions
└── tests/            # Test files
```

## การติดตั้ง 🚀

```bash
# ติดตั้ง dependencies
npm install

# สร้างไฟล์ .env (copy จาก .env.example)
cp .env.example .env

# รันในโหมด development
npm run dev

# รันในโหมด production
npm start
```

## Environment Variables ⚙️
สร้างไฟล์ `.env` ในโฟลเดอร์หลัก:
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/myusersdb
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

## API Endpoints 🛣️

### Users
- `GET /users` - ดึงข้อมูล users ทั้งหมด
- `POST /users` - สร้าง user ใหม่
- `GET /users/:id` - ดึงข้อมูล user ตาม ID
- `PUT /users/:id` - อัพเดท user
- `DELETE /users/:id` - ลบ user

## Features ที่มีอยู่ ✨
- [x] Express.js framework
- [x] MongoDB with Mongoose ODM
- [x] CORS enabled
- [x] Environment variables
- [x] Graceful shutdown
- [x] Basic error handling
- [x] MVC architecture

## TODO Features 📝
- [ ] Authentication (JWT)
- [ ] Request validation
- [ ] Rate limiting
- [ ] Helmet security
- [ ] Winston logger
- [ ] API documentation
- [ ] Unit tests
- [ ] Redis caching
- [ ] File upload

## การ Optimize ที่แนะนำ 🔧

### 1. Security
- เพิ่ม helmet middleware
- Rate limiting
- JWT authentication
- Password hashing
- XSS protection
- CSRF protection

### 2. Performance
- Database indexing
- Query optimization
- Response compression
- Caching layer (Redis)
- Response pagination

### 3. Developer Experience
- TypeScript
- ESLint + Prettier
- Husky pre-commit hooks
- Swagger documentation
- Automated testing
- CI/CD pipeline

### 4. Monitoring
- Winston logging
- Morgan HTTP logger
- Health check endpoint
- Error tracking
- Performance monitoring

## Best Practices 👌

### Code Structure
- แยก business logic ไปไว้ที่ controllers
- ใช้ middleware สำหรับ validation
- แยก configuration ออกจาก code
- ใช้ environment variables สำหรับค่า sensitive

### Error Handling
- ใช้ global error handler
- แยก error types
- ส่ง error responses ที่เหมาะสม
- logging errors

### Security
- ไม่เก็บ credentials ใน code
- validate input ทุกครั้ง
- ใช้ HTTPS ใน production
- จำกัดการเข้าถึง API

### Testing
- Unit tests สำหรับ business logic
- Integration tests สำหรับ API
- Test coverage report
- Automated testing ใน CI/CD

## Contributing 🤝
1. Fork โปรเจค
2. สร้าง feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. สร้าง Pull Request

## License 📄
MIT License - see LICENSE file

## Contact 📧
Your Name - your.email@example.com

---
*หมายเหตุ: อัพเดท README นี้เมื่อมีการเปลี่ยนแปลงโครงสร้างหรือ features ของโปรเจค*
# 🎓 School Management System

A production-ready **School Management System** built with the MERN stack to manage students, teachers, classes, attendance, timetable, and results in a structured and scalable way.

---

## 🚀 Features

### 🔐 Authentication & Roles
- JWT-based login/signup system
- Role-based access control (Admin / Teacher / Student)
- Secure password hashing using bcrypt

### 👨‍🎓 Student Management
- Add, update, delete students
- View student profiles
- Class-wise filtering

### 👩‍🏫 Teacher Management
- Teacher CRUD operations
- Assign classes & subjects

### 🏫 Class Management
- Create and manage classes
- Assign students and teachers

### 📅 Timetable System
- Weekly timetable creation
- Class-wise schedule view

### 📊 Attendance System
- Mark daily attendance
- View attendance reports

### 📝 Result Management
- Add and manage student marks
- Student result view dashboard

### 📱 UI/UX
- Responsive design (mobile-first)
- Clean dashboard interface
- Role-based navigation

---

## 🛠️ Tech Stack

| Layer       | Technology |
|-------------|------------|
| Frontend    | React.js, Axios, CSS |
| Backend     | Node.js, Express.js |
| Database    | MongoDB |
| Auth        | JWT, bcryptjs |

---

## ⚡ Quick Start



```bash
git clone https://github.com/kavyadivine07/school-management-system.git
cd school-management-system
```

## Backend Setup
```bash
cd backend
npm install
npm run dev
```

## Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Frontend runs on:

http://localhost:3000

## Backend runs on:

http://localhost:5000

## Project structure
schoolManagement/

├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│
└── README.md

## API Overview

Auth

Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
GET	/api/auth/me	Get current user
Students
Method	Endpoint	Description
GET	/api/students	Get all students
POST	/api/students	Add student
PUT	/api/students/:id	Update student
DELETE	/api/students/:id	Delete student


## Future Improvements

📧 Email notifications for attendance, results, and announcements

💳 Fee management system with payment tracking

📊 Advanced analytics dashboard for performance insights

📱 Mobile app version (React Native)

☁️ Cloud deployment (Render / Vercel / AWS)

🧾 Export reports as PDF (students, attendance, results)

🔔 Real-time notifications system

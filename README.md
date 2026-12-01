# Student Attendance Management System

A backend-based Student Attendance Management System developed using Node.js, Express.js, and MongoDB. This project provides REST APIs to manage student records, subjects, and attendance securely.

## Features

- User Registration and Login
- JWT-based Authentication
- Password Hashing using bcryptjs
- Authentication Middleware
- Add and View Student Records
- Add and View Subject Records
- Mark Student Attendance (Present/Absent)
- View All Attendance Records
- View Individual Student Attendance
- MongoDB Database Integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- Postman

## Project Structure

```text
Student-Attendance-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── studentController.js
│   ├── subjectController.js
│   └── attendanceController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── user.js
│   ├── Student.js
│   ├── Subject.js
│   └── Attendance.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── studentRoutes.js
│   ├── subjectRoutes.js
│   └── attendanceRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd Student-Attendance-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the values with your actual MongoDB connection string and a secure JWT secret.

### 5. Start the Server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Student Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |

### Subject Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/subjects` | Add a subject |
| GET | `/api/subjects` | Get all subjects |

### Attendance Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance` | Get all attendance |
| GET | `/api/attendance/:studentId` | Get student attendance |

### User Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |

Protected endpoints require a valid JWT Bearer Token.

## API Testing

All APIs are tested using Postman.

## Project Objective

The objective of this project is to simplify student attendance management by providing a centralized backend system for maintaining student information, subject details, and attendance records.

## Future Improvements

- Role-based access control
- Attendance percentage calculation
- Attendance reports
- Date-wise attendance filtering
- Frontend integration

## Author

**Shubham kumar**
**Devansh Dixit**
**Ankit Kumar**

Student Attendance Management System

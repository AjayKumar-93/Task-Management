# Task Management

A full-stack Task Manager web application built using React.js, Node.js, Express.js, MongoDB, and JWT Authentication.
Users can register, log in securely, create tasks, update tasks, delete tasks, and manage their daily workflow efficiently.

---

# Features

* User Authentication (Signup & Login)
* JWT-based Authorization
* Protected Routes
* Add New Tasks
* Update Task Status
* Delete Tasks
* View All Tasks (User-specific)
* Search & Filter Tasks
* Pagination (6 tasks per page)
* Sort by Created Date (Newest/Oldest First)
* Dashboard Statistics (Total, Pending, Completed, In Progress tasks)
* Dark Mode (with state persistence)
* Loading Spinner Support
* Responsive UI Design
* MongoDB Database Integration

---

# Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* CSS3
* Bootstrap 5
* Bootstrap Icons

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv
* cors
* Jest & Supertest (Unit Testing)

---

# Project Structure

## Frontend

```bash
src/
│
├── components/
│   ├── Loader.jsx
│   ├── Navbar.jsx
│   └── TaskCard.jsx
├── pages/
│   ├── AddTask.jsx
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   └── Register.jsx
├── services/
│   ├── authService.js
│   └── taskService.js
├── App.js
├── App.css
└── index.js
```

## Backend

```bash
backend/
│
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── Task.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── tests/
│   └── api.test.js
├── .env
├── server.js
└── package.json
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install Dependencies

```bash
npm install
```

## Start Frontend

```bash
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# Backend Setup

## Navigate to backend

```bash
cd backend
```

## Install Dependencies

```bash
npm install
```

## Create .env File

```env
MONGO_URI=mongodb://localhost:27017/mini_project_portal
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
```

## Start Backend

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# API Endpoints

## Authentication

### Signup

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Tasks

### Get All Tasks

```http
GET /api/tasks
```

### Get Task Statistics

```http
GET /api/tasks/stats
```

### Add Task

```http
POST /api/tasks
```

### Update Task

```http
PUT /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

# Authentication

Protected routes require JWT token in headers.

Example:

```javascript
headers: {
   Authorization: `Bearer ${jwtToken}`
}
```
---
# ScreenShots

## Login Page
<img width="1920" height="1200" alt="Screenshot (29)" src="https://github.com/user-attachments/assets/3801c8b2-c79e-4d40-9e4b-160e6d540c83" />

## Home Page
<img width="1920" height="1200" alt="Screenshot (27)" src="https://github.com/user-attachments/assets/4b830d90-3a44-40d9-8e4a-49a44e69b57a" />

## Add Task Page
<img width="1920" height="1200" alt="Screenshot (28)" src="https://github.com/user-attachments/assets/25b0f4ff-eaaf-4e32-9501-39b230613ed3" />

---

# Future Improvements

* Task priority support (Low, Medium, High)
* Due date reminders
* Drag and Drop Tasks
* E-mail notifications for task completion

---

# Author

AjayKumar

---

# License

This project is open-source and available under the MIT License.

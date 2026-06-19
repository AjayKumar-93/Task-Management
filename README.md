# Mini Project Management Portal

A complete, production-ready, and fresher-friendly Full Stack Task Management Portal. Built using React.js (Frontend), Express.js (Backend), and MongoDB (Database), it allows users to create, delete, list, filter, and complete project tasks in a modern responsive interface with full dark mode support.

---

## Folder Structure

```text
project-root/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection helper
│   ├── controllers/
│   │   └── taskController.js   # API route controllers (CRUD logic)
│   ├── models/
│   │   └── Task.js             # Mongoose Schema for tasks
│   ├── routes/
│   │   └── taskRoutes.js       # Express Router mappings
│   ├── .env                    # Local environment variables
│   ├── .env.example            # Environment variables template
│   ├── package.json            # Backend dependencies & scripts
│   └── server.js               # Backend entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html          # HTML base template (Google fonts pre-loaded)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation header with dark/light mode toggle
│   │   │   ├── Loader.jsx      # Center spinner for loading state
│   │   │   └── TaskCard.jsx    # Component representing a single task card
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx   # List tasks with filters and task operations
│   │   │   └── AddTask.jsx     # Add task form with validations
│   │   ├── services/
│   │   │   └── taskService.js  # Axios API wrapper for HTTP operations
│   │   ├── App.js              # Application router & theme controller
│   │   ├── App.css             # Main styling, custom transitions & themes
│   │   └── index.js            # React mounting entry point
│   ├── package.json            # Frontend dependencies & scripts
│   └── package-lock.json
│
└── README.md                   # Project documentation
```

---

## Features

1. **Dashboard Page**
   - Displays all tasks (displays title, description, status badge, and creation date).
   - Filter tasks by status: **All**, **Pending**, **In Progress**, and **Completed**.
   - Mark task status directly via action shortcuts (Start/Complete/Reopen).
   - Deletion of tasks with confirmation prompts.

2. **Add Task Form**
   - Validation on both front-end (real-time and submission checks) and back-end (Mongoose Schema constraints).
   - Enforces a required Title field.
   - Enforces a minimum length of 20 characters on Description.
   - Initial status selection dropdown.

3. **Loading & Empty States**
   - Reusable Bootstrap spinner shown during API calls.
   - Illustrative instructions when no tasks exist or no tasks match the filter.

4. **Responsive Layout**
   - Mobile, tablet, and desktop friendly structure using Bootstrap 5 grid layout.

5. **Bonus Feature: Dark Mode**
   - Toggle switch in navbar.
   - Persisted theme settings using `localStorage`.
   - Smooth theme transition animations.

---

## Tech Stack

- **Frontend**: React.js (v18), React Router DOM (v6), Axios, Bootstrap (v5), Bootstrap Icons.
- **Backend**: Node.js, Express.js, Mongoose, CORS, Dotenv.
- **Database**: MongoDB.

---

## Installation & Setup

Ensure you have **Node.js** and **MongoDB** installed on your system.

### 1. Database Setup
Ensure MongoDB is running locally at `mongodb://localhost:27017` or use a MongoDB Atlas cloud instance.

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Set up environmental configurations:
   ```bash
   copy .env.example .env
   ```
   Modify `.env` to specify your custom `PORT` or `MONGO_URI` if needed:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/mini_project_portal
   ```
3. Install dependencies and start the backend development server:
   ```bash
   npm install
   npm run dev
   ```
   The backend will start listening on `http://localhost:5000`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies and start the React application:
   ```bash
   npm install
   npm start
   ```
   The portal will open in your default browser at `http://localhost:3000`.

---

## REST API Reference

All requests and responses use JSON.

### 1. Get All Tasks
- **Route**: `GET /api/tasks`
- **Description**: Returns all tasks in descending order of creation date.
- **Success Response (200 OK)**:
  ```json
  [
    {
      "_id": "6673199fbf25...",
      "title": "Setup Node Server",
      "description": "Initialize express and configure the database routes.",
      "status": "In Progress",
      "created_at": "2026-06-19T15:44:00.000Z"
    }
  ]
  ```

### 2. Create Task
- **Route**: `POST /api/tasks`
- **Description**: Validates and creates a new task.
- **Request Body**:
  ```json
  {
    "title": "Setup React router",
    "description": "Install router package and configure paths for dashboard.",
    "status": "Pending"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "_id": "66731a5ebf25...",
    "title": "Setup React router",
    "description": "Install router package and configure paths for dashboard.",
    "status": "Pending",
    "created_at": "2026-06-19T15:46:00.000Z"
  }
  ```
- **Error Response (400 Bad Request)**:
  ```json
  { "message": "Description must be at least 20 characters long." }
  ```

### 3. Update Task Status
- **Route**: `PUT /api/tasks/:id`
- **Description**: Updates the status of a specific task.
- **Request Body**:
  ```json
  {
    "status": "Completed"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "_id": "66731a5ebf25...",
    "title": "Setup React router",
    "description": "Install router package and configure paths for dashboard.",
    "status": "Completed",
    "created_at": "2026-06-19T15:46:00.000Z"
  }
  ```

### 4. Delete Task
- **Route**: `DELETE /api/tasks/:id`
- **Description**: Deletes a task from the database.
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Task deleted successfully.",
    "id": "66731a5ebf25..."
  }
  ```

---

## Key Assumptions & Implementations

1. **Fresher-Friendly Architecture**: Code is kept flat, modular, and self-documenting. Redux is omitted in favor of component-level hooks, state variables, and clean API services (Axios), which fits a 3-hour assessment expectation perfectly.
2. **MongoDB Fallback**: The Mongoose configuration includes a local database name fallback (`mini_project_portal`) to prevent app crashes when run without env custom configs.
3. **Database Cleanups**: Mongoose strict validation is matched on the frontend to ensure errors are returned cleanly to the user.
4. **Theme Preference**: Dark Mode queries system preferences (`prefers-color-scheme`) on the first load and saves subsequent edits to `localStorage`.

---

## Future Improvements

1. **Task Edit Action**: Allow users to edit titles and descriptions of existing tasks.
2. **Pagination**: Add page pagination on the dashboard for better performance with hundreds of tasks.
3. **Task Sorting**: Allow sorting tasks by title, status, or date (ascending/descending).
4. **Search Bar**: Add a search bar to filter tasks by title or description keywords.
5. **Due Dates & Priority**: Enforce due dates and priorities (Low, Medium, High).

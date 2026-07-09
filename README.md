# 📝 TaskSync - Premium Task Manager Application

TaskSync is a modern, fully-functional MERN stack Task Management Application. It features JWT authentication, comprehensive task CRUD operations, real-time priority and status filtering, text search, and a beautiful, responsive dark-mode user interface built with Tailwind CSS.

---

## 📂 Project Structure

```
full stack/
├── backend/            # Express, Node.js API with MongoDB
└── frontend/           # React, Vite, Tailwind CSS Single Page Application
```
---

## 🛠️ Technology Stack

### Backend
- **Node.js** (v18+) & **Express**
- **MongoDB** with **Mongoose** (ODM)
- **JSON Web Token (JWT)** (Authentication)
- **bcryptjs** (Password hashing)
- **cors** & **dotenv**

### Frontend
- **React** (v19) & **Vite** (Build Tool)
- **Tailwind CSS** (v4)
- **React Router DOM** (v7) (Routing and Navigation)
- **Axios** (HTTP requests)
- **React Hot Toast** (User notifications)
- **Lucide React** (Modern, clean icon set)

---

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [MongoDB](https://www.mongodb.com/) (either running locally or a MongoDB Atlas cloud connection URI)

---

## 🚀 Setup & Installation

Follow these steps to set up and run the application locally.

### 1. Backend Setup

1. Open your terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install the backend dependencies:
   ```bash
   npm install
   ```

3. Configure your Environment Variables:
   Create a `.env` file in the root of the `backend/` directory (you can copy the structure below):
   ```env
   PORT=5001
   MONGO_URI=mongodb+srv://intern:interndb@intern.i4nc4jn.mongodb.net/intern
   JWT_SECRET=taskmanager
   ```
   > [!NOTE]
   > Replace the `MONGO_URI` with your own local MongoDB connection string (`mongodb://localhost:27017/taskmanager`) or your MongoDB Atlas cluster URI if needed.

4. Start the backend server:
   - For **Development** (runs nodemon for auto-reloading):
     ```bash
     npm run dev
     ```
   - For **Production**:
     ```bash
     npm start
     ```
   The backend API will start running at `http://localhost:5001`.

---

### 2. Frontend Setup

1. Open a new terminal window/tab and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install the frontend dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

   The frontend application will compile and start running, typically at `http://localhost:5173`. Open this URL in your web browser to interact with the application.

---

## 🔑 Key Features & How to Use

1. **Authentication**: 
   - Register a new account or log in with existing credentials.
   - All task operations are secured. Authentication status is managed securely in the React client and persists using `localStorage`.

2. **Task Creation and Management**:
   - Create new tasks with a title, description, due date, and priority level (`low`, `medium`, or `high`).
   - Edit, delete, or mark tasks as completed directly from the Dashboard.

3. **Filtering & Searching**:
   - Search for tasks in real-time by typing in the search bar.
   - Filter your tasks instantly by status (`Pending`, `Completed`) or priority (`Low`, `Medium`, `High`).

4. **Visual Indicators**:
   - Overdue tasks are highlighted with visual indicators to keep you on schedule.
   - Colors dynamically adapt based on priority (e.g., high priority tasks are tagged in crimson/red, low priority tasks in soft slate/blue).

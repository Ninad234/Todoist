
# Project Title

A brief description of what this project does and who it's for


# Project Title

A brief description of what this project does and who it's for


# ✅ Personal To-Do Web Application

**A secure, multi-user task management platform built on the MERN Stack with strict per-user data isolation.**

[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express%20js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Node.js](https://img.shields.io/badge/ts--node-3178C6?style=for-the-badge&logo=ts-node&logoColor=white)](https://nodejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)](https://jwt.io)
[![License: MIT](https://img.shields.io/badge/MIT-green?style=for-the-badge)](https://opensource.org)

- [Overview](#-overview)
- [Features](#-key-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation--setup)
- [Configuration](#step-2-configure-the-database-choose-one-way)
- [How It Works](#how-it-works)
- [API Endpoints](#-api-reference)
- [Dependencies](#️-tech-stack)
- [Deployment](#-deployment-options)


---

## 📖 Overview

The **Personal To-Do Web Application** is a full-stack task manager designed for speed, clarity, and strict multi-tenant privacy. Users can organize tasks by priority and deadline, monitor real-time productivity metrics, and manage their accounts knowing that every database query is strictly scoped to their authenticated session.

---

## ✨ Key Features

- **🔐 Stateless JWT Authentication:** Secure registration and login powered by JSON Web Tokens (`jsonwebtoken`) and salted password hashing (`bcryptjs`).
- **🛡️ Strict User Data Isolation:** Backend controllers enforce ownership checks (`userId: req.user.id`) on every read, update, toggle, and delete operation—preventing cross-user data leaks (IDOR).
- **📝 Complete Task Lifecycle (CRUD):** Create, edit, and delete tasks with a title, rich description, priority level (`Low`, `Medium`, `High`), due date & time, and status (`Pending`, `Completed`).
- **⚡ One-Click Status Toggle:** Instantly mark tasks as completed or reopen them without opening an edit modal.
- **📊 Live Dashboard Analytics:** Dynamic summary cards displaying **Pending**, **Completed**, **Overdue** (pending + past due date), and **Upcoming** (pending + future due date) counts.
- **🔍 Instant Search & Multi-Filter:** Filter tasks simultaneously by keyword (title/description), completion status, and priority tier.
- **👤 Account & Security Settings:** Update profile details (name, email) and rotate passwords with mandatory current-password verification.

---

## 🛠️ Tech Stack

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite), React Router v6, Tailwind CSS, Lucide Icons | Fast SPA routing, responsive UI, and utility-first styling |
| **HTTP Client** | Axios | Centralized API requests with automatic JWT & 401 interceptors |
| **Backend** | Node.js, Express.js | RESTful API server and custom authentication middleware |
| **Database** | MongoDB, Mongoose ODM | Document storage, schema validation, and indexed queries |
| **Security** | `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` | Token signing/verification, password hashing, and environment isolation |

---

## 📂 Project Structure

```text
todotaskapp/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection handler
│   ├── controllers/
│   │   ├── authController.js       # Register, login, profile & password logic
│   │   └── taskController.js       # Ownership-scoped Task CRUD & toggle logic
│   ├── middleware/
│   │   └── authMiddleware.js       # Bearer token verification -> req.user.id
│   ├── models/
│   │   ├── User.js                 # User schema & password hashing hooks
│   │   └── Task.js                 # Task schema with indexed userId reference
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth/* endpoints
│   │   └── taskRoutes.js           # /api/tasks/* endpoints
│   ├── .env.example                # Environment variable template
│   ├── package.json
│   └── server.js                   # Express app initialization & middleware
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Navigation bar & logout trigger
│   │   │   ├── ProtectedRoute.jsx  # Client-side auth route guard
│   │   │   ├── TaskCard.jsx        # Individual task display & quick actions
│   │   │   └── TaskModal.jsx       # Create / Edit task modal form
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Global user & token state management
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx       # Stats overview, filters & task list
│   │   │   ├── Login.jsx           # User login view
│   │   │   ├── Profile.jsx         # Profile & password update view
│   │   │   └── Register.jsx        # User registration view
│   │   ├── services/
│   │   │   └── api.js              # Pre-configured Axios instance
│   │   ├── App.jsx                 # Route definitions
│   │   └── main.jsx                # React DOM entry point
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

Ensure you have the following installed before starting:
- **Node.js** `v18.0.0` or higher (`node -v`)
- **npm** `v9.0.0` or higher (`npm -v`)
- **MongoDB** (choose **Option A** or **Option B** below)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com<your-username>/todotaskapp.git
cd todotaskapp
```

---

### Step 2: Configure the Database (Choose One Way)

#### Option A: Local MongoDB Instance
1. Install and start the MongoDB Community Server locally (`mongod`).
2. Use the local connection string:
   ```text
   mongodb://127.0.0.1:27017/todoapp
   ```

#### Option B: Cloud Database via MongoDB Atlas (Recommended for Production)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a database user with read/write permissions.
3. Under **Network Access**, whitelist your IP address (or `0.0.0.0/0` for development).
4. Copy your SRV connection string:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
   ```

---

### Step 3: Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file from the example template:

```bash
# macOS / Linux
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

Open `backend/.env` and configure your variables (never commit real secrets):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todoapp
JWT_SECRET=replace_this_with_a_64_char_random_hex_string
JWT_EXPIRES_IN=7d
```

Start the backend server:

```bash
# Development mode (auto-restarts on file changes via nodemon)
npm run dev

# Production mode
npm start
```

> The REST API will be live at `http://localhost:5000/api`.

---

### Step 4: Frontend Setup

Open a **second terminal** window:

```bash
cd frontend
npm install
```

*(Optional)* If your backend runs on a custom host or port, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:

```bash
npm run dev
```

> Open **`http://localhost:5173`** in your browser, register a new account, and start managing tasks.

---

## ⚙️ Environment Variables

| Variable | Location | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `PORT` | `backend/.env` | No | `5000` | Port on which the Express API listens |
| `MONGO_URI` | `backend/.env` | **Yes** | — | MongoDB local URI or Atlas SRV connection string |
| `JWT_SECRET` | `backend/.env` | **Yes** | — | Cryptographic secret key used to sign/verify JWTs |
| `JWT_EXPIRES_IN` | `backend/.env` | No | `7d` | Expiration window for issued tokens (e.g., `1d`, `7d`) |
| `VITE_API_URL` | `frontend/.env` | No | `http://localhost:5000/api` | Base URL for backend API requests |

---

## 🗄️ Database Schemas

### `User` Collection (`models/User.js`)

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated | Unique user identifier |
| `name` | `String` | Required, trimmed | User's display name |
| `email` | `String` | Required, unique, lowercase | User's login email address |
| `password` | `String` | Required, `select: false` | `bcryptjs` salted password hash |
| `createdAt` | `Date` | Auto-generated | Account creation timestamp |

### `Task` Collection (`models/Task.js`)

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated | Unique task identifier |
| `userId` | `ObjectId` | Required, `ref: 'User'`, Indexed | Owner of the task |
| `title` | `String` | Required, trimmed | Short task headline |
| `description` | `String` | Optional, default `""` | Detailed task notes |
| `priority` | `String` | Enum: `Low`, `Medium`, `High` | Task urgency level (default: `Medium`) |
| `status` | `String` | Enum: `Pending`, `Completed` | Completion state (default: `Pending`) |
| `dueDate` | `Date` | Optional | Target completion date and time |
| `createdAt` | `Date` | Auto-generated | Task creation timestamp |

---

## 📡 API Reference

All protected routes require the following HTTP header:
```http
Authorization: Bearer <your_jwt_token>
```

### Authentication Endpoints (`/api/auth`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | ❌ | Register a new user and return a signed JWT |
| `POST` | `/api/auth/login` | ❌ | Authenticate credentials and return a signed JWT |
| `GET` | `/api/auth/profile` | ✅ | Retrieve the logged-in user's profile |
| `PUT` | `/api/auth/profile` | ✅ | Update user's `name` and/or `email` |
| `PUT` | `/api/auth/password` | ✅ | Change password (requires `currentPassword`) |

### Task Endpoints (`/api/tasks`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/tasks` | ✅ | Fetch all tasks belonging to the authenticated user |
| `POST` | `/api/tasks` | ✅ | Create a new task linked to `req.user.id` |
| `PUT` | `/api/tasks/:id` | ✅ | Update a specific task owned by the user |
| `DELETE` | `/api/tasks/:id` | ✅ | Permanently delete a task owned by the user |
| `PATCH` | `/api/tasks/:id/toggle` | ✅ | Toggle task status between `Pending` and `Completed` |

### Sample Request & Response (`POST /api/tasks`)

**Request Body:**
```json
{
  "title": "Finalize Q3 architecture review",
  "description": "Verify database indexes and JWT expiration policy",
  "priority": "High",
  "dueDate": "2026-12-25T17:00:00.000Z"
}
```

**Success Response (`201 Created`):**
```json
{
  "_id": "6763f9a1b2c3d4e5f6071829",
  "userId": "6763f800a1b2c3d4e5f60711",
  "title": "Finalize Q3 architecture review",
  "description": "Verify database indexes and JWT expiration policy",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-25T17:00:00.000Z",
  "createdAt": "2026-12-19T12:00:00.000Z"
}
```

---

## 🔒 Architecture & Security

### 1. Authentication Lifecycle
```text
[Client] -- POST /api/auth/login --> [Express Server]
[Client] <-- Signed JWT Token ------ [Verify bcrypt Hash]
   │
   ├─ Stores token in localStorage
   ├─ Axios Request Interceptor injects: Authorization: Bearer <token>
   └─ Axios Response Interceptor catches 401 -> clears storage & redirects to /login
```

### 2. Zero-Trust User Data Isolation
- **Server-Assigned Ownership:** When creating a task, `userId` is extracted strictly from the verified JWT payload (`req.user.id`)—any `userId` sent in the request body is ignored.
- **Compound Query Filtering:** Every read, update, toggle, and delete operation queries both `_id` and `userId`:
  ```js
  // Accessing another user's task ID yields null -> 404 Not Found
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );
  ```

---

## 🚢 Deployment Options

| Component | Recommended Platforms | Build / Start Command | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend** | [Vercel](https://vercel.com), [Netlify](https://netlify.com), Cloudflare Pages | `npm run build` (outputs `dist/`) | Set `VITE_API_URL` to your live backend URL; add SPA fallback rewrite (`/* -> /index.html`). |
| **Backend** | [Render](https://render.com), [Railway](https://railway.app), AWS EC2 | `npm start` | Configure `MONGO_URI`, `JWT_SECRET`, and `CORS` origin for your frontend domain. |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) | Managed Cloud | Use M0 Free Tier; restrict network access to your backend host's IP range. |

---

## 🖼️ Screenshots

> *Replace the placeholders below with actual captures stored in `docs/screenshots/`.*

| Authentication (`Login` & `Register`) | Task Dashboard & Live Metrics |
| :---: | :---: |
| ![Login Screen](docs/screenshots/login.png) | ![Dashboard View](docs/screenshots/dashboard.png) |

| Create / Edit Task Modal | User Profile & Password Security |
| :---: | :---: |
| ![Task Modal](docs/screenshots/task-modal.png) | ![Profile Settings](docs/screenshots/profile.png) |

---

## 🧰 Troubleshooting

- **`MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`**
  - Ensure your local MongoDB service is running, or switch `MONGO_URI` in `backend/.env` to a valid MongoDB Atlas connection string.
- **`401 Unauthorized` loop on the frontend**
  - Check that `JWT_SECRET` in `backend/.env` has not changed since your token was issued, and clear `localStorage` in browser DevTools.
- **CORS errors in browser console**
  - Confirm `VITE_API_URL` in `frontend/.env` matches your backend port (`http://localhost:5000/api`) without a trailing slash.

---

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/task-tags`).
3. Commit your changes (`git commit -m "feat: add custom task tags"`).
4. Push to the branch (`git push origin feature/task-tags`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

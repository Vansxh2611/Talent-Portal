# 🏢 TalentPortal — Recruitment Portal

A full-stack Recruitment Portal built with **React**, **Node.js/Express**, **MongoDB**, and **JWT authentication**. Designed as a clean, beginner-friendly final-year college project.

---

## 📁 Folder Structure

```
Recrutment_project/
├── backend/
│   ├── middleware/
│   │   ├── auth.js          # JWT verification middleware
│   │   └── roleCheck.js     # Role-based authorization middleware
│   ├── models/
│   │   ├── User.js          # User schema (name, email, password, role)
│   │   ├── Job.js           # Job schema
│   │   └── Application.js   # Application schema (with resumeUrl)
│   ├── routes/
│   │   ├── auth.js          # POST /api/auth/register, /login
│   │   ├── jobs.js          # CRUD for jobs
│   │   └── applications.js  # Apply, view my apps, view applicants
│   ├── uploads/             # Uploaded resumes stored here
│   ├── .env                 # Environment variables
│   ├── server.js            # Express app entry point
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx   # Role-aware navigation bar
    │   ├── context/
    │   │   └── AuthContext.jsx # Global auth state (user, token)
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Jobs.jsx         # Public job listings with search
    │   │   ├── ApplyJob.jsx     # Candidate: apply with resume upload
    │   │   ├── MyApplications.jsx # Candidate: view applied jobs
    │   │   ├── CreateJob.jsx    # Recruiter: post a new job
    │   │   ├── EditJob.jsx      # Recruiter: edit existing job
    │   │   ├── MyJobs.jsx       # Recruiter: manage posted jobs
    │   │   └── Applicants.jsx   # Recruiter: view applicants per job
    │   ├── services/
    │   │   └── api.js       # Axios instance + all API calls
    │   ├── App.js           # Routing + ProtectedRoute
    │   ├── index.js
    │   └── index.css        # Global CSS design system
    └── package.json
```

---

## ⚙️ Prerequisites

- **Node.js** v16+ — https://nodejs.org
- **MongoDB** — running locally on `mongodb://localhost:27017`
  - Install: https://www.mongodb.com/try/download/community
  - Or use MongoDB Atlas (update `MONGO_URI` in `.env`)

---

## 🚀 Setup & Run

### 1. Clone / Open the project

```bash
cd Recrutment_project
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Edit `.env` if needed (default values work for local MongoDB):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/recruitment_portal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

Start the backend:
```bash
npm run dev       # uses nodemon (auto-restart on changes)
# or
npm start         # plain node
```

Backend runs on → **http://localhost:5000**

---

### 3. Setup Frontend

```bash
cd ../frontend
npm install
npm start
```

Frontend runs on → **http://localhost:3000**

---

## 🔑 API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register (name, email, password, role) |
| POST | `/api/auth/login` | Login → returns JWT token |

### Jobs
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/api/jobs` | Public |
| GET | `/api/jobs/my` | Recruiter only |
| GET | `/api/jobs/:id` | Public |
| POST | `/api/jobs` | Recruiter only |
| PUT | `/api/jobs/:id` | Recruiter (own jobs) |
| DELETE | `/api/jobs/:id` | Recruiter (own jobs) |

### Applications
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/applications/apply` | Candidate only (multipart/form-data) |
| GET | `/api/applications/my` | Candidate only |
| GET | `/api/applications/job/:jobId` | Recruiter only |

---

## 👥 User Roles

| Feature | Candidate | Recruiter |
|---------|-----------|-----------|
| Browse all jobs | ✅ | ✅ |
| Apply to job (resume upload) | ✅ | ❌ |
| View my applications | ✅ | ❌ |
| Post new job | ❌ | ✅ |
| Edit / Delete own jobs | ❌ | ✅ |
| View applicants per job | ❌ | ✅ |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| File Upload | Multer (local `/uploads` folder) |
| Styling | Vanilla CSS with Inter font |

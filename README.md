# Job Application Tracker (MERN Stack)

A clean, responsive full-stack web application built with **MongoDB, Express.js, React.js (Vite), and Node.js** that helps job seekers organize, track, and monitor their job applications in one centralized dashboard.

---

## Problem Statement

During a job search, applicants often apply to dozens of companies across multiple job portals and lose track of where they applied, when they applied, and which stage each application is in. Spreadsheets quickly become cluttered and hard to filter or update.

## Project Objectives

- Provide a centralized dashboard to log and monitor all job applications.
- Display real-time summary counts (**Total**, **Applied**, **Interview**, **Selected**, **Rejected**) backed by MongoDB.
- Support full **CRUD** operations (Create, Read, Update, Delete) with form validation and error handling.
- Enable quick status updates and status-based filtering.
- Maintain a clean, beginner-friendly MERN architecture with separated routes, controllers, models, and reusable React components.

---

## Technologies Used

### Frontend
- **React.js** (with Hooks)
- **Vite** (fast development server and bundler)
- **JavaScript (ES6+)**
- **CSS3** (responsive grid & clean dashboard styling)
- **Axios** (HTTP client for REST API requests)

### Backend
- **Node.js**
- **Express.js** (REST API & error middleware)
- **dotenv** (environment variable management)
- **cors** (Cross-Origin Resource Sharing)

### Database
- **MongoDB Atlas**
- **Mongoose** (schema modeling & validation)

---

## Folder Structure

```text
Job-Tracker/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationTable.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── EditModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── StatusFilter.jsx
│   │   │   └── SummaryCards.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Application.js
│   │   └── User.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── authRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## Application Features

- **User Authentication**: Registration and Login pages powered by JWT and `bcryptjs`, keeping each user's job applications private.
- **Dashboard Summary Cards**: Dynamically displays counts for Total Applications, Applied, Interview, Selected, and Rejected.
- **Add Job Application**: Form with validation for Company Name, Job Role, Applied Date, Application Status, and optional Job Description.
- **View Applications**: Responsive table showing company details, role, applied date, interactive status badge, and action buttons.
- **Edit Application**: Modal form pre-populated with existing details to update any field in MongoDB.
- **Quick Status Update**: Change application status (`Applied`, `Interview`, `Selected`, `Rejected`) directly from the table or edit modal.
- **Delete Application**: Confirmation dialog before permanently removing a record from the database.
- **Status Filtering**: Filter applications by `All Applications`, `Applied`, `Interview`, `Selected`, or `Rejected`.

---

## Installation Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and connection string

### 1. Clone or Download the Repository

```bash
cd Job-Tracker
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

---

## Environment Variable Setup

In the `server/` directory, copy `.env.example` to `.env`:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and add your MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/job-tracker?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_strong_secret_key
```

> **Note:** Never commit your `.env` file or hardcode database credentials in source files. Make sure your IP address is allowed in MongoDB Atlas Network Access.

---

## How to Run Frontend and Backend

Open **two terminal windows**:

### Terminal 1 — Start the Backend Server
```bash
cd server
npm run dev
```
The Express API server will start on `http://localhost:5000`.

### Terminal 2 — Start the Frontend Client
```bash
cd client
npm run dev
```
The Vite React app will start on `http://localhost:5173`. Vite proxies `/api` requests automatically to `http://localhost:5000`.

---

## API Endpoint Descriptions

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check endpoint to verify the API is running |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Log in an existing user and return a JWT |
| `GET` | `/api/auth/me` | Get the currently authenticated user (requires `Authorization: Bearer <token>`) |
| `GET` | `/api/applications` | Retrieve all applications for the logged-in user (supports `?status=...`) |
| `GET` | `/api/applications/:id` | Retrieve a single job application by MongoDB ObjectId |
| `POST` | `/api/applications` | Create a new job application |
| `PUT` | `/api/applications/:id` | Update an existing job application by ID |
| `DELETE` | `/api/applications/:id` | Delete a job application by ID |

### Sample Request Body (`POST /api/applications`)

```json
{
  "companyName": "Acme Corp",
  "jobRole": "Full Stack Developer Intern",
  "appliedDate": "2026-12-03",
  "status": "Applied",
  "description": "MERN stack internship role"
}
```

---

## How Frontend, Backend, and Database Communicate

1. **React Frontend (`client/`)**: The user interacts with components (forms, filters, buttons) in `Dashboard.jsx`. Axios functions in `services/api.js` send HTTP requests (`GET`, `POST`, `PUT`, `DELETE`) to `/api/applications`.
2. **Vite Proxy / Express Server (`server/`)**: During development, Vite forwards `/api/*` requests to `http://localhost:5000`. Express parses JSON bodies (`express.json()`), matches routes in `applicationRoutes.js`, and runs business logic and validation in `applicationController.js`.
3. **Mongoose & MongoDB Atlas (`server/models/Application.js`)**: Controllers call Mongoose methods (`find`, `findById`, `create`, `findByIdAndUpdate`, `findByIdAndDelete`), which validate data against `applicationSchema` and persist/query documents in MongoDB Atlas.
4. **Response Cycle**: MongoDB returns the result to Mongoose -> Express sends a structured JSON response (`{ success, data, message }`) -> Axios resolves the response -> React updates component state and re-renders the UI.

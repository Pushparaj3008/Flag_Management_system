# Multi-Tenant Feature Flag Management System

A full-stack, SaaS-like feature-flag management application built with **Node.js (Express)**, **React**, and **MySQL**. This system allows for the centralized management of feature flags across different organizations with a robust Role-Based Access Control (RBAC) architecture.

## 🚀 Features

- **Multi-Tenant Architecture**: Data is securely partitioned by Organization.
- **Custom JWT Authentication**: Fully custom-built authentication system using JSON Web Tokens (no third-party Auth providers).
- **Role-Based Access Control (RBAC)**:
  - **Super Admin**: Can create, edit, and delete organizations. Deleting an organization cascades and securely removes all associated users and feature flags.
  - **Organization Admin**: Can sign up under a specific organization, create feature flags, rename them, and toggle them on/off in real-time.
  - **End User**: Can sign up under their organization and query the backend to check if specific features (e.g., `dark_mode`) are enabled for them.
- **Unified Portal**: A sleek, glassmorphism-styled React frontend with inline editing and context-aware routing.
- **Layered Backend Architecture**: Clean separation of concerns using `Routes`, `Controllers`, `Services`, and `Middlewares`.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), React Router DOM, Axios, Vanilla CSS (Glassmorphism design).
- **Backend**: Node.js, Express, MySQL2 (Promises), JSONWebToken (JWT), Bcrypt.
- **Database**: MySQL with relational integrity (Foreign Keys & `ON DELETE CASCADE`).

## ⚙️ Prerequisites

Before running this project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MySQL](https://www.mysql.com/) Server (Running locally or remotely)

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/Pushparaj3008/Flag_Management_system.git
cd Flag_Management_system
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory and add your MySQL and JWT configurations:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=feature_flags_db
JWT_SECRET=your_super_secret_jwt_key
```
*Note: The backend will automatically connect to MySQL and execute the `schema.sql` file to create the necessary databases and tables upon startup.*

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd Frontend
npm install
```

## 🚀 Running the Application

You will need to run both the frontend and backend servers simultaneously.

**Start the Backend server:**
```bash
cd backend
npm run dev
```

**Start the Frontend server:**
```bash
cd Frontend
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend API will run on `http://localhost:5000`.

## 📖 Usage Guide

1. **Initial Setup (Super Admin)**:
   - Navigate to `http://localhost:5173/login`.
   - Select **Super Admin** from the dropdown. 
   - Login using the hardcoded credentials (configured in `authController.js` or `authService` - typically `superadmin` / `password123` unless modified).
   - Create a new Organization (e.g., "Acme Corp").

2. **Organization Administration (Admin)**:
   - Go to the **Sign Up** tab.
   - Select **Organization Admin** as your role, pick "Acme Corp" from the dropdown, and create an account.
   - Login to the Admin Dashboard.
   - Create, edit, and toggle Feature Flags (e.g., `new_dashboard` -> `ENABLED`).

3. **End User Verification (User)**:
   - Go to the **Sign Up** tab.
   - Select **End User** as your role, pick "Acme Corp", and create an account.
   - Login to the User Portal.
   - Type in the feature key (e.g., `new_dashboard`) to securely check if it is enabled for your organization.

## 🔒 Security & Architecture Decisions
- **Middleware Protection**: All API routes except public org listings and sign-ups are protected by `authenticateToken` and `requireRole` middlewares.
- **Contextual Security**: When End Users check a feature flag, they do not manually supply their `org_id`. The backend strictly extracts their `org_id` from their securely signed JWT payload to prevent data leakage across tenants.

---
*Built by Pushparaj*

# User CRUD Application

A production-ready fullstack user management application.

## Tech Stack

### Backend
- **Framework**: FastAPI
- **ORM**: SQLAlchemy 2.0
- **Validation**: Pydantic v2
- **Database**: SQLite (default) / PostgreSQL support
- **Security**: Passlib (Bcrypt) for password hashing

### Frontend
- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS (Custom components)
- **State Management**: Redux Toolkit (Thunks, Slices)
- **Icons**: Lucide React

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The API will be available at `http://localhost:8000`. You can view the docs at `/docs`.

### 2. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## Features
- **Modern UI**: Clean, responsive layout with Sidebar and Glassmorphism.
- **SideSheet Edit**: Real-time user editing with smooth slide-out transitions.
- **Smart Search**: Filter users by name or email with instant results.
- **Pagination**: Efficient server-side pagination.
- **Secure**: All passwords are hashed before storage.
- **Custom Components**: Built from scratch using Tailwind CSS (no UI libraries).

# HRMS Lite

A lightweight Human Resource Management System (HRMS) I built with React, FastAPI, and MongoDB.

## Tech Stack
- **Frontend**: React (Vite)
- **Backend**: FastAPI (Python)
- **Database**: MongoDB

## Features
- **Employee Management**: Add, View, Delete employees.
- **Attendance Management**: Mark daily attendance, View attendance logs.

## Prerequisites
- Node.js (v14+)
- Python (3.9+)
- MongoDB (Local or Atlas)

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure MongoDB:
   - Default connects to `mongodb://localhost:27017`.
   - To use a cloud DB, set `MONGO_DETAILS` environment variable.
5. Run the server:
   ```bash
   python -m uvicorn main:app --reload
   ```
   Server runs at `http://localhost:8000`.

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
   App runs at `http://localhost:5173`.


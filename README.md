# Task Management Application

A complete full-stack task management application built with Node.js, Express, SQLite, and React.

## Project Description
This application allows users to register, log in, and manage their personal tasks. It features a secure authentication system, a responsive UI, and persistent data storage using SQLite.

## Tech Stack
**Backend:**
- Node.js & Express
- SQLite (Persisted to `database.sqlite`)
- JSON Web Token (JWT) for Authentication
- Bcrypt.js for Password Hashing

**Frontend:**
- React (Functional Components, Hooks)
- Axios for API requests
- CSS3 (Clean, Custom Styles)
- React Router DOM for Navigation

## Setup Instructions

### Prerequisites
- Node.js installed on your machine.

### Installation

1. **Clone/Download the project**
   Ensure you have the `task-management-app` folder structure.

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```
   *(Note: This might take a few minutes as it downloads React dependencies)*

## How to Run

### 1. Start the Backend Server
From the root directory:
```bash
cd backend
npm start
```
The server will start on `http://localhost:5000`.
It will automatically create `database.sqlite` if it doesn't exist.

### 2. Start the Frontend Application
Open a new terminal, navigate to the root directory:
```bash
cd frontend
npm start
```
The application will open in your browser at `http://localhost:3000`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks for logged-in user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update task status
- `DELETE /api/tasks/:id` - Delete a task

## Assumptions
- The application runs locally.
- Use `http://localhost:5000` for the backend API.
- Security keys are hardcoded in `.env.example` / code for simplicity (as requested for the assessment). In production, use real environment variables.

## Screenshots
*(Placeholder for application screenshots)*
- Login Screen
- Task Dashboard

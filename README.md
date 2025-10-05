# Full Stack Authentication Application

A production-ready authentication system with React frontend and NestJS backend.

## Quick Start

### Run with Docker Compose (Recommended)

```bash
docker-compose up --build
```

This starts:
- MongoDB on `localhost:27017`
- Backend API on `http://localhost:3000`
- Frontend on `http://localhost:3001`

### Manual Setup

**1. Start MongoDB**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**2. Start Backend**
```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

**3. Start Frontend**
```bash
cd frontend
npm install
npm start
```

## Features

### Frontend (React + TypeScript)
- Sign Up with validation
  - Email: Valid format
  - Name: Min 3 characters
  - Password: Min 8 chars, 1 letter, 1 number, 1 special character
- Sign In
- Protected Application page
- Logout functionality

### Backend (NestJS + MongoDB)
- User registration and login
- JWT authentication
- Password hashing (bcrypt)
- Protected endpoints
- Input validation
- Error handling
- Logging
- API Documentation (Swagger at `/api`)

## API Endpoints

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get user profile (protected)
- `GET /api` - Swagger documentation

## Tech Stack

**Frontend:** React 18, TypeScript, React Router, Axios  
**Backend:** NestJS, MongoDB, Mongoose, JWT, bcrypt  
**DevOps:** Docker, Docker Compose

## Project Structure

```
auth_project/
├── backend/
│   └── src/
│       ├── auth/          # Authentication module
│       ├── users/         # User management
│       ├── common/        # Shared utilities
│       └── main.ts        # Entry point
├── frontend/
│   └── src/
│       ├── api/           # API client
│       ├── pages/         # React pages
│       └── App.tsx        # Main component
└── docker-compose.yml
```

## License

MIT

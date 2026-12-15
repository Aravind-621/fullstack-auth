# Full Stack Authentication System

A modern full-stack authentication and account management application built using React, Node.js, Express.js, Prisma ORM and MySQL.

## Features

- User registration and login
- JWT authentication with HTTP-only cookies
- Role-based access control
- User and admin dashboards
- Profile management
- Change password
- Forgot and reset password
- Gmail SMTP email integration
- Zod request validation
- Centralized error handling
- Password hashing using bcrypt
- Protected routes
- Admin pagination and filtering
- Responsive user interface

## Technology Stack

**Frontend:** React.js, Vite, Tailwind CSS, Axios, React Router, Lucide React(Generated with Ai)

**Backend:** Node.js, Express.js, Prisma ORM, Zod, JWT, bcrypt, Nodemailer

**Database:** MySQL

## Local Installation

Clone the repository and configure the environment variables using the provided .env.example files.

### Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## Security

Passwords are hashed using bcrypt. Authentication uses HTTP-only JWT cookies. Password recovery uses expiring reset tokens. Protected backend routes enforce authentication and role-based authorization.

## Author

Aravind Gundala

Full Stack Developer
# Next.js Authentication Dashboard

## Overview

This project is a Next.js application built with App Router, TypeScript, and Tailwind CSS. It includes authentication, protected routes, middleware-based access control, and a dashboard with server-side pagination, search, sorting, and reusable components.

---

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* React Hooks
* Middleware
* Cookies (js-cookie)

---

## Features

### Authentication

* Login page (`/login`)
* Mock authentication API
* Token stored in cookies
* Logout functionality

### Protected Routes

* Middleware protection for dashboard and profile pages
* Unauthorized users are redirected to the login page

### Dashboard

* Protected dashboard page
* User listing table
* Search users by name or email
* Sorting (ID, Name, Email)
* Pagination
* Loading state
* Error handling

### Reusable Components

* DataTable component for rendering user data

### Type Safety

* Strict TypeScript interfaces
* Shared User model

---

## Project Structure

```text
app
├── api
│   ├── login
│   │   └── route.ts
│   └── users
│       └── route.ts
├── dashboard
│   └── page.tsx
├── login
│   └── page.tsx
├── profile
│   └── page.tsx
├── lib
│   ├── auth.ts
│   └── users.ts
├── types
│   └── user.ts

components
└── DataTable.tsx

middleware.ts
```

## Authentication Flow

1. User enters email and password on the Login page.
2. Login request is sent to `/api/login`.
3. API validates credentials.
4. Token is stored in cookies.
5. User is redirected to the Dashboard.
6. Middleware checks for token before allowing access to protected routes.
7. Logout removes the token and redirects back to Login.

---

## API Endpoints

### Login

```http
POST /api/login
```

Request:

```json
{
  "email": "admin@test.com",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "token": "sample-token"
}
```

### Users

```http
GET /api/users?page=1&limit=10
```

Supports:

* Pagination
* Search
* Sorting

Example:

```http
/api/users?page=1&limit=10&search=user&sortBy=name&order=asc
```

---

## Installation

```bash
git clone <repository-url>

cd nextjs-auth-dashboard

npm install

npm run dev
```

Application runs on:

```text
http://localhost:3000
```

---

## Build

```bash
npm run build
```

---

## Deployment

The application can be deployed on Vercel.

---

## Author

Abhishek Singh
Frontend Developer
React.js | Next.js | TypeScript

```
```

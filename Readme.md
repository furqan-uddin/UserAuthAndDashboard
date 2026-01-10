# 🔐 User Authentication & Dashboard API

## 📌 Project Overview

This project is a backend-focused **User Authentication & Dashboard System** built using **Node.js, Express.js, and MongoDB**.

It provides secure user authentication using **JWT**, role-based authorization (**User / Admin**), and protected dashboard APIs. The project is designed with clean architecture, modular folder structure, and security best practices, focusing on backend quality rather than UI.

---

## 🛠️ Technologies Used

* **Node.js**
* **Express.js**
* **MongoDB & Mongoose**
* **bcrypt** (password hashing)
* **jsonwebtoken (JWT)** (authentication)
* **dotenv** (environment variables)
* **cors** (cross-origin support)

---

## 📂 Folder Structure

```text
server/
│
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   └── admin.controller.js
│
├── models/
│   └── user.model.js
│
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   └── admin.routes.js
│
├── middleware/
│   ├── auth.middleware.js
│   └── role.middleware.js
│
├── utils/
│   ├── generateToken.js
│   └── asyncHandler.js
│
├── config/
│   └── db.js
│
├── app.js
├── index.js
└── .env.example

```

---

## ✨ Features Implemented

### 🔐 Authentication

* User registration with hashed passwords
* User login with JWT token generation
* JWT token expiry set to 24 hours
* Get currently logged-in user (`/auth/me`)
* Logout (mock – handled client-side)

### 👤 User Features (Protected)

* User dashboard API
* User profile API
* JWT-protected routes

### 🛡️ Admin Features (Protected & Role-Based)

* Admin dashboard with statistics
* Fetch all users list
* Delete a user by ID
* Admin-only route protection

### 🔒 Security Measures

* Password hashing using **bcrypt** (10 salt rounds)
* JWT authentication & authorization
* Role-based access control (User / Admin)
* Sensitive data hidden (password excluded)
* Environment variables for secrets

---

## 🌐 API Endpoints

### 🔑 Authentication Routes

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user (mock) |
| GET | `/api/auth/me` | Get logged-in user |

### 👤 User Routes (Protected)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/user/dashboard` | User dashboard |
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update user profile |

### 🛡️ Admin Routes (Admin Only)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/admin/dashboard` | Admin dashboard stats |
| GET | `/api/admin/users` | Get all users |
| DELETE | `/api/admin/users/:id` | Delete user |

---

## 🧪 Example API Request (Login)

**POST** `/api/auth/login`

```json
{
  "email": "user@test.com",
  "password": "password123"
}

```

**Response**

```json
{
  "_id": "USER_ID",
  "name": "User",
  "email": "user@test.com",
  "role": "user",
  "token": "JWT_TOKEN"
}

```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory using the following structure:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development

```

---

## ▶️ Setup & Run Instructions

1. **Install Dependencies**
```bash
npm install

```


2. **Start Server**
```bash
# Development mode
npm run dev

# Production mode
npm start

```



Server will run on: `http://localhost:4000`

---

## 🧪 API Testing

All APIs were tested using **Postman**. Ensure the JWT token is passed via the header:
`Authorization: Bearer <TOKEN>`

---

## 🧪 API Testing (Postman)

All backend APIs have been tested using **Postman** with JWT-based authentication.

🔗 **Postman Collection (Public Link):**  
https://standalone-2174.postman.co/workspace/Quizify-API-Testing-Project~60637187-43fe-4a7d-afbd-b9ab50e1408c/collection/42496775-3e8a54a9-db41-482e-ba33-1a00d98f8439?action=share&creator=42496775

### Testing Flow
1. Register a new user using `/api/auth/register`
2. Login using `/api/auth/login` and receive JWT token
3. Set the token in Authorization header as:
4. Access protected User and Admin APIs

> Note: Logout is handled client-side by removing the JWT token.

---

## 📝 Notes

* Frontend intentionally kept minimal to focus on backend architecture.
* Logout handled client-side by deleting the JWT token.
* Rate limiting and email verification are considered future enhancements.

---

## 🚀 Future Enhancements

* Update user profile API
* Password reset functionality
* Email verification (mock)
* Refresh token implementation
* Rate limiting
* API documentation using Swagger

---

## 👨‍💻 Author

**Mohammad Furqanuddin**
*Backend Developer | MERN Stack*

# User Management DB-API Testing Project

## Overview

This project demonstrates API + Database testing using:

- Node.js
- Express.js
- MySQL
- Postman
- SQL Validation

The project covers:

- CRUD API Testing
- Database Validation
- Negative Testing
- Postman Collections
- Bug Reporting

---

# Technologies Used

- Node.js
- Express.js
- MySQL
- Postman
- MySQL Workbench

---

# Project Structure

```txt
user-management-api-testing/
│
├── README.md
├── postman/
├── sql/
├── test-cases/
├── bugs/
├── screenshots/
└── server/
```

---

# Setup Instructions

## 1 Install Dependencies

```bash
npm install
```

## 2 Start Server

```bash
node server.js
```

---

# API Base URL

```txt
http://localhost:3000
```

---

# API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /users | Get all users |
| GET | /users/:id | Get single user |
| POST | /users | Create user |
| PUT | /users/:id | Update user |
| DELETE | /users/:id | Delete user |

---

# Testing Scenarios

- Create user
- Update user
- Delete user
- Duplicate email validation
- Invalid data validation
- DB verification

---

# SQL Validation

Example:

```sql
SELECT * FROM users WHERE email='hassan@test.com';
```

---

# Author

Zohaib Hassan
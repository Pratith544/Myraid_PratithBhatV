# Task Management Application - API Documentation

## Base URL
```
https://your-app-url.com/api
```

## Authentication

### Register
Create a new user account.

**Endpoint:** `POST /auth?action=register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (400):**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "path": ["email"],
      "message": "Invalid email"
    }
  ]
}
```

---

### Login
Authenticate user and receive JWT token in HTTP-only cookie.

**Endpoint:** `POST /auth?action=login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Invalid credentials"
}
```

---

### Check Auth Status
Verify if user is authenticated.

**Endpoint:** `GET /auth/check`

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Unauthorized"
}
```

---

### Logout
Clear authentication cookie.

**Endpoint:** `POST /auth/logout`

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Tasks

### List Tasks
Retrieve all tasks for the authenticated user with pagination, filtering, and search.

**Endpoint:** `GET /tasks`

**Query Parameters:**
- `page` (optional, default: 1): Page number for pagination
- `limit` (optional, default: 10): Number of tasks per page (max: 50)
- `status` (optional): Filter by status (TODO, IN_PROGRESS, DONE)
- `search` (optional): Search tasks by title or description

**Example Request:**
```
GET /tasks?page=1&limit=10&status=TODO&search=project
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Complete project report",
      "description": "Finish quarterly report by Friday",
      "status": "IN_PROGRESS",
      "userId": "507f1f77bcf86cd799439011",
      "createdAt": "2024-02-26T10:30:00Z",
      "updatedAt": "2024-02-26T11:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

---

### Create Task
Create a new task.

**Endpoint:** `POST /tasks`

**Request Body:**
```json
{
  "title": "Finish project report",
  "description": "Complete the quarterly report by Friday",
  "status": "TODO"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Finish project report",
    "description": "Complete the quarterly report by Friday",
    "status": "TODO",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-02-26T10:30:00Z",
    "updatedAt": "2024-02-26T10:30:00Z"
  }
}
```

---

### Get Single Task
Retrieve a specific task by ID.

**Endpoint:** `GET /tasks/:id`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Finish project report",
    "description": "Complete the quarterly report by Friday",
    "status": "IN_PROGRESS",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-02-26T10:30:00Z",
    "updatedAt": "2024-02-26T11:00:00Z"
  }
}
```

---

### Update Task
Update an existing task.

**Endpoint:** `PUT /tasks/:id`

**Request Body (all fields optional):**
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "status": "DONE"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Updated task title",
    "description": "Updated description",
    "status": "DONE",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-02-26T10:30:00Z",
    "updatedAt": "2024-02-26T11:30:00Z"
  }
}
```

---

### Delete Task
Delete a task permanently.

**Endpoint:** `DELETE /tasks/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Error Response (404):**
```json
{
  "error": "Task not found"
}
```

---

## Error Handling

All errors return appropriate HTTP status codes:

- **400**: Bad Request (validation error)
- **401**: Unauthorized (authentication required)
- **404**: Not Found (task doesn't exist)
- **409**: Conflict (email already registered)
- **500**: Internal Server Error

---

## Security Features

✅ JWT-based authentication
✅ HTTP-only cookies (secure token storage)
✅ Bcrypt password hashing
✅ AES encryption for sensitive fields
✅ Input validation with Zod
✅ User authorization (users can only access their own tasks)
✅ SQL injection prevention (MongoDB parameterized queries)
✅ CORS configured for secure cross-origin requests

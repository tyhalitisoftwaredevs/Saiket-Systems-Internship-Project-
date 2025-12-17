# User REST API

A basic REST API built with Node.js and Express for managing users with CRUD operations.

## Setup Instructions

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   # Or for development with auto-restart:
   npm run dev
   ```

4. **Server will run on:** http://localhost:3000

## API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/users` | Get all users | None |
| GET | `/api/users/:id` | Get user by ID | None |
| POST | `/api/users` | Create new user | `{name, email, age}` |
| PUT | `/api/users/:id` | Update user | `{name, email, age}` |
| DELETE | `/api/users/:id` | Delete user | None |

## User Schema

```json
{
  "id": 1,
  "name": "Asenath Oziel",
  "email": "brutusmsimelelo@gmail.com",
  "age": 23
}
```

## Postman Testing Examples

### 1. Get All Users
- **Method:** GET
- **URL:** `http://localhost:3000/api/users`

### 2. Get User by ID
- **Method:** GET
- **URL:** `http://localhost:3000/api/users/1`

### 3. Create New User
- **Method:** POST
- **URL:** `http://localhost:3000/api/users`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "name": "Asenath Oziel",
  "email": "brutusmsimelelo@gmail.com",
  "age": 23
}
```

### 4. Update User
- **Method:** PUT
- **URL:** `http://localhost:3000/api/users/1`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "name": "Asenath Oziel",
  "email": "brutusmsimelelo@gmail.com",
  "age": 23
}
```

### 5. Delete User
- **Method:** DELETE
- **URL:** `http://localhost:3000/api/users/1`

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* user object */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Validation error details"]
}
```

## Validation Rules

- **Name:** Required, minimum 2 characters
- **Email:** Required, valid email format, unique
- **Age:** Required, between 1 and 120

## Features

- ✅ Complete CRUD operations
- ✅ Input validation
- ✅ Error handling
- ✅ JSON responses
- ✅ CORS enabled
- ✅ RESTful design
- ✅ In-memory storage (for demo purposes)

## Sample Data

The API starts with 2 sample users:
1. Asenath Oziel (brutusmsimelelo@gmail.com, age 23)
2. Brutus Msimelelo (brutusmsimelelo@gmail.com, age 25)
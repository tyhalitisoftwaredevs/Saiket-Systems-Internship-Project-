# User REST API with Database Integration

A REST API built with Node.js, Express, and SQLite database for managing users with CRUD operations.

## Setup Instructions

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Initialize Database**
   ```bash
   npm run init-db
   ```

4. **Start the Server**
   ```bash
   npm start
   # Or for development with auto-restart:
   npm run dev
   ```

5. **Server will run on:** http://localhost:3000

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    age INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## SQL Operations Used

### Create (INSERT)
```sql
INSERT INTO users (name, email, age) VALUES (?, ?, ?)
```

### Read (SELECT)
```sql
-- Get all users
SELECT * FROM users ORDER BY id

-- Get user by ID
SELECT * FROM users WHERE id = ?
```

### Update (UPDATE)
```sql
UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?
```

### Delete (DELETE)
```sql
DELETE FROM users WHERE id = ?
```

### Check Email Exists
```sql
SELECT id FROM users WHERE email = ?
```

## API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/users` | Get all users | None |
| GET | `/api/users/:id` | Get user by ID | None |
| POST | `/api/users` | Create new user | `{name, email, age}` |
| PUT | `/api/users/:id` | Update user | `{name, email, age}` |
| DELETE | `/api/users/:id` | Delete user | None |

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
  "email": "brutusmsimelelo@gamil.com",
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
  "name": "Asenath Updated",
  "email": "brutusmsimelelo@gamil.com",
  "age": 24
}
```

### 5. Delete User
- **Method:** DELETE
- **URL:** `http://localhost:3000/api/users/1`

## Database Features

- ✅ **SQLite Database** - File-based database (users.db)
- ✅ **SQL Queries** - Raw SQL for all operations
- ✅ **Auto-increment ID** - Primary key generation
- ✅ **Unique Email** - Database constraint
- ✅ **Timestamps** - Created_at field
- ✅ **Async Operations** - Promise-based database calls
- ✅ **Error Handling** - Database error management

## Key Differences from In-Memory Version

1. **Persistent Storage** - Data survives server restarts
2. **SQL Queries** - Direct database operations
3. **Database Constraints** - Email uniqueness enforced at DB level
4. **Async/Await** - Proper handling of database operations
5. **Error Handling** - Database-specific error management

## Files Structure

- `server.js` - Main Express application
- `database.js` - Database operations and SQL queries
- `init-database.js` - Database initialization script
- `users.db` - SQLite database file (created after init)
- `package.json` - Dependencies and scripts

## Sample Data

After running `npm run init-db`, the database contains:
1. Asenath Oziel (brutusmsimelelo@gamil.com, age 23)
2. Jane Smith (brutusmsimelelo@gamil.com, age 24)

## SQL Skills Demonstrated

- **DDL (Data Definition Language)** - CREATE TABLE, DROP TABLE
- **DML (Data Manipulation Language)** - INSERT, SELECT, UPDATE, DELETE
- **Constraints** - PRIMARY KEY, UNIQUE, NOT NULL
- **Data Types** - INTEGER, TEXT, DATETIME
- **Functions** - AUTOINCREMENT, CURRENT_TIMESTAMP
- **Parameterized Queries** - SQL injection prevention
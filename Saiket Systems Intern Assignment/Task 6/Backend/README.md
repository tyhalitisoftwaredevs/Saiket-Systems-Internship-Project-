# Full Stack User Management System

A complete full-stack application with frontend, backend, and database integration for managing users.

## Architecture

```
Frontend (HTML/CSS/JS) ↔ Backend (Express.js) ↔ Database (SQLite)
```

## Features

- ✅ **Add Users** - Create new user profiles
- ✅ **View Users** - Display all users in a table
- ✅ **Edit Users** - Update existing user information
- ✅ **Delete Users** - Remove users with confirmation
- ✅ **Real-time Updates** - Frontend automatically refreshes data
- ✅ **Form Validation** - Both client and server-side validation
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Error Handling** - User-friendly error messages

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

4. **Start the Application**
   ```bash
   npm start
   # Or for development:
   npm run dev
   ```

5. **Open in Browser**
   - Navigate to: http://localhost:3000

## File Structure

```
Task 6/
├── package.json          # Dependencies and scripts
├── server.js            # Express backend server
├── init-database.js     # Database initialization
├── public/              # Frontend files
│   ├── index.html       # Main HTML page
│   ├── styles.css       # CSS styling
│   └── script.js        # Frontend JavaScript
└── users.db            # SQLite database (created after init)
```

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript (ES6+)** - Functionality
- **Bootstrap 5** - UI framework
- **Font Awesome** - Icons

### Database
- **SQLite** - Lightweight database
- **SQL** - Database queries

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## Frontend Features

### User Interface
- **Modern Design** - Gradient backgrounds and card layouts
- **Responsive Layout** - Bootstrap grid system
- **Interactive Forms** - Add/Edit user functionality
- **Data Table** - Display users with actions
- **Modal Dialogs** - Delete confirmation
- **Loading States** - Visual feedback during operations

### JavaScript Functionality
- **Fetch API** - HTTP requests to backend
- **Async/Await** - Modern asynchronous programming
- **DOM Manipulation** - Dynamic content updates
- **Form Validation** - Client-side input validation
- **Event Handling** - User interactions
- **Error Handling** - User-friendly error messages

## Full Stack Integration

### Data Flow
1. **User Action** → Frontend captures form input
2. **API Request** → JavaScript sends HTTP request to backend
3. **Database Operation** → Express server executes SQL query
4. **Response** → Backend sends JSON response
5. **UI Update** → Frontend updates display with new data

### Example: Adding a User
```javascript
// Frontend (script.js)
const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, age })
});

// Backend (server.js)
app.post('/api/users', (req, res) => {
    db.run("INSERT INTO users (name, email, age) VALUES (?, ?, ?)", 
        [name, email, age], function(err) {
            res.json({ success: true, data: { id: this.lastID, name, email, age } });
        });
});
```

## Validation

### Client-Side (JavaScript)
- Name: Minimum 2 characters
- Email: Valid email format
- Age: Between 1 and 120

### Server-Side (Express)
- Input sanitization
- Email uniqueness check
- Database constraint validation

## Sample Data

The application starts with 3 sample users:
1. Asenath Oziel (asenathoziel@gmail.com, age 23)
2. Brutus Msimelelo (brutusmsimelelo@gmail.com, age 24)
3. Alice Brightom (alicebrighton@gmail.com, age 28)

## Development Skills Demonstrated

- **Frontend Development** - HTML, CSS, JavaScript
- **Backend Development** - Node.js, Express.js
- **Database Integration** - SQL queries, data persistence
- **API Design** - RESTful endpoints
- **Full Stack Architecture** - Client-server communication
- **Error Handling** - Both frontend and backend
- **Responsive Design** - Mobile-friendly interface
- **Modern JavaScript** - ES6+, Fetch API, Async/Await
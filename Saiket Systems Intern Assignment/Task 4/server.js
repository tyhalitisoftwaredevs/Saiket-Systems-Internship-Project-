const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// In-memory storage for users (in production, use a database)
let users = [
    { id: 1, name: "Asenath Oziel", email: "brutusmsimelelo@gmail.com", age: 23 },
    { id: 2, name: "Brutus Msimelelo", email: "brutusmsimelelo@gmail.com", age: 25 }
];
let nextId = 3;

// Helper function to find user by ID
const findUserById = (id) => users.find(user => user.id === parseInt(id));

// Helper function to validate user data
const validateUser = (user) => {
    const errors = [];
    if (!user.name || user.name.trim().length < 2) {
        errors.push("Name is required and must be at least 2 characters");
    }
    if (!user.email || !/\S+@\S+\.\S+/.test(user.email)) {
        errors.push("Valid email is required");
    }
    if (!user.age || user.age < 1 || user.age > 120) {
        errors.push("Age must be between 1 and 120");
    }
    return errors;
};

// Routes

// GET /api/users - Get all users
app.get('/api/users', (req, res) => {
    res.json({
        success: true,
        count: users.length,
        data: users
    });
});

// GET /api/users/:id - Get user by ID
app.get('/api/users/:id', (req, res) => {
    const user = findUserById(req.params.id);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    res.json({
        success: true,
        data: user
    });
});

// POST /api/users - Create new user
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    
    // Validate input
    const errors = validateUser({ name, email, age });
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors
        });
    }
    
    // Check if email already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'Email already exists'
        });
    }
    
    // Create new user
    const newUser = {
        id: nextId++,
        name: name.trim(),
        email: email.toLowerCase(),
        age: parseInt(age)
    };
    
    users.push(newUser);
    
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
    });
});

// PUT /api/users/:id - Update user
app.put('/api/users/:id', (req, res) => {
    const user = findUserById(req.params.id);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    const { name, email, age } = req.body;
    
    // Validate input
    const errors = validateUser({ name, email, age });
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors
        });
    }
    
    // Check if email already exists (excluding current user)
    const existingUser = users.find(u => u.email === email && u.id !== user.id);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'Email already exists'
        });
    }
    
    // Update user
    user.name = name.trim();
    user.email = email.toLowerCase();
    user.age = parseInt(age);
    
    res.json({
        success: true,
        message: 'User updated successfully',
        data: user
    });
});

// DELETE /api/users/:id - Delete user
app.delete('/api/users/:id', (req, res) => {
    const userIndex = users.findIndex(user => user.id === parseInt(req.params.id));
    
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    const deletedUser = users.splice(userIndex, 1)[0];
    
    res.json({
        success: true,
        message: 'User deleted successfully',
        data: deletedUser
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'User REST API',
        version: '1.0.0',
        endpoints: {
            'GET /api/users': 'Get all users',
            'GET /api/users/:id': 'Get user by ID',
            'POST /api/users': 'Create new user',
            'PUT /api/users/:id': 'Update user',
            'DELETE /api/users/:id': 'Delete user'
        }
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('API Endpoints:');
    console.log('GET    /api/users      - Get all users');
    console.log('GET    /api/users/:id  - Get user by ID');
    console.log('POST   /api/users      - Create new user');
    console.log('PUT    /api/users/:id  - Update user');
    console.log('DELETE /api/users/:id  - Delete user');
});
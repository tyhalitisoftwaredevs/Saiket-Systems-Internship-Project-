const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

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
app.get('/api/users', async (req, res) => {
    try {
        const users = await db.getAllUsers();
        res.json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve users'
        });
    }
});

// GET /api/users/:id - Get user by ID
app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await db.getUserById(req.params.id);
        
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
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve user'
        });
    }
});

// POST /api/users - Create new user
app.post('/api/users', async (req, res) => {
    try {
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
        const emailExists = await db.emailExists(email);
        if (emailExists) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        
        // Create new user
        const newUser = await db.createUser(name.trim(), email.toLowerCase(), parseInt(age));
        
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: newUser
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create user'
        });
    }
});

// PUT /api/users/:id - Update user
app.put('/api/users/:id', async (req, res) => {
    try {
        const { name, email, age } = req.body;
        const userId = req.params.id;
        
        // Check if user exists
        const existingUser = await db.getUserById(userId);
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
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
        const emailExists = await db.emailExists(email, userId);
        if (emailExists) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        
        // Update user
        const updatedUser = await db.updateUser(userId, name.trim(), email.toLowerCase(), parseInt(age));
        
        res.json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update user'
        });
    }
});

// DELETE /api/users/:id - Delete user
app.delete('/api/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        
        // Check if user exists
        const existingUser = await db.getUserById(userId);
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        // Delete user
        const deleted = await db.deleteUser(userId);
        
        if (deleted) {
            res.json({
                success: true,
                message: 'User deleted successfully',
                data: existingUser
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to delete user'
            });
        }
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete user'
        });
    }
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'User REST API with Database',
        version: '2.0.0',
        database: 'SQLite',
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
    console.log('Database: SQLite (users.db)');
    console.log('API Endpoints:');
    console.log('GET    /api/users      - Get all users');
    console.log('GET    /api/users/:id  - Get user by ID');
    console.log('POST   /api/users      - Create new user');
    console.log('PUT    /api/users/:id  - Update user');
    console.log('DELETE /api/users/:id  - Delete user');
});
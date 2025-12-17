const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Database connection
const dbPath = path.join(__dirname, 'users.db');
const db = new sqlite3.Database(dbPath);

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// Validation helper
const validateUser = (user) => {
    const errors = [];
    if (!user.name || user.name.trim().length < 2) {
        errors.push("Name must be at least 2 characters");
    }
    if (!user.email || !/\S+@\S+\.\S+/.test(user.email)) {
        errors.push("Valid email is required");
    }
    if (!user.age || user.age < 1 || user.age > 120) {
        errors.push("Age must be between 1 and 120");
    }
    return errors;
};

// API Routes

// Get all users
app.get('/api/users', (req, res) => {
    db.all("SELECT * FROM users ORDER BY id", [], (err, rows) => {
        if (err) {
            res.status(500).json({ success: false, message: err.message });
        } else {
            res.json({ success: true, data: rows });
        }
    });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
    db.get("SELECT * FROM users WHERE id = ?", [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ success: false, message: err.message });
        } else if (!row) {
            res.status(404).json({ success: false, message: 'User not found' });
        } else {
            res.json({ success: true, data: row });
        }
    });
});

// Create user
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    const errors = validateUser({ name, email, age });
    
    if (errors.length > 0) {
        return res.status(400).json({ success: false, errors });
    }
    
    // Check if email exists
    db.get("SELECT id FROM users WHERE email = ?", [email], (err, row) => {
        if (err) {
            res.status(500).json({ success: false, message: err.message });
        } else if (row) {
            res.status(400).json({ success: false, message: 'Email already exists' });
        } else {
            // Insert new user
            db.run("INSERT INTO users (name, email, age) VALUES (?, ?, ?)", 
                [name.trim(), email.toLowerCase(), parseInt(age)], 
                function(err) {
                    if (err) {
                        res.status(500).json({ success: false, message: err.message });
                    } else {
                        res.status(201).json({ 
                            success: true, 
                            data: { id: this.lastID, name, email, age: parseInt(age) }
                        });
                    }
                }
            );
        }
    });
});

// Update user
app.put('/api/users/:id', (req, res) => {
    const { name, email, age } = req.body;
    const errors = validateUser({ name, email, age });
    
    if (errors.length > 0) {
        return res.status(400).json({ success: false, errors });
    }
    
    // Check if email exists (excluding current user)
    db.get("SELECT id FROM users WHERE email = ? AND id != ?", [email, req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ success: false, message: err.message });
        } else if (row) {
            res.status(400).json({ success: false, message: 'Email already exists' });
        } else {
            // Update user
            db.run("UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?", 
                [name.trim(), email.toLowerCase(), parseInt(age), req.params.id], 
                function(err) {
                    if (err) {
                        res.status(500).json({ success: false, message: err.message });
                    } else if (this.changes === 0) {
                        res.status(404).json({ success: false, message: 'User not found' });
                    } else {
                        res.json({ 
                            success: true, 
                            data: { id: parseInt(req.params.id), name, email, age: parseInt(age) }
                        });
                    }
                }
            );
        }
    });
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
    db.run("DELETE FROM users WHERE id = ?", [req.params.id], function(err) {
        if (err) {
            res.status(500).json({ success: false, message: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ success: false, message: 'User not found' });
        } else {
            res.json({ success: true, message: 'User deleted successfully' });
        }
    });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Full Stack User Management System running on http://localhost:${PORT}`);
    console.log('Frontend: http://localhost:3000');
    console.log('API: http://localhost:3000/api/users');
});
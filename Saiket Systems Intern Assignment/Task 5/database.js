const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database connection
const dbPath = path.join(__dirname, 'users.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
    }
});

// Database operations
const dbOperations = {
    // Get all users
    getAllUsers: () => {
        return new Promise((resolve, reject) => {
            const sql = "SELECT * FROM users ORDER BY id";
            db.all(sql, [], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    },

    // Get user by ID
    getUserById: (id) => {
        return new Promise((resolve, reject) => {
            const sql = "SELECT * FROM users WHERE id = ?";
            db.get(sql, [id], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    },

    // Create new user
    createUser: (name, email, age) => {
        return new Promise((resolve, reject) => {
            const sql = "INSERT INTO users (name, email, age) VALUES (?, ?, ?)";
            db.run(sql, [name, email, age], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ id: this.lastID, name, email, age });
                }
            });
        });
    },

    // Update user
    updateUser: (id, name, email, age) => {
        return new Promise((resolve, reject) => {
            const sql = "UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?";
            db.run(sql, [name, email, age, id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    if (this.changes === 0) {
                        resolve(null); // No user found
                    } else {
                        resolve({ id: parseInt(id), name, email, age });
                    }
                }
            });
        });
    },

    // Delete user
    deleteUser: (id) => {
        return new Promise((resolve, reject) => {
            const sql = "DELETE FROM users WHERE id = ?";
            db.run(sql, [id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.changes > 0);
                }
            });
        });
    },

    // Check if email exists
    emailExists: (email, excludeId = null) => {
        return new Promise((resolve, reject) => {
            let sql = "SELECT id FROM users WHERE email = ?";
            let params = [email];
            
            if (excludeId) {
                sql += " AND id != ?";
                params.push(excludeId);
            }
            
            db.get(sql, params, (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(!!row);
                }
            });
        });
    }
};

module.exports = dbOperations;
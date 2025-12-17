const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create database file
const dbPath = path.join(__dirname, 'users.db');
const db = new sqlite3.Database(dbPath);

// Create users table
db.serialize(() => {
    // Drop table if exists (for fresh start)
    db.run("DROP TABLE IF EXISTS users");
    
    // Create users table
    db.run(`CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        age INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    
    // Insert sample data
    const stmt = db.prepare("INSERT INTO users (name, email, age) VALUES (?, ?, ?)");
    stmt.run("John Doe", "john@example.com", 30);
    stmt.run("Jane Smith", "jane@example.com", 25);
    stmt.finalize();
    
    console.log("Database initialized successfully!");
    console.log("Created table: users");
    console.log("Inserted sample data");
});

db.close((err) => {
    if (err) {
        console.error("Error closing database:", err.message);
    } else {
        console.log("Database connection closed.");
    }
});
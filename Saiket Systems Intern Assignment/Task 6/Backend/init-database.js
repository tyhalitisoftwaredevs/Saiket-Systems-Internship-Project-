const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'users.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run("DROP TABLE IF EXISTS users");
    
    db.run(`CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        age INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    
    const stmt = db.prepare("INSERT INTO users (name, email, age) VALUES (?, ?, ?)");
    stmt.run("Asenath Oziel", "(asenathoziel@gmail.com", 23);
    stmt.run("Brutus Msimelelo", "(brutusmsimelelo@gmail.com", 25);
    stmt.run("Alice Johnson", "(alicejohnson@gmail.com", 28);
    stmt.finalize();
    
    console.log("Database initialized with sample users!");
});

db.close();
const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Netekal@0006",
    database: "todo_app"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected");
});

// Register
app.post("/register", (req, res) => {
    const { username, password } = req.body;
    db.query("INSERT INTO users (username,password) VALUES (?,?)", [username, password],
        (err, result) => {
            if (err) return res.send("User already exists");
            res.send("Registered Successfully");
        });
});

// Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    db.query("SELECT * FROM users WHERE username=? AND password=?", [username, password],
        (err, results) => {
            if (results.length > 0) {
                res.json({ success: true, userId: results[0].id });
            } else {
                res.json({ success: false });
            }
        });
});

// Add Task
app.post("/addTask", (req, res) => {
    const { userId, task } = req.body;
    db.query("INSERT INTO tasks (user_id,task) VALUES (?,?)", [userId, task],
        () => res.send("Task Added"));
});

// Get Tasks
app.get("/tasks/:userId", (req, res) => {
    db.query("SELECT * FROM tasks WHERE user_id=?", [req.params.userId],
        (err, results) => res.json(results));
});

// Delete Task
app.delete("/delete/:id", (req, res) => {
    db.query("DELETE FROM tasks WHERE id=?", [req.params.id],
        () => res.send("Deleted"));
});

app.listen(3000, () => console.log("Server running on port 3000"));
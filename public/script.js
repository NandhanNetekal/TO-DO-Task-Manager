let userId = localStorage.getItem("userId");

// Register
function register() {
    fetch("/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: document.getElementById("username").value,
            password: document.getElementById("password").value
        })
    }).then(res => res.text()).then(alert);
}

// Login
function login() {
    fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: document.getElementById("username").value,
                password: document.getElementById("password").value
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                localStorage.setItem("userId", data.userId);
                window.location = "dashboard.html";
            } else {
                alert("Invalid Login");
            }
        });
}

// Add Task
function addTask() {
    const task = document.getElementById("taskInput").value;
    fetch("/addTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, task })
    }).then(() => loadTasks());
}

// Load Tasks
function loadTasks() {
    fetch(`/tasks/${userId}`)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("taskList");
            list.innerHTML = "";
            data.forEach(task => {
                list.innerHTML += `
            <li>
                ${task.task}
                <button onclick="deleteTask(${task.id})">X</button>
            </li>`;
            });
        });
}

// Delete Task
function deleteTask(id) {
    fetch(`/delete/${id}`, { method: "DELETE" })
        .then(() => loadTasks());
}

if (window.location.pathname.includes("dashboard.html")) {
    loadTasks();
}
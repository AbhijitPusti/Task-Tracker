const fs = require("fs");

const FILE_NAME = "tasks.json";

// ----------------------
// Helper Functions
// ----------------------

function loadTasks() {
    const data = fs.readFileSync(FILE_NAME, "utf-8");
    return JSON.parse(data);
}

function saveTasks(tasks) {
    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(tasks, null, 2)
    );
}

// ----------------------
// Add Task
// ----------------------

function addTask(description) {
    const tasks = loadTasks();

    let newId = 1;

    if (tasks.length > 0) {
        newId = tasks[tasks.length - 1].id + 1;
    }

    const task = {
        id: newId,
        description: description
    };

    tasks.push(task);

    saveTasks(tasks);

    console.log(`Task added (ID: ${newId})`);
}

// ----------------------
// Update Task
// ----------------------

function updateTask(id, newDescription) {
    const tasks = loadTasks();

    const task = tasks.find(
        task => task.id === Number(id)
    );

    if (!task) {
        console.log("Task not found");
        return;
    }

    task.description = newDescription;

    saveTasks(tasks);

    console.log("Task updated");
}

// ----------------------
// Delete Task
// ----------------------

function deleteTask(id) {
    const tasks = loadTasks();

    const updatedTasks = tasks.filter(
        task => task.id !== Number(id)
    );

    if (updatedTasks.length === tasks.length) {
        console.log("Task not found");
        return;
    }

    saveTasks(updatedTasks);

    console.log("Task deleted");
}

// ----------------------
// CLI Commands
// ----------------------

const command = process.argv[2];

if (command === "add") {
    addTask(process.argv[3]);
}
else if (command === "update") {
    updateTask(
        process.argv[3],
        process.argv[4]
    );
}
else if (command === "delete") {
    deleteTask(process.argv[3]);
}
else {
    console.log(`
Usage:

node task-cli.js add "Task"

node task-cli.js update 1 "Updated Task"

node task-cli.js delete 1
`);
}
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const filePath = path.join(__dirname, '..', 'tasks.json');

function readTasks() {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, '[]', 'utf8');
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function saveTasks(tasks) {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2), 'utf8');
}

async function connectDB() {
    if (!fs.existsSync(filePath)) {
        saveTasks([]);
    }
    console.log('Đã khởi tạo lưu trữ công việc bằng JSON!');
}

async function getAllTasks(filter = {}) {
    let tasks = readTasks();

    for (const [key, value] of Object.entries(filter)) {
        tasks = tasks.filter(task => String(task[key]) === String(value));
    }

    return tasks.reverse();
}

async function getTaskById(id) {
    return readTasks().find(task => task._id === id) || null;
}

async function createTask(data) {
    const task = {
        _id: crypto.randomBytes(12).toString('hex'),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    const tasks = readTasks();
    tasks.push(task);
    saveTasks(tasks);

    return task;
}

async function updateTask(id, data) {
    const tasks = readTasks();
    const index = tasks.findIndex(task => task._id === id);

    if (index === -1) return null;

    tasks[index] = {
        ...tasks[index],
        ...data,
        _id: id,
        updatedAt: new Date().toISOString()
    };

    saveTasks(tasks);
    return tasks[index];
}

async function deleteTask(id) {
    const tasks = readTasks();
    const filtered = tasks.filter(task => task._id !== id);

    if (filtered.length === tasks.length) return false;

    saveTasks(filtered);
    return true;
}

module.exports = {
    connectDB,
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
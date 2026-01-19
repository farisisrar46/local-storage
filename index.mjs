const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');

// Load Data
let tasks = JSON.parse(localStorage.getItem('my_tasks_2026')) || [];
let isDarkMode = localStorage.getItem('theme') === 'dark';

// Initial Render
if(isDarkMode) document.body.classList.add('dark-mode');
renderTasks();

// Theme Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const mode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', mode);
    themeToggle.textContent = mode === 'dark' ? '☀️' : '🌙';
});

// Add Task function
function addTask() {
    const val = input.value.trim();
    if (val === '') return;

    tasks.push({ id: Date.now(), text: val });
    input.value = '';
    saveAndRender();
}

// Render Tasks
function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-btns">
                <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
                <button class="del-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

// Edit Task
function editTask(id) {
    const newText = prompt("Task ko edit karein:");
    if (newText) {
        tasks = tasks.map(t => t.id === id ? {...t, text: newText} : t);
        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem('my_tasks_2026', JSON.stringify(tasks));
    renderTasks();
}

// Event Listeners
addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => { if(e.key === 'Enter') addTask(); });

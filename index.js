// Local Storage Module (Closure)
const TaskStorage = (function () {
  const KEY = "tasks";

  function getTasks() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  }

  function saveTasks(tasks) {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }

  return { getTasks, saveTasks };
})();

// Task Constructor (Object + this)
class Task {
  constructor(title, priority, date) {
    this.id = Date.now();
    this.title = title;
    this.priority = priority;
    this.date = date;
    this.completed = false;
  }
}

// DOM Elements
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filters = document.querySelector(".filters");

// State
let tasks = TaskStorage.getTasks();

// Add Task
addBtn.addEventListener("click", () => {
  try {
    if (!titleInput.value.trim()) throw "Task title required";

    const task = new Task(
      titleInput.value,
      priorityInput.value,
      dateInput.value
    );

    tasks.push(task);
    TaskStorage.saveTasks(tasks);
    renderTasks(tasks);

    titleInput.value = "";
    dateInput.value = "";
  } catch (error) {
    alert(error);
  }
});

// Render Tasks
function renderTasks(taskArray) {
  taskList.innerHTML = "";

  taskArray.forEach(task => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div class="task-info">
        <strong>${task.title}</strong>
        <span>Priority: ${task.priority}</span>
        <span>Date: ${task.date || "No date"}</span>
      </div>
      <div class="actions">
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Toggle Task
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  TaskStorage.saveTasks(tasks);
  renderTasks(tasks);
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  TaskStorage.saveTasks(tasks);
  renderTasks(tasks);
}

// Filters (Event Delegation)
filters.addEventListener("click", e => {
  if (!e.target.dataset.filter) return;

  const type = e.target.dataset.filter;

  let filteredTasks =
    type === "completed"
      ? tasks.filter(t => t.completed)
      : type === "pending"
      ? tasks.filter(t => !t.completed)
      : tasks;

  renderTasks(filteredTasks);
});

// Initial Render
renderTasks(tasks);

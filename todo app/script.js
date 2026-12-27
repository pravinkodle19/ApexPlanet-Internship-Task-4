// Storage key and HTML elements
const STORAGE_KEY = "taskmate_tasks_v1";
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const count = document.getElementById("taskCount");
const empty = document.getElementById("emptyState");

// Load saved tasks from local storage
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// Save tasks to local storage
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
// Display tasks on the webpage
function renderTasks() {
    list.innerHTML = "";
    tasks.forEach(task => {
        const item = document.createElement("li");
        item.className = `task${task.completed ? " completed" : ""}`;

        // Create task checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task complete");

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;

            saveTasks();
            renderTasks();
        });
        // Create task text
        const text = document.createElement("span");
        text.textContent = task.text;

        // Create delete button
        const remove = document.createElement("button");

        remove.className = "delete-btn";
        remove.textContent = "Delete";

        remove.addEventListener("click", () => {
            tasks = tasks.filter(entry => entry.id !== task.id);

            saveTasks();
            renderTasks();
        });
        // Add elements to the task list
        item.append(checkbox, text, remove);
        list.appendChild(item);
    });
    // Update active task count
    const remaining = tasks.filter(task => !task.completed).length;

    count.textContent = `${remaining} active · ${tasks.length} total`;

    empty.classList.toggle("hidden", tasks.length > 0);
}
// Add a new task
form.addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    tasks.unshift({
        id: Date.now(),
        text,
        completed: false
    });
    saveTasks();
    renderTasks();
    form.reset();
    input.focus();
});
// Remove all completed tasks
document.getElementById("clearCompleted").addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});
// Display saved tasks when the page loads
renderTasks();
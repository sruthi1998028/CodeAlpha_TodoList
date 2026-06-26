const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
    if (!taskInput.value.trim()) return;

    const li = document.createElement('li');
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" onchange="toggleTask(this)">
            <span class="task-text">${taskInput.value}</span>
        </div>
        <div>
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;
    taskList.appendChild(li);
    taskInput.value = '';
}

function toggleTask(checkbox) {
    // The span is the next sibling of the checkbox
    const span = checkbox.nextElementSibling;
    span.classList.toggle('completed', checkbox.checked);
}

function editTask(btn) {
    // Navigate to the span inside the task-content div
    const span = btn.parentElement.previousElementSibling.querySelector('.task-text');
    const newText = prompt("Edit your task:", span.innerText);
    if (newText !== null && newText.trim() !== "") {
        span.innerText = newText;
    }
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}
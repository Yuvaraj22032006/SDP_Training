let tasks = JSON.parse(localStorage.getItem('todoTasks') || '[]');
let currentEditIndex = -1;

const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-task-button');
const taskCount = document.getElementById('task-count');

function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function updateTaskCount() {
    const count = tasks.length;
    taskCount.textContent = `${count} task${count === 1 ? '' : 's'}`;
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';

        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task;

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editButton = document.createElement('button');
        editButton.className = 'edit-button';
        editButton.textContent = 'Edit';
        editButton.onclick = () => editTask(index);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-button';
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => deleteTask(index);

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        taskItem.appendChild(taskText);
        taskItem.appendChild(actions);
        taskList.appendChild(taskItem);
    });

    updateTaskCount();
    addButton.textContent = currentEditIndex === -1 ? 'Add Task' : 'Save Edit';
}

function addTask() {
    const task = taskInput.value.trim();
    if (!task) {
        taskInput.focus();
        return;
    }

    if (currentEditIndex === -1) {
        tasks.push(task);
    } else {
        tasks[currentEditIndex] = task;
        currentEditIndex = -1;
    }

    taskInput.value = '';
    saveTasks();
    renderTasks();
    taskInput.focus();
}

function editTask(index) {
    taskInput.value = tasks[index];
    currentEditIndex = index;
    taskInput.focus();
    addButton.textContent = 'Save Edit';
}

function deleteTask(index) {
    tasks.splice(index, 1);
    if (currentEditIndex === index) {
        currentEditIndex = -1;
        taskInput.value = '';
    }
    saveTasks();
    renderTasks();
}

addButton.onclick = addTask;
taskInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') addTask();
});

renderTasks();
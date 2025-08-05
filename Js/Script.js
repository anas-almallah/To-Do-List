let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all'; 
function displayTasks() {
    const List = document.getElementById('List');
    List.innerHTML = ''; 
    let filteredTasks = tasks;
    if (filter === 'Done') {
        filteredTasks = tasks.filter(task => task.Done);
    } else if (filter === 'in-complete') {
        filteredTasks = tasks.filter(task => !task.Done);
    }
    filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.Done ? 'Done' : '';
        li.innerHTML = `
            <input type="checkbox" ${task.Done ? 'checked' : ''} onclick="toggleTask(${index})">
            <span>${task.text}</span>
            <button onclick="deleteTask(${index})">Delete</button>
        `;
        List.appendChild(li);
    });
}
function addTask() {
    const task = document.getElementById('task');
    const text = task.value.trim();
    if (text) {
        tasks.push({ text, Done: false });
        task.value = '';
        saveTasks();
        displayTasks();
    }
}
function toggleTask(index) {
    tasks[index].Done = !tasks[index].Done;
    saveTasks();
    displayTasks();
}
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}
function filterTasks(type) {
    filter = type;
    document.querySelectorAll('.fil button').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === type) {
            btn.classList.add('active');
        }
    });
    displayTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
document.getElementById('add-goal').addEventListener('click', addTask);
document.getElementById('task').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
displayTasks();
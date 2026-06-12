let tasks = [];
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) {
        tasks = JSON.parse(data);
    }
}
loadTasks();
const input = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-task');

addBtn.addEventListener('click', () => {
    const value = input.value.trim();

    if (value === '') return;

    tasks.push({ text: value });
    saveTasks();
    renderTasks();

    input.value = '';
});
const list = document.querySelector('#task-list');

function renderTasks() {
    list.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;

        const btn = document.createElement('button');
        btn.textContent = 'X';

        btn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}
loadTasks();
renderTasks();
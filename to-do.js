const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', addTask);
taskList.addEventListener('click', handleTaskAction);

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  createTaskItem(text);
  taskInput.value = '';
}

function createTaskItem(text) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Remove';
  delBtn.className = 'delete-btn';

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function handleTaskAction(e) {
  if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
  } else if (e.target.classList.contains('task-text')) {
    e.target.classList.toggle('completed');
  }
}

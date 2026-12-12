const API_URL = '/api/tasks';
const form = document.querySelector('#taskForm');
const taskList = document.querySelector('#taskList');
const message = document.querySelector('#message');

async function loadTasks() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Could not load tasks.');
    }

    const tasks = await response.json();
    showTasks(tasks);
  } catch (error) {
    document.querySelector('#listMessage').textContent = error.message;
  }
}

function showTasks(tasks) {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    document.querySelector('#listMessage').textContent = 'No tasks yet. Add one above.';
    return;
  }

  document.querySelector('#listMessage').textContent = '';

  tasks.forEach(function (task) {
    const taskBox = document.createElement('div');
    taskBox.className = 'task';

    const taskDetails = document.createElement('div');
    taskDetails.className = 'taskDetails';

    const taskTitle = document.createElement('h3');
    taskTitle.textContent = task.title;

    const taskDescription = document.createElement('p');
    taskDescription.textContent = task.description || '';

    const taskStatus = document.createElement('p');
    taskStatus.textContent = task.isCompleted ? 'Completed' : 'Not completed';

    taskDetails.append(taskTitle, taskDescription, taskStatus);

    const doneButton = document.createElement('button');
    doneButton.type = 'button';
    doneButton.textContent = task.isCompleted ? 'Undo' : 'Complete';
    doneButton.addEventListener('click', function () {
      updateTask(task._id, !task.isCompleted);
    });

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', function () {
      deleteTask(task._id);
    });

    taskBox.append(taskDetails, doneButton, deleteButton);
    taskList.append(taskBox);
  });
}

form.addEventListener('submit', async function (event) {
  event.preventDefault();

  const title = document.querySelector('#title').value.trim();
  const description = document.querySelector('#description').value.trim();
  const dueDate = document.querySelector('#dueDate').value;
  const task = { title: title, description: description };

  if (dueDate) {
    task.dueDate = new Date(dueDate).toISOString();
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Could not add task.');
    }

    form.reset();
    message.textContent = 'Task added.';
    await loadTasks();
  } catch (error) {
    message.textContent = error.message;
  }
});

async function updateTask(id, isCompleted) {
  const response = await fetch(API_URL + '/' + id, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isCompleted: isCompleted }),
  });

  if (response.ok) {
    await loadTasks();
  } else {
    document.querySelector('#listMessage').textContent = 'Could not update task.';
  }
}

async function deleteTask(id) {
  const response = await fetch(API_URL + '/' + id, {
    method: 'DELETE',
  });

  if (response.ok) {
    await loadTasks();
  } else {
    document.querySelector('#listMessage').textContent = 'Could not delete task.';
  }
}

loadTasks();



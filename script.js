document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('taskForm');
  const taskTitleInput = document.getElementById('taskTitle');
  const taskDescriptionInput = document.getElementById('taskDescription');
  const tasksContainer = document.getElementById('tasksContainer');
  const errorMessage = document.getElementById('errorMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();

    if (!title) {
      errorMessage.textContent = 'Поле "Название задачи" обязательно для заполнения.';
      return;
    }

    errorMessage.textContent = '';

    const taskCard = document.createElement('div');
    taskCard.className = 'task-card';

    const titleEl = document.createElement('h3');
    titleEl.textContent = title;

    const descEl = document.createElement('p');
    descEl.textContent = description || 'Описание отсутствует';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', () => taskCard.remove());

    taskCard.appendChild(titleEl);
    taskCard.appendChild(descEl);
    taskCard.appendChild(deleteBtn);

    tasksContainer.appendChild(taskCard);

    taskTitleInput.value = '';
    taskDescriptionInput.value = '';
    taskTitleInput.focus();
  });
});

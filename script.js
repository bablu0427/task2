// Select DOM elements
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Helper: create a task list item
function createTaskItem(text) {
  const li = document.createElement('li');
  li.className = 'task-item';

  // left side: checkbox + text
  const left = document.createElement('div');
  left.className = 'task-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.setAttribute('aria-label', `Mark "${text}" complete`);

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;
  span.title = text;

  left.appendChild(checkbox);
  left.appendChild(span);

  // remove button
  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove-btn';
  removeBtn.type = 'button';
  removeBtn.setAttribute('aria-label', `Delete "${text}"`);
  removeBtn.textContent = '✕';

  // Events
  // Toggle complete by checkbox change
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed', checkbox.checked);
  });

  // Also toggle complete by clicking the task text
  span.addEventListener('click', () => {
    checkbox.checked = !checkbox.checked;
    // trigger the same visual toggle
    li.classList.toggle('completed', checkbox.checked);
  });

  // Remove the task when delete button clicked
  removeBtn.addEventListener('click', () => {
    // animate out (optional), then remove
    li.remove();
  });

  li.appendChild(left);
  li.appendChild(removeBtn);

  return li;
}

// Handle adding new tasks (form submit to handle Enter as well)
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  const taskItem = createTaskItem(value);
  taskList.appendChild(taskItem);

  // clear input and keep focus for quick entry
  input.value = '';
  input.focus();
});

// Optional: let Add button be disabled when input empty (UX nicety)
input.addEventListener('input', () => {
  const addBtn = document.getElementById('add-task-btn');
  if (!addBtn) return;
  addBtn.disabled = input.value.trim() === '';
  // small visual cue
  addBtn.style.opacity = addBtn.disabled ? '0.7' : '1';
});

// Initialize button disabled state
document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.getElementById('add-task-btn');
  if (addBtn) {
    addBtn.disabled = true;
    addBtn.style.opacity = '0.7';
  }
});
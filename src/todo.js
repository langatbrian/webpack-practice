// In todo.js
import { someHelper } from '../utils/otherHelpers.js';

// Same todo.js logic, just added these classes for modern UI:
todos.forEach((todo, index) => {
  const li = document.createElement("li");
  if (todo.completed) li.classList.add("completed");

  // Task text
  const text = document.createElement("span");
  text.textContent = `${todo.text} ${todo.dueDate ? `(${todo.dueDate})` : ""}`;

  text.addEventListener("click", () => {
    todo.completed = !todo.completed;
    saveTodos(getTodos());
    renderList();
  });

  // Buttons
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    const newText = prompt("Edit task:", todo.text);
    if (newText) {
      todo.text = newText;
      saveTodos(getTodos());
      renderList();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    const todos = getTodos();
    todos.splice(index, 1);
    saveTodos(todos);
    renderList();
  });

  li.append(text, editBtn, deleteBtn);
  list.appendChild(li);

  // Animation
  setTimeout(() => li.style.opacity = 1, 0);
});

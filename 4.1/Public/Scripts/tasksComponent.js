// public/Scripts/tasksComponent.js

export function createTaskComponent(task, onToggleComplete, onOpenEdit, onDelete) {
  const article = document.createElement("article");
  article.className = "task";

  if (task.completed) {
    article.classList.add("task-completed");
  }

  // Click card opens edit
  article.addEventListener("click", () => {
    onOpenEdit(task.id);
  });

  const top = document.createElement("div");
  top.className = "task-top";

  const leftInfo = document.createElement("div");

  const nameDiv = document.createElement("div");
  nameDiv.className = "task-name";
  nameDiv.textContent = task.name;

  const minsDiv = document.createElement("div");
  minsDiv.className = "task-mins";
  minsDiv.textContent = `${task.duration} mins`;

  leftInfo.appendChild(nameDiv);
  leftInfo.appendChild(minsDiv);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "task-delete";
  deleteBtn.type = "button";
  deleteBtn.textContent = "🗑";

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    onDelete(task.id);
  });

  const checkBtn = document.createElement("button");
  checkBtn.className = "check";
  checkBtn.type = "button";

  checkBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    onToggleComplete(task.id);
  });

  actions.appendChild(deleteBtn);
  actions.appendChild(checkBtn);

  top.appendChild(leftInfo);
  top.appendChild(actions);

  const timeDiv = document.createElement("div");
  timeDiv.className = "task-time";
  timeDiv.textContent = task.time;

  article.appendChild(top);
  article.appendChild(timeDiv);

  return article;
}

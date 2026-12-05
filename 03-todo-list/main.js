const form = document.querySelector("[data-js='form']");
const input = form.querySelector("[data-js='input']");
const templateLi = document.querySelector("[data-js='template-li']");
const ul = document.querySelector("[data-js='ul']");

let taskList = [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(taskList));
}

function tasksReload() {
  const storedTasks = JSON.parse(localStorage.getItem("tasks"));

  if (!storedTasks) return;

  // Garante que tarefas antigas salvas sem id também recebam um identificador único
  taskList = storedTasks.map((task) => ({
    id: task.id ?? crypto.randomUUID(),
    ...task,
  }));

  saveTasks();
  taskList.forEach((task) => ul.appendChild(renderLi(task)));
}

function renderLi(task) {
  const clone = templateLi.content.cloneNode(true);
  const li = clone.querySelector("[data-js='li']");
  const taskName = clone.querySelector("[data-js='task-text']");
  const checkbox = clone.querySelector("[data-js='checkbox']");

  li.dataset.id = task.id;
  taskName.textContent = task.taskName;
  checkbox.checked = Boolean(task.done);
  taskName.classList.toggle("through", Boolean(task.done));

  return clone;
}

function toggleTaskDone(event) {
  const checkbox = event.target.closest("[data-js='checkbox']");
  if (!checkbox) return;

  const li = checkbox.closest("[data-js='li']");
  if (!li) return;

  const spanText = li.querySelector("[data-js='task-text']");
  spanText.classList.toggle("through", checkbox.checked);

  const task = taskList.find((currentTask) => currentTask.id === li.dataset.id);
  if (task) {
    task.done = checkbox.checked;
    saveTasks();
  }
}

function taskRemove(event) {
  const btnTrash = event.target.closest("[data-js='trash']");
  if (!btnTrash) return;

  const li = btnTrash.closest("[data-js='li']");
  if (!li) return;

  li.remove();

  // Cria uma nova lista, sem a tarefa que foi removida
  taskList = taskList.filter((currentTask) => currentTask.id !== li.dataset.id);
  saveTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);
  const taskText = formData.get("task").trim();

  if (!taskText) return;

  const newTask = {
    id: crypto.randomUUID(),
    taskName: taskText,
    done: false,
  };

  form.reset();
  taskList.push(newTask);
  ul.appendChild(renderLi(newTask));
  saveTasks();
});

ul.addEventListener("change", toggleTaskDone);
ul.addEventListener("click", taskRemove);

input.focus();
tasksReload();

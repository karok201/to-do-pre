const initialTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.getElementById("to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks === null) return initialTasks;

  let tasks;
  try {
    tasks = JSON.parse(savedTasks);
  } catch {
    return initialTasks;
  }
  const isTaskList = Array.isArray(tasks) && tasks.every(task => typeof task === "string");
  return isTaskList ? tasks : initialTasks;
}

function createItem(item) {
  const clone = itemTemplate.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  let taskText = item;
  textElement.textContent = taskText;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener("click", () => {
    listElement.prepend(createItem(textElement.textContent));
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    taskText = textElement.textContent.trim() || taskText;
    textElement.textContent = taskText;
    saveTasks(getTasksFromDOM());
  });

  return clone;
}

function getTasksFromDOM() {
  const taskElements = listElement.querySelectorAll(".to-do__item-text");
  return Array.from(taskElements, element => element.textContent);
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

formElement.addEventListener("submit", event => {
  event.preventDefault();
  const taskText = inputElement.value.trim();
  if (!taskText) return;

  listElement.prepend(createItem(taskText));
  saveTasks(getTasksFromDOM());
  formElement.reset();
});

loadTasks().forEach(task => {
  listElement.append(createItem(task));
});

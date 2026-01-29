let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const themeBtn = document.getElementById("themeBtn");

showTasks();

addBtn.onclick = addTask;

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  if (editIndex !== null) {
    tasks[editIndex] = text;
    editIndex = null;
  } else {
    tasks.push(text);
  }

  input.value = "";
  save();
  showTasks();
}

function showTasks() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    list.innerHTML += `
      <li>
        <span>${task}</span>
        <div class="actions">
          <button onclick="editTask(${index})">✏️</button>
          <button onclick="deleteTask(${index})">🗑</button>
        </div>
      </li>
    `;
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  save();
  showTasks();
}

function editTask(index) {
  input.value = tasks[index];
  editIndex = index;
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Dark mode
themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
};

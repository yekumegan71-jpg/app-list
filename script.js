let taskInput = document.getElementById("taskInput");
let taskTable = document.getElementById("taskTable");
let addBtn = document.getElementById("addBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getDate() {
  let now = new Date();
  return now.toLocaleString();
}

function displayTasks() {
  taskTable.innerHTML = "";

  tasks.forEach((task, index) => {
    let row = `
      <tr>
        <td>${task.name}</td>
        <td>${task.created}</td>
        <td>${task.updated}</td>
        <td>
          <button class="edit-btn" onclick="editTask(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
    taskTable.innerHTML += row;
  });
}

displayTasks();

// Add Task
addBtn.addEventListener("click", () => {
  let taskName = taskInput.value.trim();
  if (taskName === "") {
    alert("Please enter a task");
    return;
  }

  let date = getDate();
  tasks.push({
    name: taskName,
    created: date,
    updated: date
  });

  saveTasks();
  displayTasks();
  taskInput.value = "";
});

// Edit Task
function editTask(index) {
  let newName = prompt("Edit your task:", tasks[index].name);

  if (newName !== null && newName.trim() !== "") {
    tasks[index].name = newName.trim();
    tasks[index].updated = getDate();
    saveTasks();
    displayTasks();
  }
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

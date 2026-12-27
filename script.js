
let tasks = JSON.parse(
    localStorage.getItem("myTasks")
) || [];

// Save Tasks
function saveTasks() {
    localStorage.setItem(
        "myTasks",
        JSON.stringify(tasks)
    );
}

// Add Task
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: task,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

// Display Tasks
function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let span = document.createElement("span");

        span.textContent = task.text;

        span.onclick = function() {
            toggleTask(task.id);
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            deleteTask(task.id);
        };

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    let completed = tasks.filter(
        task => task.completed
    ).length;

    document.getElementById("taskStats").textContent =
        `Total Tasks: ${tasks.length} | Completed: ${completed}`;
}

// Complete Task
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    displayTasks();
}

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}

// Enter Key Function
document.getElementById("taskInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            addTask();
        }

    });

// Load Tasks
displayTasks();

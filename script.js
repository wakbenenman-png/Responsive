// ============================
// TASK MANAGEMENT
// ============================

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let tasks = [];

addTaskBtn.addEventListener("click", function () {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();

});


function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task) {

        const li = document.createElement("li");

        li.textContent = task.name;

        if (task.completed) {
            li.style.textDecoration = "line-through";
        }

        const completeBtn = document.createElement("button");

        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function () {

            task.completed = !task.completed;

            displayTasks();

        });

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {

            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            displayTasks();

        });

        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateSummary();

}


// ============================
// UPDATE DASHBOARD
// ============================

function updateSummary() {

    const total = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    document.getElementById("total-tasks").textContent = total;

    document.getElementById("completed-tasks").textContent = completed;

    document.getElementById("pending-tasks").textContent = pending;

    const percentage = total === 0 ? 0 : (completed / total) * 100;

    document.getElementById("task-progress").value = percentage;

    document.getElementById("progress-text").textContent =
        Math.round(percentage) + "% completed";

}


// ============================
// DAILY ACTIVITIES
// ============================

const activityInput = document.getElementById("activity-input");
const addActivityBtn = document.getElementById("add-activity");
const activityList = document.getElementById("activity-list");

addActivityBtn.addEventListener("click", function () {

    const activityName = activityInput.value.trim();

    if (activityName === "") {
        alert("Enter an activity!");
        return;
    }

    const li = document.createElement("li");

    li.textContent = activityName;

    activityList.appendChild(li);

    activityInput.value = "";

});


// ============================
// BOOK LIBRARY
// ============================

const bookTitle = document.getElementById("book-title");
const bookAuthor = document.getElementById("book-author");
const addBookBtn = document.getElementById("add-book");
const bookList = document.getElementById("book-list");

addBookBtn.addEventListener("click", function () {

    const title = bookTitle.value.trim();
    const author = bookAuthor.value.trim();

    if (title === "" || author === "") {
        alert("Enter the book title and author!");
        return;
    }

    const book = document.createElement("div");

    book.innerHTML = `
        <h3>${title}</h3>
        <p>Author: ${author}</p>
    `;

    bookList.appendChild(book);

    bookTitle.value = "";
    bookAuthor.value = "";

});


// ============================
// DARK MODE
// ============================
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }

});
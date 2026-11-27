
// Get HTML elements
let tasks = load();

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");

// Load saved tasks
function load() {
    try {
        const savedTasks = localStorage.getItem("tasks");

        if (!savedTasks) {
            return [];
        }

        const parsedTasks = JSON.parse(savedTasks);

        if (!Array.isArray(parsedTasks)) {
            return [];
        }

        return parsedTasks.filter(function(task) {
            return task &&
                typeof task.id === "number" &&
                typeof task.text === "string" &&
                typeof task.done === "boolean";
        });

    } catch (error) {
        return [];
    }
}

// Save tasks to LocalStorage
function save() {
    try {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
        alert("Unable to save tasks in this browser.");
    }
}

// Display tasks
function render() {

    list.replaceChildren();

    tasks.forEach(function(task) {

        // Create list item
        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.done) {
            li.classList.add("done");
        }

        // Task text
        const label = document.createElement("span");

        label.textContent = task.text;

        // Complete / Undo button
        const toggle = document.createElement("button");

        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";
        toggle.type = "button";

        // Delete button
        const del = document.createElement("button");

        del.textContent = "Delete";
        del.dataset.action = "delete";
        del.type = "button";

        // Add elements
        li.append(label, toggle, del);

        list.append(li);

    });

    // Update remaining task counter
    const remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " tasks left";
}

// Add new task
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = input.value.trim();

    // Reject empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create task object
    const newTask = {
        id: Date.now(),
        text: taskText,
        done: false
    };

    tasks.push(newTask);

    input.value = "";

    save();
    render();

});

// Complete and Delete tasks
list.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || !list.contains(button)) {
        return;
    }

    const action = button.dataset.action;

    if (action !== "toggle" && action !== "delete") {
        return;
    }

    const li = button.closest("li");
    const id = Number(li.dataset.id);

    if (action === "delete") {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

    }

    if (action === "toggle") {

        tasks.forEach(function(task) {

            if (task.id === id) {
                task.done = !task.done;
            }

        });

    }

    save();
    render();

});

// Display saved tasks when page opens
render();

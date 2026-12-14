
const API_URL = "https://level3-task-api.onrender.com";

const taskForm = document.getElementById("taskForm");
const tasksContainer = document.getElementById("tasks");

async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const tasks = await response.json();

        tasksContainer.innerHTML = "";

        if (tasks.length === 0) {
            tasksContainer.textContent = "No tasks available.";
            return;
        }

        tasks.forEach(task => {

            const card = document.createElement("div");
            card.className = "task-card";

            const heading = document.createElement("h3");
            heading.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "No description";

            const status = document.createElement("p");
            status.textContent = task.completed ? "Completed" : "Pending";

            if (task.completed) {
                status.className = "completed";
            }

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.onclick = () => editTask(task);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.onclick = () => deleteTask(task.id);

            const completeButton = document.createElement("button");
            completeButton.textContent = task.completed
                ? "Mark Pending"
                : "Mark Completed";
            completeButton.onclick = () => toggleTask(task);

            card.append(
                heading,
                description,
                status,
                editButton,
                deleteButton,
                completeButton
            );

            tasksContainer.appendChild(card);
        });

    } catch (error) {
        tasksContainer.textContent =
            "Error connecting to the API. Please check the server.";
    }
}

taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description =
        document.getElementById("description").value.trim();

    if (!title) {
        alert("Please enter a task title.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        });

        if (!response.ok) {
            throw new Error("Task could not be added");
        }

        taskForm.reset();
        loadTasks();

    } catch (error) {
        alert(error.message);
    }
});

async function editTask(task) {

    const newTitle = prompt("Enter new task title:", task.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert("Task title cannot be empty.");
        return;
    }

    const newDescription = prompt(
        "Enter new description:",
        task.description
    );

    if (newDescription === null) return;

    try {
        const response = await fetch(
            `${API_URL}/tasks/${task.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: newTitle.trim(),
                    description: newDescription.trim(),
                    completed: task.completed
                })
            }
        );

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

async function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/tasks/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

async function toggleTask(task) {

    try {
        const response = await fetch(
            `${API_URL}/tasks/${task.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: task.title,
                    description: task.description,
                    completed: !task.completed
                })
            }
        );

        if (!response.ok) {
            throw new Error("Unable to update task status");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

loadTasks();

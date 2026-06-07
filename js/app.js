function renderTasks() {

    const columns = {
        todo: document.getElementById("todo"),
        progress: document.getElementById("progress"),
        review: document.getElementById("review"),
        done: document.getElementById("done")
    };

    Object.values(columns).forEach(col => col.innerHTML = "");

    const tasks = getTasks();

    tasks.forEach(task => {

        const card = document.createElement("div");
        card.classList.add("task");

        // 👉 priorité visuelle
        card.classList.add(task.priority);

        card.draggable = true;
        card.dataset.id = task.id;

        card.innerHTML = `
            <div class="task-content">
                <strong>${task.title}</strong>
                <small>${task.priority}</small>
            </div>

            <div class="actions">
                <button class="edit">✏️</button>
                <button class="delete">🗑</button>
            </div>
        `;

        // drag
        card.addEventListener("dragstart", function () {
            selectedTask = this;
        });

        // EDIT
        card.querySelector(".edit").addEventListener("click", () => {
            editTask(task.id);
        });

        // DELETE
        card.querySelector(".delete").addEventListener("click", () => {
            deleteTask(task.id);
        });

        columns[task.status].appendChild(card);
    });

    updateStats();
}

// ==============================
// EDIT TASK
// ==============================

function editTask(id) {
    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    const newTitle = prompt("Modifier le titre :", task.title);

    if (!newTitle) return;

    task.title = newTitle;

    saveTasks(tasks);
    renderTasks();

    showToast("Tâche modifiée !");
}
// ==============================
// DELETE TASK
// ==============================

function deleteTask(id) {
    let tasks = getTasks();

    tasks = tasks.filter(t => t.id !== id);

    saveTasks(tasks);
    renderTasks();

    showToast("Tâche supprimée !");
}

// ==============================
// TOAST NOTIFICATION
// ==============================

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
    }, 2000);
}
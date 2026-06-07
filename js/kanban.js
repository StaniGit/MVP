let selectedTask = null;

// CREATE TASK
function addTask() {

    const input = document.getElementById("titleInput");
    const title = input.value.trim();

    if (!title) return;

    const priority = prompt("low / medium / high") || "low";

    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        title,
        priority,
        status: "todo"
    });

    saveTasks(tasks);

    input.value = "";

    renderTasks();
}

// RENDER
function renderTasks() {

    const cols = {
        todo: document.getElementById("todo"),
        progress: document.getElementById("progress"),
        review: document.getElementById("review"),
        done: document.getElementById("done")
    };

    Object.values(cols).forEach(c => c.innerHTML = "");

    const tasks = getTasks();

    tasks.forEach(task => {

        const card = document.createElement("div");

        card.classList.add("task", task.priority);
        card.draggable = true;
        card.dataset.id = task.id;

        card.innerHTML = `<strong>${task.title}</strong>`;

        card.addEventListener("dragstart", () => {
            selectedTask = card;
            card.classList.add("dragging");
        });

        card.addEventListener("dragend", () => {
            card.classList.remove("dragging");
        });

        cols[task.status].appendChild(card);
    });

    updateStats();
}

// DRAG DROP
document.querySelectorAll(".task-list").forEach(col => {

    col.addEventListener("dragover", e => e.preventDefault());

    col.addEventListener("drop", function () {

        const id = Number(selectedTask.dataset.id);

        const tasks = getTasks();

        const task = tasks.find(t => t.id === id);

        if (task) {
            task.status = this.id;
        }

        saveTasks(tasks);
        renderTasks();
    });
});
// ==============================
// FILTRE PAR PRIORITÉ
// ==============================

function filterByPriority(priority) {

    const tasks = getTasks();

    const filtered = tasks.filter(task => task.priority === priority);

    renderFilteredTasks(filtered);
}
// ==============================
// RESET BOARD
// ==============================

function resetBoard() {

    // supprimer toutes les tâches
    localStorage.removeItem("tasks");

    // re-render UI
    renderTasks();
    updateStats();

    showToast("Board reset !");
}

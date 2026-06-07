// =========================
// DASHBOARD LOGIC
// =========================

document.addEventListener("DOMContentLoaded", () => {
    renderTasks();
    updateStats();
});

// stats
function updateStats() {

    const tasks = getTasks();

    document.getElementById("taskCount").innerText = tasks.length;

    document.getElementById("doneCount").innerText =
        tasks.filter(t => t.status === "done").length;
}

// toast
function showToast(msg) {
    const toast = document.getElementById("toast");

    toast.textContent = msg;
    toast.style.opacity = 1;

    setTimeout(() => {
        toast.style.opacity = 0;
    }, 2000);
}
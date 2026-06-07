// =========================
// PROTECTION PAGE
// =========================

function checkAuth() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
    }
}

checkAuth();

// ==============================
// PROTECTION DASHBOARD
// ==============================

(function checkAuth() {

    const token = localStorage.getItem("token");

    if (!token) {
        // redirection si pas connecté
        window.location.href = "login.html";
    }

})();

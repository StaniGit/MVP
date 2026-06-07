// ==============================
// AUTH MIDDLEWARE (JWT)
// ==============================

const jwt = require("jsonwebtoken");

// middleware principal
function auth(req, res, next) {

    // récupérer le token dans les headers
    const token = req.header("Authorization");

    // si pas de token → accès refusé
    if (!token) {
        return res.status(401).json({
            message: "Accès refusé, token manquant"
        });
    }

    try {
        // vérifier le token avec la clé secrète
        const decoded = jwt.verify(token, "SECRET_KEY");

        // stocker les infos user dans la requête
        req.user = decoded;

        // passer au controller suivant
        next();

    } catch (err) {
        return res.status(400).json({
            message: "Token invalide"
        });
    }
}

module.exports = auth;

function checkAuth() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
    }
}

checkAuth();

// ==============================
// LOGOUT USER
// ==============================

function logout() {

    // 1. supprimer le token
    localStorage.removeItem("token");

    // 2. (optionnel) supprimer autres données user
    localStorage.removeItem("user");

    // 3. rediriger vers login
    window.location.href = "login.html";
}
// ==============================
// USER MODEL (MONGODB)
// ==============================

const mongoose = require("mongoose");

// schéma utilisateur
const UserSchema = new mongoose.Schema({

    // email unique obligatoire
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    // mot de passe hashé
    password: {
        type: String,
        required: true,
        minlength: 6
    },

    // optionnel : nom utilisateur
    name: {
        type: String,
        default: "User"
    },

    // date création
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// export du modèle
module.exports = mongoose.model("User", UserSchema);
// ==============================
// MODELE MONGODB (TASK)
// ==============================

const mongoose = require("mongoose");

// structure d'une tâche
const TaskSchema = new mongoose.Schema({

    title: String,        // titre
    priority: String,     // low / medium / high
    status: String        // todo / progress / done

}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);
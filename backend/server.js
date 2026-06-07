const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/trello");

// TASK MODEL
const Task = require("./models/Task");

// GET
app.get("/tasks", async (req, res) => {
    res.json(await Task.find());
});

// POST
app.post("/tasks", async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.json(task);
});

app.listen(5000);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   ✅ MongoDB Connection
========================= */
mongoose.connect("mongodb://127.0.0.1:27017/taskmanager")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB ERROR:", err));

/* =========================
   ✅ Task Schema
========================= */
const Task = mongoose.model("Task", new mongoose.Schema({
  text: { type: String, required: true },
  desc: String,
  priority: String,
  status: String,
  dueDate: String
}));

/* =========================
   ✅ GET TASKS
========================= */
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    console.log("GET ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ✅ ADD TASK
========================= */
app.post("/tasks", async (req, res) => {
  try {
    const { text, desc, priority, status, dueDate } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Task text required" });
    }

    const task = new Task({
      text,
      desc,
      priority,
      status,
      dueDate
    });

    await task.save();
    res.json(task);

  } catch (err) {
    console.log("POST ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ✅ DELETE TASK
========================= */
app.delete("/tasks/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ✅ UPDATE STATUS
========================= */
app.put("/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    let next = "To Do";
    if (task.status === "To Do") next = "In Progress";
    else if (task.status === "In Progress") next = "Done";

    task.status = next;
    await task.save();

    res.json(task);

  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ========================= */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
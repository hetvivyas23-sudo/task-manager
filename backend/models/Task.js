const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  text: String,
  desc: String,
  priority: String,
  status: String,
  dueDate: String
});

module.exports = mongoose.model("Task", taskSchema);
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  skillsRequired: [String],
  estimatedTime: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: { type: String, default: "open" }, // open, assigned, completed
  impactScore: Number,
  impactCategory: String,
  peopleImpacted: Number
});

module.exports = mongoose.model("Task", taskSchema);

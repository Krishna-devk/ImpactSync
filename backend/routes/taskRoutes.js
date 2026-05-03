const express = require("express");
const axios = require("axios");
const Task = require("../models/Task");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

const AI_URL = process.env.AI_URL || "http://127.0.0.1:8000";

function calculateScore(user, task) {
  let score = 0;
  const matches = task.skillsRequired.filter(skill => user.skills.includes(skill));
  score += matches.length * 10;
  score += (user.trustScore || 0) * 2;
  score += (user.completedTasks || 0) * 5;
  return score;
}

// Get all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().populate("createdBy", "name email").sort("-createdAt");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Post a new task (NGO only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.userRole !== "ngo") return res.status(403).json({ error: "Only NGOs can post tasks" });

    const { description } = req.body;
    if (!description) return res.status(400).json({ error: "Description is required" });

    // Call FastAPI AI service to enhance task
    let taskData = null;
    try {
      const response = await axios.post(`${AI_URL}/enhance-task`, { description });
      taskData = response.data.result;
    } catch (aiError) {
      console.error("AI Service Error:", aiError.message);
      // Fallback
      taskData = {
        title: "Volunteer Task",
        description: description,
        skills_required: [],
        estimated_time: "Unknown"
      };
    }

    // Call AI to estimate impact
    let impactData = null;
    try {
      const impactResponse = await axios.post(`${AI_URL}/estimate-impact`, { description: taskData.description });
      impactData = impactResponse.data.result;
    } catch (aiError) {
      console.error("AI Impact Error:", aiError.message);
      impactData = { people_impacted: 50, category: "General" };
    }

    // Parse skills if it's a string from AI
    let skills = [];
    if (Array.isArray(taskData.skills_required)) {
      skills = taskData.skills_required;
    } else if (typeof taskData.skills_required === 'string') {
      skills = taskData.skills_required.split(',').map(s => s.trim());
    }

    const task = new Task({
      title: taskData.title || "NGO Task",
      description: taskData.description || description,
      skillsRequired: skills,
      estimatedTime: taskData.estimated_time || "Unknown",
      createdBy: req.userId,
      impactScore: impactData.people_impacted || 50,
      impactCategory: impactData.category || "General"
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Apply for a task (Volunteer only)
router.post("/:id/apply", auth, async (req, res) => {
  try {
    if (req.userRole !== "volunteer") return res.status(403).json({ error: "Only volunteers can apply" });

    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    if (task.applicants.includes(req.userId)) {
      return res.status(400).json({ error: "Already applied" });
    }

    task.applicants.push(req.userId);
    await task.save();

    res.json({ message: "Applied successfully", task });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get best matches for a task (NGO only)
router.get("/:id/matches", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("applicants", "-password");
    if (!task) return res.status(404).json({ error: "Task not found" });
    
    if (task.createdBy.toString() !== req.userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    const rankedCandidates = task.applicants.map(user => ({
      user,
      score: calculateScore(user, task)
    })).sort((a, b) => b.score - a.score);

    res.json(rankedCandidates);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Assign task to a volunteer
router.post("/:id/assign", auth, async (req, res) => {
  try {
    const { volunteerId } = req.body;
    const task = await Task.findById(req.params.id);
    
    if (!task) return res.status(404).json({ error: "Task not found" });
    if (task.createdBy.toString() !== req.userId) return res.status(403).json({ error: "Not authorized" });

    task.assignedTo = volunteerId;
    task.status = "assigned";
    await task.save();

    res.json({ message: "Task assigned successfully", task });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Complete a task
router.post("/:id/complete", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (!task) return res.status(404).json({ error: "Task not found" });
    if (task.createdBy.toString() !== req.userId) return res.status(403).json({ error: "Not authorized" });
    if (task.status !== "assigned") return res.status(400).json({ error: "Task is not assigned yet" });

    task.status = "completed";
    await task.save();

    // Update volunteer stats
    const volunteer = await User.findById(task.assignedTo);
    if (volunteer) {
      volunteer.trustScore += 10;
      volunteer.completedTasks += 1;
      await volunteer.save();
    }

    res.json({ message: "Task marked as completed", task });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;

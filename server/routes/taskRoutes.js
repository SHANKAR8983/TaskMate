
const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
} = require("../controllers/taskController");

// Create a task
router.post("/", createTask);

// Get all tasks
router.get("/", getAllTasks);

// Get a single task
router.get("/:id", getTaskById);

// Update complete task
router.put("/:id", updateTask);

// Update only task status
router.patch("/:id/status", updateTaskStatus);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;

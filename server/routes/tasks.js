const express = require('express');

// DB model
const Task = require('../models/Task');

const router = express.Router();

// Get all tasks
router.get('/fetchall', async (_, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new task
router.post('/createnew', async (req, res) => {
    const { id, title, completed } = req.body;
    const task = new Task({ id, title, completed });

    try {
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update an existing task
router.put('/updatetask/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const task = await Task.findOne({ id });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        task.completed = !task.completed; // Toggle the completed status
        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a task
router.delete('/deletetask/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const task = await Task.findOne({ id });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        await Task.findByIdAndDelete(task._id);
        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
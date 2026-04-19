const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// GET /api/todos — fetch all todos
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json({ success: true, count: todos.length, data: todos });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/todos — create a new todo
router.post("/", async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ success: false, error: "Title is required" });
    }

    const todo = await Todo.create({ title, description, priority });
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, error: messages.join(", ") });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/todos/:id — update a todo
router.put("/:id", async (req, res) => {
  try {
    const { title, description, completed, priority } = req.body;

    if (title !== undefined && title.trim() === "") {
      return res.status(400).json({ success: false, error: "Title cannot be empty" });
    }

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description, completed, priority },
      { new: true, runValidators: true }
    );

    if (!todo) {
      return res.status(404).json({ success: false, error: "Todo not found" });
    }

    res.json({ success: true, data: todo });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ success: false, error: "Invalid todo ID" });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// PATCH /api/todos/:id/toggle — toggle completed status
router.patch("/:id/toggle", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, error: "Todo not found" });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json({ success: true, data: todo });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ success: false, error: "Invalid todo ID" });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/todos/:id — delete a todo
router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, error: "Todo not found" });
    }

    res.json({ success: true, message: "Todo deleted successfully" });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ success: false, error: "Invalid todo ID" });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;

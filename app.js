require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory store with sample todos
let nextId = 3;
let todos = [
  {
    id: 1,
    title: "Build Week 3 To-Do API",
    description: "Create CRUD endpoints using Express.js",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Deploy To-Do API on Render",
    description: "Push to GitHub and deploy as a Free Web Service on Render",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the To-Do API",
    status: "running",
    endpoints: {
      health: "GET /health",
      listTodos: "GET /todos",
      getTodo: "GET /todos/:id",
      createTodo: "POST /todos",
      updateTodo: "PUT /todos/:id or PATCH /todos/:id",
      deleteTodo: "DELETE /todos/:id",
    },
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Reusable Todo router mounted at both /todos and /api/todos
const todoRouter = express.Router();

// GET all todos (optional ?completed=true|false)
todoRouter.get("/", (req, res) => {
  const { completed } = req.query;
  let result = todos;

  if (completed === "true" || completed === "false") {
    const isCompleted = completed === "true";
    result = todos.filter((t) => t.completed === isCompleted);
  }

  res.json({ count: result.length, data: result });
});

// GET single todo by ID
todoRouter.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: `Todo with id ${req.params.id} not found` });
  }

  res.json({ data: todo });
});

// POST create a new todo
todoRouter.post("/", (req, res) => {
  const { title, description = "", completed = false } = req.body || {};

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "A non-empty string 'title' is required" });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    completed: Boolean(completed),
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  res.status(201).json({ message: "Todo created", data: newTodo });
});

// PUT / PATCH update a todo
function updateTodoHandler(req, res) {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: `Todo with id ${req.params.id} not found` });
  }

  const { title, description, completed } = req.body || {};

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "'title' must be a non-empty string" });
    }
    todo.title = title.trim();
  }

  if (description !== undefined) {
    todo.description = typeof description === "string" ? description.trim() : "";
  }

  if (completed !== undefined) {
    todo.completed = Boolean(completed);
  }

  todo.updatedAt = new Date().toISOString();
  res.json({ message: "Todo updated", data: todo });
}

todoRouter.put("/:id", updateTodoHandler);
todoRouter.patch("/:id", updateTodoHandler);

// DELETE a todo
todoRouter.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Todo with id ${req.params.id} not found` });
  }

  const [deleted] = todos.splice(index, 1);
  res.json({ message: "Todo deleted", data: deleted });
});

app.use("/todos", todoRouter);
app.use("/api/todos", todoRouter);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`To-Do API server running on port ${PORT}`);
});

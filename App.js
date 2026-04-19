import React, { useState, useEffect, useCallback } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { fetchTodos, createTodo, updateTodo, toggleTodo, deleteTodo } from "./services/api";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetchTodos();
      setTodos(res.data);
    } catch (err) {
      showToast(err.message || "Failed to load tasks", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingTodo) {
        const res = await updateTodo(editingTodo._id, formData);
        setTodos((prev) =>
          prev.map((t) => (t._id === editingTodo._id ? res.data : t))
        );
        setEditingTodo(null);
        showToast("Task updated!");
      } else {
        const res = await createTodo(formData);
        setTodos((prev) => [res.data, ...prev]);
        showToast("Task added!");
      }
    } catch (err) {
      showToast(err.message || "Failed to save task", "error");
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id) => {
    try {
      const res = await toggleTodo(id);
      setTodos((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      showToast(err.message || "Failed to update task", "error");
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
      showToast("Task deleted");
    } catch (err) {
      showToast(err.message || "Failed to delete task", "error");
      throw err;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-mark">✦</span>
            <span className="logo-text">Taskflow</span>
          </div>
          <p className="header-tagline">Stay organized, stay focused.</p>
        </div>
        <div className="header-bg" />
      </header>

      <main className="app-main">
        <div className="container">
          <TodoForm
            onSubmit={handleSubmit}
            editingTodo={editingTodo}
            onCancelEdit={() => setEditingTodo(null)}
            loading={submitting}
          />
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with MongoDB · Express · React · Node.js</p>
      </footer>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{toast.type === "success" ? "✓" : "✕"}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default App;

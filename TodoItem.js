import React, { useState } from "react";

const PRIORITY_COLORS = {
  low: { bg: "#dcfce7", text: "#15803d", dot: "#4ade80" },
  medium: { bg: "#fef9c3", text: "#a16207", dot: "#facc15" },
  high: { bg: "#fee2e2", text: "#b91c1c", dot: "#f87171" },
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  const priority = PRIORITY_COLORS[todo.priority] || PRIORITY_COLORS.medium;

  const handleToggle = async () => {
    setToggling(true);
    try {
      await onToggle(todo._id);
    } finally {
      setToggling(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;
    setDeleting(true);
    try {
      await onDelete(todo._id);
    } catch {
      setDeleting(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""} ${deleting ? "deleting" : ""}`}>
      <button
        className={`check-btn ${todo.completed ? "checked" : ""} ${toggling ? "toggling" : ""}`}
        onClick={handleToggle}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
      >
        {todo.completed && (
          <svg viewBox="0 0 16 16" fill="none" className="check-icon">
            <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="todo-content">
        <div className="todo-top">
          <span className="todo-title">{todo.title}</span>
          <span
            className="priority-badge"
            style={{ background: priority.bg, color: priority.text }}
          >
            <span className="priority-dot-sm" style={{ background: priority.dot }} />
            {todo.priority}
          </span>
        </div>

        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}

        <div className="todo-meta">
          <span className="todo-date">
            <svg viewBox="0 0 16 16" fill="none" className="meta-icon">
              <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 7h12M5 1v4M11 1v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {formatDate(todo.createdAt)}
          </span>
          {todo.completed && (
            <span className="completed-badge">✓ Done</span>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(todo)}
          title="Edit task"
          disabled={deleting}
        >
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          className="action-btn delete-btn"
          onClick={handleDelete}
          title="Delete task"
          disabled={deleting}
        >
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M3 4h10M6 4V2.5h4V4M5 4v8.5a.5.5 0 00.5.5h5a.5.5 0 00.5-.5V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;

import React, { useState } from "react";
import TodoItem from "./TodoItem";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

const TodoList = ({ todos, onToggle, onEdit, onDelete, loading }) => {
  const [filter, setFilter] = useState("all");

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  if (loading) {
    return (
      <div className="list-card">
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading tasks…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="list-card">
      <div className="list-header">
        <h2 className="list-title">
          Your Tasks
          <span className="task-count">{counts.all}</span>
        </h2>
        <div className="filter-tabs">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`filter-tab ${filter === f.key ? "active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              <span className="filter-count">{counts[f.key]}</span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          {filter === "all" ? (
            <>
              <div className="empty-icon">◎</div>
              <p className="empty-title">No tasks yet</p>
              <p className="empty-sub">Add your first task using the form above.</p>
            </>
          ) : (
            <>
              <div className="empty-icon">✓</div>
              <p className="empty-title">Nothing here</p>
              <p className="empty-sub">No {filter} tasks to show.</p>
            </>
          )}
        </div>
      ) : (
        <div className="todo-list">
          {filtered.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {counts.completed > 0 && filter !== "active" && (
        <div className="list-footer">
          {counts.completed} of {counts.all} tasks completed
        </div>
      )}
    </div>
  );
};

export default TodoList;

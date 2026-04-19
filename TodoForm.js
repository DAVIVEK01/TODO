import React, { useState, useEffect } from "react";

const PRIORITY_OPTIONS = [
  { value: "low", label: "Low", color: "#4ade80" },
  { value: "medium", label: "Medium", color: "#facc15" },
  { value: "high", label: "High", color: "#f87171" },
];

const TodoForm = ({ onSubmit, editingTodo, onCancelEdit, loading }) => {
  const [form, setForm] = useState({ title: "", description: "", priority: "medium" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setForm({
        title: editingTodo.title,
        description: editingTodo.description || "",
        priority: editingTodo.priority || "medium",
      });
    } else {
      setForm({ title: "", description: "", priority: "medium" });
    }
    setError("");
  }, [editingTodo]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Task title is required.");
      return;
    }
    try {
      await onSubmit(form);
      if (!editingTodo) {
        setForm({ title: "", description: "", priority: "medium" });
      }
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const isEditing = Boolean(editingTodo);

  return (
    <div className={`form-card ${isEditing ? "editing" : ""}`}>
      <div className="form-header">
        <span className="form-icon">{isEditing ? "✏️" : "✦"}</span>
        <h2 className="form-title">{isEditing ? "Edit Task" : "New Task"}</h2>
      </div>

      <form onSubmit={handleSubmit} className="todo-form">
        <div className="field-group">
          <label className="field-label" htmlFor="title">
            Title <span className="required">*</span>
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            className={`field-input ${error ? "field-error" : ""}`}
            maxLength={200}
            autoComplete="off"
          />
          {error && <span className="error-msg">{error}</span>}
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Add details (optional)"
            className="field-input field-textarea"
            maxLength={500}
            rows={3}
          />
        </div>

        <div className="field-group">
          <label className="field-label">Priority</label>
          <div className="priority-selector">
            {PRIORITY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`priority-btn ${form.priority === opt.value ? "active" : ""}`}
                style={{ "--priority-color": opt.color }}
                onClick={() => setForm((prev) => ({ ...prev, priority: opt.value }))}
              >
                <span className="priority-dot" />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          {isEditing && (
            <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : isEditing ? "Save Changes" : "Add Task"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;

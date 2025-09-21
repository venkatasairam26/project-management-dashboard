import React, { useEffect, useRef, useState } from 'react';

const defaultForm = {
  title: '',
  description: '',
  priority: 'Low',
  status: 'todo',
};

export default function AddTaskModal({ open, onClose, onSubmit, initialStatus = 'todo' }) {
  const [form, setForm] = useState({ ...defaultForm, status: initialStatus });
  const ref = useRef(null);

  useEffect(() => {
    if (open) setForm({ ...defaultForm, status: initialStatus });
  }, [open, initialStatus]);

  if (!open) return null;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" ref={ref}>
        <h3>Add Task</h3>
        <form className="form" onSubmit={submit}>
          <div>
            <label>Title</label>
            <input name="title" value={form.title} onChange={change} placeholder="Task title" required />
          </div>
          <div>
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={change} placeholder="Short description" />
          </div>

          <div className="row">
            <div>
              <label>Priority</label>
              <select name="priority" value={form.priority} onChange={change}>
                <option>Low</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label>Status</label>
              <select name="status" value={form.status} onChange={change}>
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

          <div className="actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}

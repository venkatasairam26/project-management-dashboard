import React, { useState } from 'react';

export default function TaskCard({ task, onDragStart, onDelete, onStatusChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const changeStatus = (status) => {
    onStatusChange && onStatusChange(task.id, status);
    setMenuOpen(false);
  };
  return (
    <article
      className="card"
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
    >
      <div className="card-head">
        <span className={`priority ${task.priority ? task.priority.toLowerCase() : ''}`}>{task.priority || 'Low'}</span>
        <div className="kebab-wrap">
          <button className="icon-btn" title="Options" onClick={() => setMenuOpen((v) => !v)}>⋯</button>
          {menuOpen && (
            <div className="kebab-menu" onMouseLeave={() => setMenuOpen(false)}>
              <div className="menu-title">Move to</div>
              <button className="menu-item" onClick={() => changeStatus('todo')}>To Do</button>
              <button className="menu-item" onClick={() => changeStatus('inprogress')}>In Progress</button>
              <button className="menu-item" onClick={() => changeStatus('done')}>Done</button>
              <div className="menu-sep" />
              <button className="menu-item danger" onClick={() => onDelete(task.id)}>Delete task</button>
            </div>
          )}
        </div>
      </div>
      <div className="title"><b>{task.title}</b></div>
      <div className="desc" style={{color: '#666'}}>{task.description}</div>
      <div className="row">
        <div className="avatars small">
          <span className="av" style={{background:'#fde68a'}}>A</span>
          <span className="av" style={{background:'#bfdbfe'}}>B</span>
          <span className="av" style={{background:'#fecaca'}}>C</span>
        </div>
        <div className="counts">
          <span>💬 12 comments</span>
          <span>📎 0 files</span>
        </div>
      </div>
    </article>
  );
}

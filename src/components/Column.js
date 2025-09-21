import React from 'react';
import TaskCard from './TaskCard';

export default function Column({ title, statusKey, tasks, onDragStart, onDrop, onDragEnter, onDragLeave, isDragOver, onDelete, onAdd, onStatusChange }) {
  return (
    <section
      className={`column ${isDragOver ? 'drop-target' : ''}`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, statusKey)}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
    >
      <div className={`col-top-strip ${statusKey}`}></div>
      <div className="column-header">
        <div className="column-title-row">
          <div className="column-title">{title}</div>
          <div className="count">{tasks.length}</div>
        </div>
        <div className="header-right">
          {statusKey === 'todo' ? (
            <button className="icon-btn" title={`Add to ${title}`} onClick={() => onAdd && onAdd(statusKey)}>＋</button>
          ) : null}
        </div>
      </div>
      <div className="tasks">
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onDragStart={onDragStart} onDelete={onDelete} onStatusChange={onStatusChange} />
        ))}
      </div>
    </section>
  );
}

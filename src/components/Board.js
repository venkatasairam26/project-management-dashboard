import React, { useState } from 'react';
import Column from './Column';

export default function Board({ statuses, tasks, onMove, onDelete, onAdd }) {
  const [dragOver, setDragOver] = useState(null);

  const onDragStart = (e, id) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDrop = (e, statusKey) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (id) onMove(id, statusKey);
    setDragOver(null);
  };

  return (
    <div className="board">
      {statuses.map((s) => (
        <Column
          key={s.key}
          statusKey={s.key}
          title={s.label}
          tasks={tasks.filter((t) => t.status === s.key)}
          onDragStart={onDragStart}
          onDrop={handleDrop}
          onDragEnter={() => setDragOver(s.key)}
          onDragLeave={() => setDragOver(null)}
          onDelete={onDelete}
          onAdd={onAdd}
          onStatusChange={(id, status) => onMove(id, status)}
          isDragOver={dragOver === s.key}
        />
      ))}
    </div>
  );
}

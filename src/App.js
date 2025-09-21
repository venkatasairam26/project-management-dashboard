import React, { useEffect, useState } from 'react';
import './App.css';
import Board from './components/Board';
import FilterBar from './components/FilterBar';
import AddTaskModal from './components/AddTaskModal';
import { loadTasks, saveTasks } from './utils/storage';

const STATUSES = [
  { key: 'todo', label: 'To Do' },
  { key: 'inprogress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState('todo');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const data = loadTasks();
    setTasks(data);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return; // avoid saving empty state before load
    saveTasks(tasks);
  }, [tasks, loaded]);

  // No filtering; show all tasks grouped by column

  const addTask = (task) => {
    const newTask = { id: crypto.randomUUID(), ...task };
    setTasks((prev) => [newTask, ...prev]);
  };

  const moveTask = (taskId, status) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Project M.</div>
        <nav className="nav">
          <div className="nav-section">
            <span className="nav-item">🏠 Home</span>
            <span className="nav-item">💬 Messages</span>
            <span className="nav-item">📋 Tasks</span>
            <span className="nav-item">👥 Members</span>
            <span className="nav-item">⚙️ Settings</span>
          </div>
          <div className="nav-section">
            <div className="nav-heading">MY PROJECTS</div>
            <span className="nav-item active"><span className="dot" style={{background:'#7c3aed'}}></span> Mobile App</span>
            <span className="nav-item"><span className="dot" style={{background:'#f59e0b'}}></span> Website Redesign</span>
            <span className="nav-item"><span className="dot" style={{background:'#06b6d4'}}></span> Design System</span>
            <span className="nav-item"><span className="dot" style={{background:'#22c55e'}}></span> Wireframes</span>
          </div>
        </nav>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="search">
            <span>🔍</span>
            <input placeholder="Search for anything..." />
          </div>
          <div className="top-actions">
            <button title="Calendar" className="icon-btn">📅</button>
            <button title="Chat" className="icon-btn">💬</button>
            <button title="Notifications" className="icon-btn">🔔</button>
            <div className="user">PJ ▾</div>
          </div>
        </header>
        <div className="page-head">
          <h1>Mobile App</h1>
          <div className="invite">
            <button className="btn">Invite</button>
            <div className="avatars">
              <span className="av" style={{background:'#fde68a'}}>A</span>
              <span className="av" style={{background:'#bfdbfe'}}>B</span>
              <span className="av" style={{background:'#fecaca'}}>C</span>
              <span className="av more">+2</span>
            </div>
          </div>
        </div>
        <FilterBar />
        <Board
          statuses={STATUSES}
          tasks={tasks}
          onMove={moveTask}
          onDelete={deleteTask}
          onAdd={(statusKey) => { setModalStatus(statusKey); setIsModalOpen(true); }}
        />
      </main>
      <AddTaskModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialStatus={modalStatus}
        onSubmit={(task) => {
          addTask(task);
          setIsModalOpen(false);
        }}
      />
    </div>
  );
 }

export default App;

const KEY = 'pm_tasks_v1';

export function loadTasks() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return seed();
    return data;
  } catch {
    return seed();
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {}
}

function seed() {
  const sample = [
    // To Do (3)
    {
      id: crypto.randomUUID(),
      title: 'Brainstorming',
      description: "Brainstorming brings team members' diverse experience into play.",
      status: 'todo',
      dueDate: ''
    },
    {
      id: crypto.randomUUID(),
      title: 'Research',
      description: 'User research helps you create an optimal product for users.',
      status: 'todo',
      dueDate: ''
    },
    {
      id: crypto.randomUUID(),
      title: 'Wireframes',
      description: 'Low fidelity wireframes include the most basic content and visuals.',
      status: 'todo',
      dueDate: ''
    },

    // In Progress (3)
    {
      id: crypto.randomUUID(),
      title: 'Brainstorming',
      description: 'Brainstorming brings team members\' diverse experience into play.',
      status: 'inprogress',
      dueDate: ''
    },
    {
      id: crypto.randomUUID(),
      title: 'Research',
      description: 'User research helps you create an optimal product for users.',
      status: 'inprogress',
      dueDate: ''
    },
    {
      id: crypto.randomUUID(),
      title: 'Brainstorming',
      description: 'It helps you generate ideas quickly with your team.',
      status: 'inprogress',
      dueDate: ''
    },

    // Done (2)
    {
      id: crypto.randomUUID(),
      title: 'Brainstorming',
      description: 'Bring team members together to ideate.',
      status: 'done',
      dueDate: ''
    },
    {
      id: crypto.randomUUID(),
      title: 'Design System',
      description: 'It just needs to adapt the UI from what you did before.',
      status: 'done',
      dueDate: ''
    }
  ];
  localStorage.setItem(KEY, JSON.stringify(sample));
  return sample;
}

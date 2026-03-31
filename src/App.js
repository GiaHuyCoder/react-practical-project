import React, { useState, useEffect } from 'react';

function LimitedCounter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(prev => Math.min(prev + 1, 10));
  const decrement = () => setCount(prev => Math.max(prev - 1, -5));
  return (
    <div>
      <h2>Limited Counter: {count}</h2>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
    </div>
  );
}

function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => setTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);
  return (
    <div>
      <h2>Timer: {time} s</h2>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Pause</button>
      <button onClick={() => { setIsRunning(false); setTime(0); }}>Reset</button>
    </div>
  );
}

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ name: '', desc: '', due: '', priority: 'Low' });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('none');
  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  const addTask = () => {
    if (!form.name) return alert("Task name is required");
    setTasks(prev => [...prev, { ...form, id: Date.now() }]);
    setForm({ name: '', desc: '', due: '', priority: 'Low' });
  };
  const deleteTask = id => {
    if (window.confirm("Are you sure?")) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  };
  const editTask = id => {
    const task = tasks.find(t => t.id === id);
    const newName = prompt("Edit task name", task.name);
    if (newName) {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, name: newName } : t));
    }
  };
  const filteredTasks = tasks
    .filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'Low-High') return a.priority.localeCompare(b.priority);
      if (sortOrder === 'High-Low') return b.priority.localeCompare(a.priority);
      return 0;
    });
  return (
    <div>
      <h2>Task Manager</h2>
      <input placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      <div>
        <input name="name" placeholder="Task Name" value={form.name} onChange={handleChange} />
        <input name="desc" placeholder="Description" value={form.desc} onChange={handleChange} />
        <input name="due" type="date" value={form.due} onChange={handleChange} />
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </div>
      <select onChange={e => setSortOrder(e.target.value)}>
        <option value="none">No Sort</option>
        <option value="Low-High">Low → High</option>
        <option value="High-Low">High → Low</option>
      </select>
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <b>{task.name}</b> ({task.priority}) - {task.desc} - {task.due}
            <button onClick={() => editTask(task.id)}>Edit</button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Frontend Web Development Practical</h1>
      <LimitedCounter />
      <hr />
      <Timer />
      <hr />
      <TaskManager />
    </div>
  );
}

export default App;
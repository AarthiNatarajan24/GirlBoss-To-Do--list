import React, { useState, useEffect } from "react";
import TaskCard from "./components/TaskCard";
import { AnimatePresence } from "framer-motion";
import "./App.css";

const affirmations = [
  "You are doing amazing 💖",
  "Small steps still count 🌸",
  "You got this, girl ✨",
  "Progress over perfection 🌷",
  "Your dreams matter 💕",
];

const App = () => {
  const [filter, setFilter] = useState("all");
  

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("girlyTasks");
    return saved ? JSON.parse(saved) : [];

  });

  const [newTask, setNewTask] = useState("");
  const filteredTasks =
  filter === "all"
    ? tasks
    : filter === "completed"
    ? tasks.filter((t) => t.completed)
    : tasks.filter((t) => !t.completed);


  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("girlyTasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask.trim(),
        completed: false,
      },
    ]);

    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const toggleComplete = (id) => {
  setTasks(
    filteredTasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};

  const affirmation =
    affirmations[Math.floor(Math.random() * affirmations.length)];
  const doneCount = tasks.filter(t => t.completed).length;
const pendingCount = tasks.filter(t => !t.completed).length;
<p style={{ textAlign: "center", color: "#c77dff", fontWeight: "600" }}>
  💖 {doneCount} Done / {pendingCount} Pending
</p>

  return (
    <div className="app">
      <h1>🌸 GirlBoss To-Do 🌸</h1>

      <p style={{ textAlign: "center", color: "#ff5fa2" }}>
        {affirmation}
      </p>

      <div className="input-row">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a cute task ✨"
        />
        <button onClick={addTask}>Add</button>
      </div>
    <div className="filters">
  <button
    className={filter === "all" ? "active" : ""}
    onClick={() => setFilter("all")}
  >
    💕 All
  </button>

  <button
    className={filter === "completed" ? "active" : ""}
    onClick={() => setFilter("completed")}
  >
    ✅ Done
  </button>

  <button
    className={filter === "pending" ? "active" : ""}
    onClick={() => setFilter("pending")}
  >
    🌷 Pending
  </button>
</div>

      <AnimatePresence>
  {tasks.map((task) => (
    <TaskCard
      key={task.id}
      task={task}
      onDelete={() => deleteTask(task.id)}
      onToggle={() => toggleComplete(task.id)}
    />
  ))}
</AnimatePresence>

      <p style={{ textAlign: "center", fontSize: "12px", marginTop: "20px" }}>
        Made with 💖 by Aarthi
      </p>
    </div>
  );
};

export default App;

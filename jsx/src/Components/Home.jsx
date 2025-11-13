import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "./TaskContext";
import "./Style.css";

function Home() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [task, setTask] = useState("");
  const navigate = useNavigate();
  const handleAdd = () => {
    if (task.trim()) {
      const newTask = {
        id: Date.now(),
        text: task,
        done: false,
        deleted: false,
        date: new Date().toISOString().split("T")[0],
      };
      setTasks([...tasks, newTask]);
      setTask("");
    }
  };
  const handleToggleComplete = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };
  const handleDelete = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, deleted: true } : t)));
  };
  const visibleTasks = tasks.filter((t) => !t.deleted);
  return (
    <div className="home-container">
      <div className="nav-buttons">
        <button className="btn" onClick={() => navigate("/")}>Home</button>
        <button className="btn" onClick={() => navigate("/achieved")}>Achieved</button>
        <button className="btn" onClick={() => navigate("/pending")}>Pending</button>
        <button className="btn" onClick={() => navigate("/today")}>Today</button>
        <button className="btn" onClick={() => navigate("/deletehistory")}>Delete History</button>
      </div>
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="task-input"
        />
        <button onClick={handleAdd} className="add-btn">ADD TASK</button>
      </div>
      <div className="task-list">
        {visibleTasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          visibleTasks.map((t) => (
            <div
              key={t.id}
              className="task-item"
              style={{
                textDecoration: t.done ? "line-through" : "none",
                opacity: t.done ? 0.6 : 1,
              }}
            >
              <div>
                <strong>{t.text}</strong> <br />
                <small>{t.date}</small>
              </div>
              <div>
                <button className="btn" onClick={() => handleToggleComplete(t.id)}>
                  {t.done ? "Undo" : "Complete"}
                </button>
                <button className="btn" onClick={() => handleDelete(t.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;

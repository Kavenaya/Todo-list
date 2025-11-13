import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "./TaskContext";
import "./Style.css";

function Today() {
  const { tasks } = useContext(TaskContext);
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];
  const todayTasks = tasks.filter((t) => t.date === today && !t.deleted);

  return (
    <div className="page-container">
      <div className="nav-buttons">
        <button className="btn" onClick={() => navigate("/")}>Home</button>
        <button className="btn" onClick={() => navigate("/achieved")}>Achieved</button>
        <button className="btn" onClick={() => navigate("/pending")}>Pending</button>
        <button className="btn" onClick={() => navigate("/deletehistory")}>Delete History</button>
      </div>
      <h2>Today's Tasks</h2>
      {todayTasks.length === 0 ? (
        <p>No tasks for today.</p>
      ) : (
        todayTasks.map((t) => (
          <div key={t.id} className="task-item">
            <strong>{t.text}</strong><br />
            <small>{t.date}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default Today;

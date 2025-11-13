import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "./TaskContext";
import "./Style.css";

function Achieved() {
  const { tasks } = useContext(TaskContext);
  const navigate = useNavigate();
  const completed = tasks.filter((t) => t.done && !t.deleted);

  return (
    <div className="page-container">
      <div className="nav-buttons">
        <button className="btn" onClick={() => navigate("/")}>Home</button>
        <button className="btn" onClick={() => navigate("/pending")}>Pending</button>
        <button className="btn" onClick={() => navigate("/today")}>Today</button>
        <button className="btn" onClick={() => navigate("/deletehistory")}>Delete History</button>
      </div>
      <h2>Completed Tasks</h2>
      {completed.length === 0 ? (
        <p>No completed tasks.</p>
      ) : (
        completed.map((t) => (
          <div key={t.id} className="task-item">
            <strong>{t.text}</strong><br />
            <small>{t.date}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default Achieved;

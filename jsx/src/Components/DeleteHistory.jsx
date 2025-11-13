import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "./TaskContext";
import "./Style.css";

function DeleteHistory() {
  const { tasks } = useContext(TaskContext);
  const navigate = useNavigate();
  const deleted = tasks.filter((t) => t.deleted);
  
  return (
    <div className="page-container">
      <div className="nav-buttons">
        <button className="btn" onClick={() => navigate("/")}>Home</button>
        <button className="btn" onClick={() => navigate("/achieved")}>Achieved</button>
        <button className="btn" onClick={() => navigate("/pending")}>Pending</button>
        <button className="btn" onClick={() => navigate("/today")}>Today</button>
      </div>
      <h2>Deleted Tasks</h2>
      {deleted.length === 0 ? (
        <p>No deleted tasks.</p>
      ) : (
        deleted.map((t) => (
          <div key={t.id} className="task-item">
            <strong>{t.text}</strong><br />
            <small>{t.date}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default DeleteHistory;

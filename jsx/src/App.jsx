import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Achieved from "./Components/Achieved";
import Pending from "./Components/Pending";
import Today from "./Components/Today";
import DeleteHistory from "./Components/DeleteHistory";
import Login from "./Components/Login";
import { TaskProvider } from "./Components/TaskContext";

function App() {
  return (
    <TaskProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/achieved" element={<Achieved />} />
          <Route path="/pending" element={<Pending />} />
          <Route path="/today" element={<Today />} />
          <Route path="/deletehistory" element={<DeleteHistory />} />
        </Routes>
      </Router>
    </TaskProvider>
  );
}

export default App;

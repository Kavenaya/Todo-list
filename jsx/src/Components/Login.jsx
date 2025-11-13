import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const letters = password.replace(/[^a-zA-Z]/g, "").length;
    const numbers = password.replace(/[^0-9]/g, "").length;
    return letters >= 4 && numbers >= 4;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.length < 8) {
      alert("Username must contain at least 8 characters.");
      return;
    }
    if (!validatePassword(password)) {
      alert("Password must contain at least 4 letters and 4 numbers.");
      return;
    }
    localStorage.setItem("loggedIn", "true");
    navigate("/home");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  );
}

export default Login;

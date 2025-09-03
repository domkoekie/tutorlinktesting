import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple validation (replace with real auth logic)
    if (email === "user@example.com" && password === "password") {
      navigate("/dashboard"); // redirect to dashboard on success
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h3>Sign In</h3>

      <div className="form-group mb-3">
        <label>Email address</label>
        <input
          type="email"
          className="form-control"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="form-group mb-3">
        <label>Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="d-grid mb-3">
        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </div>

      <p className="forgot-password text-right">
        Don't have an account? <a href="/sign-up">Sign Up</a>
      </p>
    </form>
  );
}

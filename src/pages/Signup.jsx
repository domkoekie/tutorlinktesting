// SignUp.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();

    // Simple validation (replace with real signup logic)
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (name && email && password) {
      alert("Account created successfully!");
      navigate("/"); // redirect to login after signup
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <form onSubmit={handleSignUp}>
      <h3>Sign Up</h3>

      <div className="form-group mb-3">
        <label>Full Name</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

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

      <div className="form-group mb-3">
        <label>Confirm Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
      </div>

      <div className="d-grid mb-3">
        <button type="submit" className="btn btn-primary">
          Sign Up
        </button>
      </div>

      <p className="text-right">
        Already have an account? <a href="/">Login</a>
      </p>
    </form>
  );
}

// Dashboard.js
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Option 1: Simple link */}
      <Link to="/profile">Go to Profile</Link>

      {/* Option 2: Navigate programmatically */}
      <button onClick={() => navigate("/")}>Logout</button>
    </div>
  );
}

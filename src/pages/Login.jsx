import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // normally you'd check credentials here
    navigate("/dashboard");
  };

  return (
    <div>
      <h1>Login Page :P</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

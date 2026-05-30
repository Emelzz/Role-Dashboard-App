import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Role } from "../types/user";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<Role>("Viewer");

  const { login } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) return;

    login({
      username,
      role,
    });

    navigate("/dashboard");
  };

  return (
    <div className="page-center">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Welcome to OrbitDesk</h1>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>

        <button type="submit">Enter Dashboard</button>
      </form>
    </div>
  );
};

export default Login;

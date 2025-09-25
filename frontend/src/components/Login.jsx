import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
  const res = await axios.post("http://127.0.0.1:5000/api/auth/login", { email, password });
      if (res.data.message === "Login successful") {
        localStorage.setItem("loggedIn", "true");
        if (res.data.student && res.data.student.fullName) {
          localStorage.setItem("studentName", res.data.student.fullName);
        }
        navigate("/dashboard");
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #e0ba0fff 0%, #1469e0ff 100%)"
    }}>
      <form
        onSubmit={handleLogin}
        style={{
          background: "#dfe08fff",
          padding: "40px 32px",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          minWidth: 350
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 24, color: "#2d3a4b" }}>Login</h2>
        <div style={{ marginBottom: "18px" }}>
          <label style={{ display: "block", marginBottom: 6, color: "#2d3a4b", fontWeight: 500 }}>Email</label>
          <input
            style={{
              padding: "10px 12px",
              width: "94%",
              border: "1px solid #dfe08fff",
              borderRadius: 6,
              fontSize: 16
            }}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: "18px" }}>
          <label style={{ display: "block", marginBottom: 6, color: "#2d3a4b", fontWeight: 500 }}>Password</label>
          <input
            style={{
              padding: "10px 12px",
              width: "94%",
              border: "1px solid #dfe08fff",
              borderRadius: 6,
              fontSize: 16
            }}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px 0",
            background: "#4f8cff",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 18,
            cursor: "pointer",
            marginTop: 10
          }}
        >
          Login
        </button>
        <p style={{ marginTop: 18, textAlign: "center" }}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
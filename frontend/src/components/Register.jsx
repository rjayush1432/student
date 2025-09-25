import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    studentId: "",
    department: "",
    course: "",
    dob: "",
    gender: "",
    phone: "",
    address: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
  await axios.post("http://127.0.0.1:5000/api/auth/register", formData);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #d89a13ff 0%, #196addff 100%)"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#dfe08fff",
          padding: "20px 32px",
          borderRadius: "78px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          minWidth: 341
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 24, color: "#2d3a4b" }}>Register</h2>
        {Object.keys(formData).map((key) => (
          <div key={key} style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: 6, color: "#2d3a4b", fontWeight: 500, textTransform: "capitalize" }}>{key}</label>
            <input
              style={{
                padding: "10px 12px",
                width: "91%",
                border: "1px solid #bfc9d9",
                borderRadius: 6,
                fontSize: 16
              }}
              type={key === "password" ? "password" : "text"}
              name={key}
              value={formData[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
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
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
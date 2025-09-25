import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  const [studentName, setStudentName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem("studentName");
    if (name) setStudentName(name);
    else setStudentName("");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("studentName");
    navigate("/login");
  };

  // Hardcoded enrolled courses for demo
  const courses = [
    { title: "Object Oriented Programming" },
    { title: "Fundamentals of Database Systems" }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#fcfcfd" }}>
      <Sidebar onLogout={handleLogout} />
      <div style={{ flex: 1, padding: "32px 48px 0 48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ color: "#888", fontSize: 16, marginBottom: 8 }}>
            {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="avatar" style={{ width: 60, height: 60, borderRadius: "50%", marginBottom: 4 }} />
            <span style={{ fontWeight: 500, color: "#222", fontSize: 16 }}>{studentName}</span>
          </div>
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 700, margin: "16px 0 0 0", color: "#222" }}>
          Welcome back, {studentName}!
        </h1>
        <div style={{ fontSize: 16, color: "#222", margin: "8px 0 32px 0" }}>
          Always stay updated in your student portal!
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 700, margin: "32px 0 18px 0", color: "#222" }}>Enrolled Courses</h2>
        <div style={{ display: "flex", gap: 24 }}>
          {courses.map((course, idx) => (
            <div key={idx} style={{
              background: "#fff",
              borderRadius: 12,
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              padding: 28,
              minWidth: 340,
              marginBottom: 24
            }}>
              <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 16 }}>{course.title}</div>
              <button style={{ padding: "6px 18px", borderRadius: 4, border: "1px solid #bbb", background: "#f7f7f7", cursor: "pointer" }}>View</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
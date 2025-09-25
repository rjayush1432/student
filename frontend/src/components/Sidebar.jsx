import React from "react";

const sidebarLinks = [
  "Dashboard",
  "Payment Info",
  "Registration",
  "Courses",
  "Drop Semester",
  "Result",
  "Notice",
  "Schedule",
  "Logout"
];

export default function Sidebar({ onLogout }) {
  return (
    <div style={{
      width: 270,
      background: "#f59c13",
      minHeight: "100vh",
      padding: "32px 18px 0 18px",
      color: "#fff",
      fontFamily: 'Segoe UI',
      fontWeight: 500
    }}>
      <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 32, color: "#fff" }}>
        Student Portal
      </div>
      <nav>
        {sidebarLinks.map((link, idx) => (
          <div
            key={link}
            style={{
              margin: "18px 0",
              fontWeight: link === "Logout" ? 700 : 500,
              color: link === "Logout" ? "#fff" : "#fff",
              cursor: link === "Logout" ? "pointer" : "default"
            }}
            onClick={link === "Logout" ? onLogout : undefined}
          >
            {link}
          </div>
        ))}
      </nav>
    </div>
  );
}

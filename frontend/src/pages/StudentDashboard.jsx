
import React from "react";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      fontFamily: "Arial, sans-serif"
    }}>

      {/* Navbar */}
      <header style={{
        background: "#1e40af",
        color: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}>

        <h2>Online Course Management</h2>

        <button
          onClick={handleLogout}
          style={{
            padding: "10px 22px",
            background: "white",
            color: "#1e40af",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Logout
        </button>

      </header>

      {/* Dashboard Content */}
      <main style={{ padding: "40px" }}>

        <h1>
          Welcome, {user?.name || "Student"}!
        </h1>

        <p style={{
          color: "#64748b",
          marginTop: "10px"
        }}>
          Welcome to your Student Dashboard.
          Start your learning journey today!
        </p>

        {/* Dashboard Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "25px",
          marginTop: "35px"
        }}>

          <div style={cardStyle}>
            <h3>My Courses</h3>
            <p>View your enrolled courses.</p>
          </div>

          <div style={cardStyle}>
            <h3>Available Courses</h3>
            <p>Explore and learn new courses.</p>
          </div>

          <div style={cardStyle}>
            <h3>My Profile</h3>
            <p>View your account information.</p>
          </div>

        </div>

      </main>

    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 3px 12px rgba(0,0,0,0.08)"
};

export default StudentDashboard;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8081/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email,
            password: password
          })
        }
      );

      const responseText = await response.text();

      let data = {};

      if (responseText) {
        data = JSON.parse(responseText);
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password!"
        );
      }

      if (!data.token) {
        throw new Error(
          "JWT token not received from backend!"
        );
      }

      // Save token
      localStorage.setItem("token", data.token);

      // Save user information
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: data.name,
          email: data.email,
          role: data.role
        })
      );

      setMessage("Login successful! Welcome " + data.name);

      // Role-based dashboard redirect
      setTimeout(() => {
        if (data.role === "ADMIN") {
          navigate("/admin/dashboard");
        } else if (data.role === "STUDENT") {
          navigate("/student/dashboard");
        } else {
          setError("Invalid user role!");
        }
      }, 1000);

    } catch (err) {
      console.error("Login Error:", err);
      setError(err.message || "Login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <div className="auth-header">
          <div className="auth-logo">OC</div>
          <h2>Welcome Back!</h2>
          <p>Login to continue learning</p>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          {message && (
            <p style={{ color: "green" }}>{message}</p>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register"> Register Now</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;

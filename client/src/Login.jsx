
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-hero">
        <div className="login-brand">
          <div className="login-brand-icon">∞</div>
          <div>
            <h2>ParallelWorld</h2>
            <span>Simulate · Decide · Explore</span>
          </div>
        </div>

        <div className="login-hero-content">
          <span className="login-tag">WELCOME BACK</span>
          <h1>
            Every choice
            <br />
            opens a new path.
          </h1>
          <p>
            Continue exploring different possibilities,
            compare decisions and discover alternative outcomes.
          </p>

          <div className="login-highlight">
            <span>✦ YOUR JOURNEY CONTINUES</span>
            <h3>Imagine. Explore. Compare.</h3>
          </div>
        </div>

        <div className="login-hero-footer">
          One world. Multiple possibilities.
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-card">
          <div className="login-icon">✦</div>

          <span className="login-form-label">YOUR ACCOUNT</span>
          <h1>Welcome Back</h1>
          <p className="login-subtitle">
            Sign in to continue your ParallelWorld experience.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Signing In..." : "Sign In →"}
            </button>
          </form>

          {message && (
            <p className="login-message">{message}</p>
          )}

          <div className="login-register-link">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

          <div className="login-footer">
            © 2026 ParallelWorld
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;

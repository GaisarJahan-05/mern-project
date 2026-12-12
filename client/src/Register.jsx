
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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
      await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      setMessage("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <section className="register-hero">
        <div className="register-brand">
          <div className="register-brand-icon">∞</div>
          <div>
            <h2>ParallelWorld</h2>
            <span>Simulate · Decide · Explore</span>
          </div>
        </div>

        <div className="register-hero-content">
          <span className="register-tag">
            EXPLORE NEW POSSIBILITIES
          </span>

          <h1>
            Step into
            <br />
            ParallelWorld
          </h1>

          <p>
            Experience different possibilities through
            interactive scenarios and strategic decisions.
          </p>

          <div className="register-features">
            <div>
              <span>01</span>
              <p>Explore Complex Scenarios</p>
            </div>

            <div>
              <span>02</span>
              <p>Make Strategic Decisions</p>
            </div>

            <div>
              <span>03</span>
              <p>Discover Different Outcomes</p>
            </div>
          </div>
        </div>

        <div className="register-hero-footer">
          Every decision creates a new possibility.
        </div>
      </section>

      <section className="register-form-section">
        <div className="register-card">

          <div className="register-icon">✦</div>

          <span className="register-form-label">
            GET STARTED
          </span>

          <h1>Create Account</h1>

          <p className="register-subtitle">
            Join ParallelWorld and begin your journey.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />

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
              placeholder="Create a password (min. 8 characters)"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          {message && (
            <p className="register-message">{message}</p>
          )}

          <div className="register-login-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

          <div className="register-footer">
            © 2026 ParallelWorld
          </div>

        </div>
      </section>

    </div>
  );
}

export default Register;

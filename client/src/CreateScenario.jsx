
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CreateScenario.css";

function CreateScenario() {
  const navigate = useNavigate();

  const [scenario, setScenario] = useState({
    title: "",
    category: "Personal",
    description: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setScenario({
      ...scenario,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "http://localhost:5000/api/scenarios",
        scenario,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Scenario created successfully!");

      console.log("Created Scenario:", response.data.scenario);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to create scenario."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">

      <div className="create-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>

        <span>CREATE NEW SCENARIO</span>
      </div>

      <div className="create-container">

        <div className="create-heading">
          <span>SCENARIO BUILDER</span>
          <h1>Create Your Scenario</h1>
          <p>
            Describe a situation and explore different
            possible decisions.
          </p>
        </div>

        <div className="create-card">

          <form onSubmit={handleSubmit}>

            <label>Scenario Title</label>

            <input
              type="text"
              name="title"
              placeholder="Enter scenario title"
              value={scenario.title}
              onChange={handleChange}
              required
            />

            <label>Category</label>

            <select
              name="category"
              value={scenario.category}
              onChange={handleChange}
              required
            >
              <option value="Personal">Personal</option>
              <option value="Education">Education</option>
              <option value="Career">Career</option>
              <option value="Business">Business</option>
              <option value="Technology">Technology</option>
              <option value="Other">Other</option>
            </select>

            <label>Scenario Description</label>

            <textarea
              name="description"
              placeholder="Explain your hypothetical situation..."
              value={scenario.description}
              onChange={handleChange}
              rows="5"
              required
            />

            {message && (
              <p className="create-message">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Saving..." : "Create Scenario →"}
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default CreateScenario;


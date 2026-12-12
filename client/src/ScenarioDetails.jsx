
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ScenarioDetails.css";

function ScenarioDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [scenario, setScenario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: "",
    category: "",
    description: ""
  });

  const [decisionForm, setDecisionForm] = useState({
    title: "",
    description: "",
    benefit: "",
    risk: ""
  });

  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  // FETCH SCENARIO
  const fetchScenario = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/scenarios/${id}`,
        config
      );

      const data = response.data.scenario;

      setScenario(data);

      setEditForm({
        title: data.title,
        category: data.category,
        description: data.description
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to load scenario"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScenario();
  }, [id]);

  // EDIT FORM INPUT
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE SCENARIO
  const handleUpdateScenario = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const response = await axios.put(
        `http://localhost:5000/api/scenarios/${id}`,
        editForm,
        config
      );

      setScenario(response.data.scenario);
      setEditing(false);
      setMessage("Scenario updated successfully!");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to update scenario"
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE SCENARIO
  const handleDeleteScenario = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this scenario?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/scenarios/${id}`,
        config
      );

      navigate("/dashboard");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to delete scenario"
      );
    }
  };

  // DECISION FORM INPUT
  const handleDecisionChange = (e) => {
    setDecisionForm({
      ...decisionForm,
      [e.target.name]: e.target.value
    });
  };

  // ADD DECISION
  const handleAddDecision = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const updatedDecisions = [
        ...(scenario.decisions || []),
        {
          title: decisionForm.title,
          description: decisionForm.description,
          benefit: Number(decisionForm.benefit),
          risk: Number(decisionForm.risk)
        }
      ];

      const response = await axios.put(
        `http://localhost:5000/api/scenarios/${id}`,
        {
          decisions: updatedDecisions
        },
        config
      );

      setScenario(response.data.scenario);

      setDecisionForm({
        title: "",
        description: "",
        benefit: "",
        risk: ""
      });

      setMessage("Decision added successfully!");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to add decision"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="scenario-details-page">
        <h2>Loading scenario...</h2>
      </div>
    );
  }

  if (!scenario) {
    return (
      <div className="scenario-details-page">
        <h2>{message || "Scenario not found"}</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="scenario-details-page">

      <header className="details-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <span>PARALLELWORLD / SCENARIO</span>
      </header>

      <main className="details-container">

        <section className="details-intro">
          <span>SCENARIO OVERVIEW</span>
          <h1>{scenario.title}</h1>
          <p>{scenario.description}</p>
          <small>Category: {scenario.category}</small>

          <div className="scenario-actions">
            <button onClick={() => setEditing(!editing)}>
              {editing ? "Cancel Edit" : "Edit Scenario"}
            </button>

            <button
              className="delete-scenario-button"
              onClick={handleDeleteScenario}
            >
              Delete Scenario
            </button>
          </div>
        </section>

        {editing && (
          <section className="edit-scenario-section">
            <h2>Edit Scenario Details</h2>

            <form onSubmit={handleUpdateScenario}>
              <label>Scenario Title</label>
              <input
                type="text"
                name="title"
                value={editForm.title}
                onChange={handleEditChange}
                required
              />

              <label>Category</label>
              <input
                type="text"
                name="category"
                value={editForm.category}
                onChange={handleEditChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={editForm.description}
                onChange={handleEditChange}
                required
              />

              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </section>
        )}

        <section className="decisions-section">
          <div className="decisions-heading">
            <div>
              <span>AVAILABLE OPTIONS</span>
              <h2>Decision Paths</h2>
            </div>

            <span>
              {scenario.decisions?.length || 0} Paths
            </span>
          </div>

          {scenario.decisions?.length > 0 ? (
            scenario.decisions.map((item, index) => (
              <div className="decision-card" key={item._id || index}>
                <div className="decision-number">
                  {index + 1}
                </div>

                <div className="decision-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="decision-values">
                    <span>Benefit: {item.benefit}/10</span>
                    <span>Risk: {item.risk}/10</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-decisions">
              <h3>No Decision Paths Yet</h3>
              <p>Add your first decision path below.</p>
            </div>
          )}
        </section>

        <section className="add-decision-section">
          <span>CREATE ALTERNATIVE</span>
          <h2>Add Decision Path</h2>

          <form onSubmit={handleAddDecision}>
            <label>Decision Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter decision title"
              value={decisionForm.title}
              onChange={handleDecisionChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe this decision path"
              value={decisionForm.description}
              onChange={handleDecisionChange}
              required
            />

            <div className="decision-input-row">
              <div>
                <label>Benefit (1-10)</label>
                <input
                  type="number"
                  name="benefit"
                  min="1"
                  max="10"
                  value={decisionForm.benefit}
                  onChange={handleDecisionChange}
                  required
                />
              </div>

              <div>
                <label>Risk (1-10)</label>
                <input
                  type="number"
                  name="risk"
                  min="1"
                  max="10"
                  value={decisionForm.risk}
                  onChange={handleDecisionChange}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={saving}>
              {saving ? "Adding..." : "Add Decision Path"}
            </button>
          </form>
        </section>

        <button
          className="run-simulation-button"
          onClick={() => navigate(`/simulation/${id}`)}
          disabled={!scenario.decisions?.length}
        >
          Run Simulation →
        </button>

        {message && (
          <p className="scenario-message">{message}</p>
        )}

      </main>
    </div>
  );
}

export default ScenarioDetails;


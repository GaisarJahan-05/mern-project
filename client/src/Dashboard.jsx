
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchScenarios();
  }, []);

  const fetchScenarios = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/scenarios",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setScenarios(response.data.scenarios || []);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to load scenarios."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalDecisions = scenarios.reduce(
    (total, scenario) =>
      total + (scenario.decisions?.length || 0),
    0
  );

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-title">
          <h2>ParallelWorld</h2>
          <p>Scenario Simulator</p>
        </div>

        <nav>
          <button
            className="active"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/create-scenario")}
          >
            Create Scenario
          </button>

          <button
            onClick={() => navigate("/history")}
          >
            Simulation History
          </button>
        </nav>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <span className="header-label">
              WORKSPACE OVERVIEW
            </span>

            <h1>Dashboard</h1>
          </div>

          <div className="user-profile">
            <div className="user-avatar">
              {(user.name || "U").charAt(0).toUpperCase()}
            </div>

            <span>{user.name || "User"}</span>
          </div>
        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-banner">
          <div>
            <span>WELCOME BACK</span>

            <h2>
              Hello, {user.name || "User"}!
            </h2>

            <p>
              Explore different possibilities.
              Create scenarios and compare alternative decisions.
            </p>
          </div>

          <button
            onClick={() => navigate("/create-scenario")}
          >
            + Create New Scenario
          </button>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <span>Total Scenarios</span>
            <h2>{scenarios.length}</h2>
            <p>Saved in MongoDB</p>
          </div>

          <div className="stat-card">
            <span>Decision Paths</span>
            <h2>{totalDecisions}</h2>
            <p>Across all scenarios</p>
          </div>

          <div className="stat-card">
            <span>Simulation Runs</span>
            <h2>0</h2>
            <p>Completed simulations</p>
          </div>

        </section>

        {/* SCENARIO LIST */}
        <section className="recent-section">

          <div className="recent-heading">
            <div>
              <span>YOUR WORKSPACE</span>
              <h2>Your Scenarios</h2>
            </div>

            <button
              onClick={() => navigate("/create-scenario")}
            >
              + New Scenario
            </button>
          </div>

          {loading ? (
            <div className="empty-state">
              Loading scenarios...
            </div>
          ) : message ? (
            <div className="empty-state">
              {message}
              <button onClick={fetchScenarios}>
                Try Again
              </button>
            </div>
          ) : scenarios.length === 0 ? (
            <div className="empty-state">
              <h3>No scenarios created yet</h3>

              <p>
                Create your first scenario to get started.
              </p>

              <button
                onClick={() => navigate("/create-scenario")}
              >
                Create Your First Scenario
              </button>
            </div>
          ) : (
            <div className="scenario-list">

              {scenarios.map((scenario) => (
                <div
                  className="scenario-item"
                  key={scenario._id}
                >

                  <div className="scenario-category">
                    {scenario.category}
                  </div>

                  <div className="scenario-info">
                    <h3>{scenario.title}</h3>

                    <p>{scenario.description}</p>

                    <small>
                      Created:{" "}
                      {new Date(
                        scenario.createdAt
                      ).toLocaleDateString()}
                    </small>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/scenario/${scenario._id}`)
                    }
                  >
                    View Scenario →
                  </button>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default Dashboard;

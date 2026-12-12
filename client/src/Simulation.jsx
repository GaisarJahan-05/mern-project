
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Simulation.css";

function Simulation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [scenario, setScenario] = useState(null);
  const [simulation, setSimulation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch scenario from MongoDB
  useEffect(() => {
    const fetchScenario = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `http://localhost:5000/api/scenarios/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setScenario(response.data.scenario);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          "Unable to load scenario."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchScenario();
  }, [id]);

  // Run and save simulation
  const handleRunSimulation = async () => {
    try {
      setRunning(true);
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await axios.post(
        `http://localhost:5000/api/simulations/run/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSimulation(response.data.simulation);
      setMessage("Simulation completed and saved successfully!");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to run simulation."
      );
    } finally {
      setRunning(false);
    }
  };

  if (loading) {
    return (
      <div className="simulation-page">
        <h2>Loading scenario...</h2>
      </div>
    );
  }

  if (!scenario) {
    return (
      <div className="simulation-page">
        <h2>{message || "Scenario not found"}</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const results = simulation?.results || [];
  const bestDecision = results[0];

  return (
    <div className="simulation-page">

      <header className="simulation-header">
        <button onClick={() => navigate(`/scenario/${id}`)}>
          ← Back to Scenario
        </button>
        <span>PARALLELWORLD / SIMULATION</span>
      </header>

      <main className="simulation-container">

        <section className="simulation-intro">
          <span>RULE-BASED ANALYSIS</span>
          <h1>Simulation Results</h1>
          <p>
            Scenario: <strong>{scenario.title}</strong>
          </p>
          <small>
            Scores are illustrative comparisons based on
            the benefit and risk values you entered.
          </small>
        </section>

        <section className="formula-card">
          <h2>Scoring Method</h2>
          <p>
            Score = (Benefit × 10) + ((10 − Risk) × 5)
          </p>
          <small>
            Higher scores indicate a more favourable
            combination of the entered values.
            This is not a real-world prediction.
          </small>
        </section>

        <section className="results-section">
          <div className="results-heading">
            <div>
              <span>COMPARISON</span>
              <h2>Alternative Outcomes</h2>
            </div>
            <span>
              {results.length} Paths Analysed
            </span>
          </div>

          {!simulation ? (
            <div className="empty-simulation">
              <h2>Ready to Run Simulation?</h2>
              <p>
                Run the analysis to calculate and save
                your decision path scores.
              </p>

              <button
                onClick={handleRunSimulation}
                disabled={running}
              >
                {running
                  ? "Running Simulation..."
                  : "Run Simulation →"}
              </button>
            </div>
          ) : results.length === 0 ? (
            <div className="empty-simulation">
              <h2>No decision paths available</h2>
              <button
                onClick={() => navigate(`/scenario/${id}`)}
              >
                Add Decision Paths
              </button>
            </div>
          ) : (
            <>
              {results.map((item) => (
                <div
                  className="result-card"
                  key={item.decisionId || item.rank}
                >
                  <div className="result-rank">
                    {item.rank}
                  </div>

                  <div className="result-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className="result-metrics">
                      <span>
                        Benefit: {item.benefit}/10
                      </span>
                      <span>
                        Risk: {item.risk}/10
                      </span>
                      <strong>
                        Score: {item.score}/150
                      </strong>
                    </div>

                    <div className="score-track">
                      <div
                        className="score-fill"
                        style={{
                          width: `${(item.score / 150) * 100}%`
                        }}
                      />
                    </div>
                  </div>

                  {item.rank === 1 && (
                    <span className="best-label">
                      Highest Score
                    </span>
                  )}
                </div>
              ))}

              <section className="recommendation-card">
                <span>TOP SCORING OPTION</span>

                <h2>
                  {bestDecision?.title}
                </h2>

                <p>
                  This decision has the highest illustrative
                  score among the alternatives entered.
                </p>

                <strong>
                  {bestDecision?.score} / 150
                </strong>
              </section>

              <button
                className="run-simulation-button"
                onClick={handleRunSimulation}
                disabled={running}
              >
                {running
                  ? "Running..."
                  : "Run Again →"}
              </button>

              <button
                className="run-simulation-button"
                onClick={() => navigate("/history")}
              >
                View Simulation History
              </button>
            </>
          )}
        </section>

        {message && (
          <p className="simulation-message">
            {message}
          </p>
        )}

      </main>
    </div>
  );
}

export default Simulation;


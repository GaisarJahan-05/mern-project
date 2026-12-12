
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./SimulationResult.css";

function SimulationResult() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [simulation, setSimulation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `http://localhost:5000/api/simulations/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSimulation(response.data.simulation);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          "Unable to load simulation result."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id]);

  if (loading) {
    return (
      <div className="simulation-result-page">
        <h2>Loading Result...</h2>
      </div>
    );
  }

  if (!simulation) {
    return (
      <div className="simulation-result-page">
        <h2>{message || "Result not found"}</h2>
        <button onClick={() => navigate("/history")}>
          Back to History
        </button>
      </div>
    );
  }

  return (
    <div className="simulation-result-page">
      <header className="result-header">
        <button onClick={() => navigate("/history")}>
          ← Back to History
        </button>
        <span>PARALLELWORLD / RESULT</span>
      </header>

      <main className="result-container">
        <section className="result-intro">
          <span>SIMULATION REPORT</span>
          <h1>Simulation Result</h1>
          <p>
            Scenario: <strong>{simulation.scenarioTitle}</strong>
          </p>
          <small>
            Created on:{" "}
            {new Date(simulation.createdAt).toLocaleString()}
          </small>
        </section>

        <section className="result-summary">
          <span>HIGHEST SCORING OPTION</span>
          <h2>{simulation.highestScoringDecision}</h2>
          <strong>{simulation.highestScore} / 150</strong>
        </section>

        <section className="result-details">
          <div className="result-details-heading">
            <span>COMPARISON REPORT</span>
            <h2>Decision Path Analysis</h2>
          </div>

          {simulation.results?.map((item) => (
            <div
              className="saved-result-card"
              key={item.decisionId || item.rank}
            >
              <div className="saved-result-rank">
                {item.rank}
              </div>

              <div className="saved-result-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="saved-result-metrics">
                  <span>Benefit: {item.benefit}/10</span>
                  <span>Risk: {item.risk}/10</span>
                  <strong>Score: {item.score}/150</strong>
                </div>

                <div className="saved-score-track">
                  <div
                    className="saved-score-fill"
                    style={{
                      width: `${(item.score / 150) * 100}%`
                    }}
                  />
                </div>
              </div>

              {item.rank === 1 && (
                <span className="saved-best-label">
                  Highest Score
                </span>
              )}
            </div>
          ))}
        </section>

        <button
          className="result-back-button"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
        </button>
      </main>
    </div>
  );
}

export default SimulationResult;

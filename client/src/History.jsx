
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./History.css";

function History() {
  const navigate = useNavigate();

  const [simulations, setSimulations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/simulations/history",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSimulations(response.data.simulations || []);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to load simulation history."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="history-page">

      <header className="history-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <span>PARALLELWORLD / HISTORY</span>
      </header>

      <main className="history-container">

        <section className="history-intro">
          <span>YOUR ACTIVITY</span>
          <h1>Simulation History</h1>
          <p>
            Review your previously completed
            simulation results.
          </p>
        </section>

        <section className="history-summary">
          <div className="history-stat-card">
            <span>Total Simulations</span>
            <h2>{simulations.length}</h2>
          </div>
        </section>

        <section className="history-list-section">

          <div className="history-title">
            <div>
              <span>PAST ANALYSIS</span>
              <h2>Completed Simulations</h2>
            </div>
          </div>

          {loading ? (
            <div className="history-empty">
              Loading simulation history...
            </div>
          ) : message ? (
            <div className="history-empty">
              <p>{message}</p>
              <button onClick={fetchHistory}>
                Try Again
              </button>
            </div>
          ) : simulations.length === 0 ? (
            <div className="history-empty">
              <h3>No simulation history yet</h3>
              <p>
                Complete your first simulation
                to see its results here.
              </p>
              <button onClick={() => navigate("/dashboard")}>
                Go to Dashboard
              </button>
            </div>
          ) : (
            <div className="history-list">

              {simulations.map((item) => (
                <div
                  className="history-card"
                  key={item._id}
                >
                  <div className="history-card-info">
                    <span className="history-category">
                      SIMULATION
                    </span>

                    <h3>{item.scenarioTitle}</h3>

                    <p>
                      Highest scoring option:{" "}
                      <strong>
                        {item.highestScoringDecision}
                      </strong>
                    </p>

                    <small>
                      Completed:{" "}
                      {new Date(item.createdAt).toLocaleString()}
                    </small>
                  </div>

                  <div className="history-score">
                    <span>Highest Score</span>
                    <h2>{item.highestScore}/150</h2>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/simulation-result/${item._id}`)
                    }
                  >
                    View Result →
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

export default History;


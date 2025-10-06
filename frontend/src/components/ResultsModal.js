import React from "react";
import "./ResultsModal.css";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationCircle,
  FaTimes,
} from "react-icons/fa";

function ResultsModal({ results, onClose }) {
  if (!results || !results.results) return null;

  const { results: emailResults } = results;
  const successCount = emailResults.filter(
    (r) => r.status === "success"
  ).length;
  const failedCount = emailResults.filter((r) => r.status === "failed").length;
  const skippedCount = emailResults.filter(
    (r) => r.status === "skipped"
  ).length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Email Results</h2>
          <button onClick={onClose} className="btn-close">
            <FaTimes />
          </button>
        </div>

        <div className="modal-stats">
          <div className="stat-card stat-success">
            <FaCheckCircle className="stat-icon" />
            <div>
              <div className="stat-number">{successCount}</div>
              <div className="stat-label">Sent Successfully</div>
            </div>
          </div>

          {skippedCount > 0 && (
            <div className="stat-card stat-warning">
              <FaExclamationCircle className="stat-icon" />
              <div>
                <div className="stat-number">{skippedCount}</div>
                <div className="stat-label">Skipped</div>
              </div>
            </div>
          )}

          {failedCount > 0 && (
            <div className="stat-card stat-error">
              <FaTimesCircle className="stat-icon" />
              <div>
                <div className="stat-number">{failedCount}</div>
                <div className="stat-label">Failed</div>
              </div>
            </div>
          )}
        </div>

        <div className="results-list">
          {emailResults.map((result, index) => (
            <div key={index} className={`result-item result-${result.status}`}>
              <div className="result-icon">
                {result.status === "success" && <FaCheckCircle />}
                {result.status === "skipped" && <FaExclamationCircle />}
                {result.status === "failed" && <FaTimesCircle />}
              </div>
              <div className="result-details">
                <div className="result-username">@{result.username}</div>
                <div className="result-email">
                  {result.email || "No email available"}
                </div>
                {result.reason && (
                  <div className="result-reason">{result.reason}</div>
                )}
                {result.error && (
                  <div className="result-error">{result.error}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultsModal;

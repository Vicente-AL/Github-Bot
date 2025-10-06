import React from "react";
import "./RecipientsList.css";
import {
  FaTrash,
  FaEnvelope,
  FaTimesCircle,
  FaCheckCircle,
} from "react-icons/fa";

function RecipientsList({ recipients, onRemove, onClearAll }) {
  if (recipients.length === 0) {
    return null;
  }

  const withEmail = recipients.filter((r) => r.email).length;
  const withoutEmail = recipients.length - withEmail;

  return (
    <div className="recipients-section">
      <div className="recipients-header">
        <h2 className="section-title">Recipients ({recipients.length})</h2>
        <div className="recipients-stats">
          <span className="stat stat-success">
            <FaCheckCircle /> {withEmail} with email
          </span>
          {withoutEmail > 0 && (
            <span className="stat stat-warning">
              <FaTimesCircle /> {withoutEmail} without email
            </span>
          )}
        </div>
        <button onClick={onClearAll} className="btn btn-danger btn-small">
          Clear All
        </button>
      </div>

      <div className="recipients-grid">
        {recipients.map((recipient) => (
          <div key={recipient.username} className="recipient-card">
            <div className="recipient-info">
              <img
                src={recipient.avatar}
                alt={recipient.username}
                className="recipient-avatar"
              />
              <div className="recipient-details">
                <h3 className="recipient-name">
                  {recipient.name || recipient.username}
                </h3>
                <p className="recipient-username">@{recipient.username}</p>
                {recipient.email ? (
                  <p className="recipient-email">
                    <FaEnvelope /> {recipient.email}
                  </p>
                ) : (
                  <p className="recipient-no-email">
                    <FaTimesCircle /> No public email
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => onRemove(recipient.username)}
              className="btn-remove"
              title="Remove"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipientsList;

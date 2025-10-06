import React, { useState } from "react";
import "./EmailComposer.css";
import { FaPaperPlane, FaSpinner } from "react-icons/fa";
import api from "../services/api";

function EmailComposer({ recipients, onSendComplete }) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (recipients.length === 0) {
      setError("Please add at least one recipient");
      return;
    }

    const withEmail = recipients.filter((r) => r.email);
    if (withEmail.length === 0) {
      setError("None of the selected recipients have public email addresses");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const results = await api.sendBulkEmails(recipients, subject, message);
      onSendComplete(results);

      // Clear form
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err.message || "Failed to send emails");
    } finally {
      setLoading(false);
    }
  };

  const recipientsWithEmail = recipients.filter((r) => r.email).length;

  return (
    <div className="email-composer">
      <h2 className="section-title">Compose Email</h2>

      {recipients.length > 0 && (
        <div className="composer-info">
          Will send to {recipientsWithEmail} recipient
          {recipientsWithEmail !== 1 ? "s" : ""} with valid email addresses
        </div>
      )}

      <form onSubmit={handleSubmit} className="composer-form">
        <div className="form-group">
          <label htmlFor="subject" className="label">
            Subject
          </label>
          <input
            id="subject"
            type="text"
            placeholder="Enter email subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            className="input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message" className="label">
            Message
          </label>
          <textarea
            id="message"
            placeholder="Enter your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="textarea"
            rows="8"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          type="submit"
          className="btn btn-primary btn-large"
          disabled={loading || recipients.length === 0}
        >
          {loading ? (
            <>
              <FaSpinner className="spinner" /> Sending...
            </>
          ) : (
            <>
              <FaPaperPlane /> Send Emails
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default EmailComposer;

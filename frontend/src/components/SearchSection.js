import React, { useState } from "react";
import "./SearchSection.css";
import { FaSearch, FaUser, FaCodeBranch, FaSpinner } from "react-icons/fa";
import api from "../services/api";

function SearchSection({ onAddRecipients }) {
  const [searchType, setSearchType] = useState("user");
  const [searchQuery, setSearchQuery] = useState("");
  const [repoOwner, setRepoOwner] = useState("");
  const [repoName, setRepoName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let results = [];

      if (searchType === "user") {
        const user = await api.getUserInfo(searchQuery);
        results = [user];
      } else if (searchType === "search") {
        results = await api.searchUsers(searchQuery);
      } else if (searchType === "repo") {
        results = await api.getRepoContributors(repoOwner, repoName);
      }

      if (results.length === 0) {
        setError("No users found");
      } else {
        onAddRecipients(results);
        // Reset form
        setSearchQuery("");
        setRepoOwner("");
        setRepoName("");
      }
    } catch (err) {
      setError(err.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-section">
      <h2 className="section-title">Find Developers</h2>

      <div className="search-tabs">
        <button
          className={`tab ${searchType === "user" ? "active" : ""}`}
          onClick={() => setSearchType("user")}
        >
          <FaUser /> Single User
        </button>
        <button
          className={`tab ${searchType === "search" ? "active" : ""}`}
          onClick={() => setSearchType("search")}
        >
          <FaSearch /> Search Users
        </button>
        <button
          className={`tab ${searchType === "repo" ? "active" : ""}`}
          onClick={() => setSearchType("repo")}
        >
          <FaCodeBranch /> Repository Contributors
        </button>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        {searchType === "user" && (
          <div className="form-group">
            <input
              type="text"
              placeholder="Enter GitHub username"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              required
              className="input"
            />
          </div>
        )}

        {searchType === "search" && (
          <div className="form-group">
            <input
              type="text"
              placeholder="Search users by name or keywords"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              required
              className="input"
            />
          </div>
        )}

        {searchType === "repo" && (
          <div className="form-row">
            <div className="form-group">
              <input
                type="text"
                placeholder="Repository owner"
                value={repoOwner}
                onChange={(e) => setRepoOwner(e.target.value)}
                required
                className="input"
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Repository name"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                required
                className="input"
              />
            </div>
          </div>
        )}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? (
            <>
              <FaSpinner className="spinner" /> Searching...
            </>
          ) : (
            <>
              <FaSearch /> Search
            </>
          )}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
}

export default SearchSection;

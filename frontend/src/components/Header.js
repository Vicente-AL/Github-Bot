import React from "react";
import "./Header.css";
import { FaGithub, FaEnvelope } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <FaGithub className="logo-icon" />
          <h1>GitHub Email Bot</h1>
        </div>
        <p className="subtitle">
          <FaEnvelope className="subtitle-icon" />
          Reach out to developers easily
        </p>
      </div>
    </header>
  );
}

export default Header;

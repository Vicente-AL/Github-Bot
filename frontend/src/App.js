import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import SearchSection from "./components/SearchSection";
import EmailComposer from "./components/EmailComposer";
import RecipientsList from "./components/RecipientsList";
import ResultsModal from "./components/ResultsModal";

function App() {
  const [recipients, setRecipients] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  const handleAddRecipients = (newRecipients) => {
    setRecipients((prev) => {
      const existingUsernames = new Set(prev.map((r) => r.username));
      const filtered = newRecipients.filter(
        (r) => !existingUsernames.has(r.username)
      );
      return [...prev, ...filtered];
    });
  };

  const handleRemoveRecipient = (username) => {
    setRecipients((prev) => prev.filter((r) => r.username !== username));
  };

  const handleClearAll = () => {
    setRecipients([]);
  };

  const handleSendComplete = (results) => {
    setResults(results);
    setShowResults(true);
  };

  return (
    <div className="App">
      <Header />
      <div className="container">
        <SearchSection onAddRecipients={handleAddRecipients} />
        <RecipientsList
          recipients={recipients}
          onRemove={handleRemoveRecipient}
          onClearAll={handleClearAll}
        />
        <EmailComposer
          recipients={recipients}
          onSendComplete={handleSendComplete}
        />
      </div>
      {showResults && (
        <ResultsModal results={results} onClose={() => setShowResults(false)} />
      )}
    </div>
  );
}

export default App;

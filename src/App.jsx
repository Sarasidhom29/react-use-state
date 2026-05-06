import { useState } from "react";
import languages from "./languages";
import "./App.css";

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  return (
    <div className="container">
      <h1>Learn Web development</h1>

      <div className="buttons-wrapper">
        {languages.map((language) => (
          <button
            key={language.id}
            className={`btn-language ${
              selectedLanguage?.id === language.id ? "active" : ""
            }`}
            onClick={() => setSelectedLanguage(language)}
          >
            {language.title}
          </button>
        ))}
      </div>

      {selectedLanguage && (
        <div className="language-card">
          <h2>{selectedLanguage.title}</h2>
          <p>{selectedLanguage.description}</p>
        </div>
      )}
    </div>
  );
}

export default App;

import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example"
};

export default function XSpellCheck() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);

    if (inputText.trim() === "") {
      setSuggestion(""); // clear suggestion when input empty
      return;
    }

    // Split into words and check case-insensitive
    const words = inputText.split(/\s+/);
    let foundSuggestion = "";

    for (let word of words) {
      const lowerWord = word.toLowerCase();
      if (customDictionary[lowerWord]) {
        foundSuggestion = customDictionary[lowerWord];
        break; // only first misspelled word should be corrected
      }
    }

    setSuggestion(foundSuggestion);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontWeight: "bold" }}>Spell Check and Auto-Correction</h2>
      <textarea
        placeholder="Enter text..."
        value={text}
        onChange={handleChange}
        rows="5"
        cols="40"
      />
      {suggestion && (
        <p>
          Did you mean: <strong>{suggestion}</strong>?
        </p>
      )}
    </div>
  );
}

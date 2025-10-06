// App.tsx
import React, { useState } from "react";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY, // ✅ must start with REACT_APP_
  dangerouslyAllowBrowser: true, // ⚠️ demo only — move to backend for production
});

const App = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAskAI = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");
    setError("");

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini", // ⚡ Fast & cost-efficient
        messages: [{ role: "user", content: question }],
      });

      setAnswer(response.choices[0].message.content || "No response from AI");
    } catch (err) {
      console.error("OpenAI Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading && question.trim()) handleAskAI();
  };

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "50px auto",
        fontFamily: "system-ui, sans-serif",
        padding: 20,
        borderRadius: 12,
        background: "#f8fafc",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>🤖 Ask AI Anything</h2>

      <input
        type="text"
        placeholder="Ask your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: 8,
          border: "1px solid #ccc",
          marginBottom: 12,
          fontSize: 16,
        }}
      />

      <button
        onClick={handleAskAI}
        disabled={loading || !question.trim()}
        style={{
          width: "100%",
          padding: "10px",
          background: loading ? "#94a3b8" : "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: 600,
          transition: "0.2s",
        }}
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {error && (
        <div
          style={{
            marginTop: 20,
            padding: 12,
            borderRadius: 8,
            background: "#fee2e2",
            color: "#b91c1c",
          }}
        >
          ❌ {error}
        </div>
      )}

      {answer && (
        <div
          style={{
            marginTop: 20,
            padding: 12,
            borderRadius: 8,
            background: "#e2e8f0",
            whiteSpace: "pre-wrap",
            lineHeight: 1.5,
          }}
        >
          <strong>AI:</strong> {answer}
        </div>
      )}
    </div>
  );
};

export default App;

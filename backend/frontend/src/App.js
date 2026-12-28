import React, { useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/analyze", {
        text: input
      });

      setResult(res.data.analysis);
    } catch (err) {
      alert("Backend error");
    }

    setLoading(false);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    let y = 10;

    doc.setFont(undefined, "bold");
    doc.text("Case Description:", 10, y);
    y += 8;

    doc.setFont(undefined, "normal");
    doc.text(doc.splitTextToSize(input, 180), 10, y);
    y += 15;

    result.forEach(p => {
      doc.setFont(undefined, "bold");
      doc.text(`Accused: ${p.name}`, 10, y);
      y += 8;

      doc.setFont(undefined, "normal");
      doc.text(`Sections: ${p.sections.join(", ")}`, 10, y);
      y += 6;

      doc.text(`Actions: ${p.actions.join(", ")}`, 10, y);
      y += 6;

      doc.text(`Bail: ${p.bail}`, 10, y);
      y += 6;

      doc.text(`Confidence: ${p.confidence}`, 10, y);
      y += 10;
    });

    doc.save("Legal_Report.pdf");
  };

  return (
    <div className="app">
      <div className="header">⚖️ Legal AI Analyzer</div>

      <div className="chat-box">
        {result.map((p, i) => (
          <div key={i} className="card">
            <h3>👤 {p.name}</h3>

            <p><b>IPC Sections:</b></p>
            <ul>
              {p.sections.map((s, idx) => <li key={idx}>{s}</li>)}
            </ul>

            <p><b>Actions:</b> {p.actions.join(", ")}</p>
            <p><b>Bail:</b> {p.bail}</p>
            <p><b>Confidence:</b> {p.confidence}</p>
          </div>
        ))}

        {loading && <p>Analyzing...</p>}
      </div>

      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your case..."
        />

        <button onClick={sendMessage}>Analyze</button>
        <button onClick={downloadPDF}>PDF</button>
      </div>
    </div>
  );
}

export default App;
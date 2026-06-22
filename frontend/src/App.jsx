import { useState } from "react";
import axios from "axios";
import "./App.css";
function App() {
  const [symptom, setSymptom] = useState("");
  const [result, setResult] = useState("");

  const analyzeSymptoms = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/analyze",
      { symptom }
    );

     setResult(response.data.response);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="container">
      <h1>MediAssist AI</h1>

      <textarea
        rows="8"
        style={{ width: "100%" }}
        placeholder="Enter symptoms..."
        value={symptom}
        onChange={(e) => setSymptom(e.target.value)}
      />

      <br />
      <br />

      <button onClick={analyzeSymptoms}>
        Analyze Symptoms
      </button>

      <h2>AI Result</h2>

      <pre>{result}</pre>
    </div>
  );
}

export default App;
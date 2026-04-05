import { useState } from "react";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult("");
      setErrorMsg("");
    }
  };

  const handleAnalyze = async () => {
    if (!image) return alert("Please upload an image first");

    setLoading(true);
    setResult("");
    setErrorMsg("");

    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze image");
      }

      setResult(data.result);
    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || "Error connecting to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="main-card">
        <div className="header">
          <h1>🌾 AI Crop Health</h1>
          <p>Instantly detect diseases and get actionable treatments</p>
        </div>

        <div className="upload-section">
          <input
            type="file"
            onChange={handleImageChange}
            className="upload-input"
            accept="image/*"
          />
          <div className="upload-content">
            <span className="upload-icon">📸</span>
            <p>Click or drag an image here to upload</p>
          </div>
        </div>

        {preview && (
          <img
            src={preview}
            alt="Crop Preview"
            className="preview-image"
          />
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading || !image}
          className="analyze-button"
          style={{ marginTop: preview ? "20px" : "0" }}
        >
          {loading ? (
            <>
              <div className="loader"></div> Analyzing...
            </>
          ) : (
            "Analyze Crop"
          )}
        </button>

        {errorMsg && (
          <div className="error-message">
            {errorMsg}
          </div>
        )}

        {result && typeof result === "object" && (
          <div className="results-card">
            <h2 className="results-header">Diagnosis Report</h2>
            
            <div className="result-item">
              <div className="result-label">🌱 Crop Name</div>
              <div className="result-value">{result.crop || "Unknown"}</div>
            </div>
            
            <div className="result-item">
              <div className="result-label">🦠 Disease</div>
              <div className="result-value">{result.disease || "Unknown"}</div>
            </div>
            
            <div className="result-item">
              <div className="result-label">📋 Symptoms</div>
              <div className="result-value">{result.symptoms || "N/A"}</div>
            </div>
            
            <div className="result-item">
              <div className="result-label">💊 Treatment</div>
              <div className="result-value">{result.treatment || "N/A"}</div>
            </div>
            
            <div className="result-item">
              <div className="result-label">🛡️ Prevention</div>
              <div className="result-value">{result.prevention || "N/A"}</div>
            </div>
          </div>
        )}
        
        {/* Fallback for plain string if server misbehaves */}
        {result && typeof result === "string" && (
          <div className="results-card">
            <h2 className="results-header">Raw Output</h2>
            <p style={{ whiteSpace: "pre-line", textAlign: "left" }}>{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
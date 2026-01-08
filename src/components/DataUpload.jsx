import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import "./Auth.css";

function DataUpload() {
  const navigate = useNavigate();

  const [csvData, setCsvData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [chartType, setChartType] = useState("pie");

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSuccessMsg("");
    setErrorMsg("");

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.errors && result.errors.length > 0) {
          setErrorMsg(
            "❌ CSV file contains corrupted or truncated data. Please upload a valid file."
          );
          setCsvData([]);
          setHeaders([]);
          return;
        }

        if (!result.data || result.data.length === 0) {
          setErrorMsg("❌ CSV file is empty or invalid.");
          return;
        }

        setCsvData(result.data);
        setHeaders(result.meta.fields || []);
        setSuccessMsg("✅ CSV uploaded successfully");
      },
    });
  };

  const handleAnalyze = () => {
    if (!csvData.length) {
      alert("Please upload a valid CSV file first");
      return;
    }

    navigate("/analyze", {
      state: {
        csvData,
        chartType,
      },
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: "900px", width: "100%" }}>
        <h2>Upload Business Data</h2>
        <p>Select CSV file, preview data & choose chart</p>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          style={{ marginBottom: "10px" }}
        />

        {successMsg && <div style={{ color: "green", marginBottom: "10px" }}>{successMsg}</div>}
        {errorMsg && <div style={{ color: "red", marginBottom: "10px" }}>{errorMsg}</div>}

        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontSize: "14px", marginRight: "10px" }}>Select Chart:</label>
          <select
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
            style={{ padding: "6px 10px", fontSize: "14px", borderRadius: "5px", width: "180px" }}
          >
            <option value="pie">Pie Chart</option>
            <option value="bar">Bar Chart</option>
            <option value="column">Column Chart</option>
            <option value="line">Line Chart</option>
          </select>
        </div>

        {csvData.length > 0 && (
          <div style={{ overflowX: "auto", marginBottom: "20px" }}>
            <h4>📄 CSV Preview (first 5 rows)</h4>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr>
                  {headers.map((head, idx) => (
                    <th
                      key={idx}
                      style={{ border: "1px solid #ddd", padding: "8px", background: "#f5f5f5", textAlign: "left" }}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {csvData.slice(0, 5).map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {headers.map((head, colIdx) => (
                      <td key={colIdx} style={{ border: "1px solid #ddd", padding: "8px" }}>
                        {row[head]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          type="button"
          className="auth-btn"
          onClick={handleAnalyze}
        >
          Analyze Data
        </button>
      </div>
    </div>
  );
}

export default DataUpload;

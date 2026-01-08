import { useLocation, useNavigate } from "react-router-dom";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
} from "chart.js";
import "./Auth.css";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  BarElement,
  ArcElement
);

function AnalyzeData() {
  const location = useLocation();
  const navigate = useNavigate();

  const csvData = location.state?.csvData || [];
  const chartType = location.state?.chartType || "line";

  if (!csvData || csvData.length === 0) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h3>No Data Found</h3>
          <button className="auth-btn" onClick={() => navigate("/data-upload")}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  /* ================= SAFE NUMBER PARSER (NEW) ================= */
  const toNumber = (val) =>
    Number(String(val || "0").replace(/[₹,]/g, "")) || 0;

  /* ================= LINE LOGIC (❌ NOT TOUCHED) ================= */
  const quarterlyLabels = ["Q1 2023", "Q2 2023", "Q3 2023", "Q4 2023"];

  let salesValues = csvData.map((row) => parseFloat(row.sales || 0));

  while (salesValues.length < 4) {
    salesValues.push(salesValues[salesValues.length - 1] + 500);
  }
  salesValues = salesValues.slice(0, 4);

  const previousYearSales = salesValues.map((v) => v * 0.8);

  const growth =
    ((salesValues[3] - salesValues[0]) / salesValues[0]) * 100;

  const lineData = {
    labels: quarterlyLabels,
    datasets: [
      {
        label: "Previous Year",
        data: previousYearSales,
        borderColor: "#b0bec5",
        borderDash: [6, 6],
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
      },
      {
        label: "Current Year",
        data: salesValues,
        tension: 0.45,
        borderColor: "#1e88e5",
        borderWidth: 3,
        fill: true,
        backgroundColor: "rgba(30,136,229,0.12)",
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#1e88e5",
        pointBorderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `₹ ${ctx.raw}`,
        },
      },
    },
    scales: {
      x: { grid: { display: false } },
      y: {
        beginAtZero: false,
        grid: { color: "#e0e0e0" },
        ticks: { callback: (v) => `₹${v}` },
      },
    },
  };

  /* ================= COMMON DATA FOR PIE / BAR / COLUMN ================= */
  const headers = Object.keys(csvData[0]);
  const labelKey = headers[0];        // eg city / category
  const valueKey = "sales";           // numeric column

  const labels = csvData.map((r) => r[labelKey]);
  const values = csvData.map((r) => toNumber(r[valueKey]));

  /* ================= PIE ================= */
  const pieData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#1e88e5",
          "#43a047",
          "#fb8c00",
          "#e53935",
          "#8e24aa",
        ],
      },
    ],
  };

  /* ================= BAR / COLUMN ================= */
  const barData = {
    labels,
    datasets: [
      {
        label: "Sales",
        data: values,
        backgroundColor: "#1e88e5",
        borderRadius: 6,
      },
    ],
  };

  /* ================= UI (UNCHANGED) ================= */
  return (
    <div className="auth-container" style={{ padding: "40px 20px" }}>
      <div
        className="auth-card"
        style={{ width: "95%", maxWidth: "1200px", padding: "30px" }}
      >
        <div style={{ marginBottom: "20px" }}>
          <h2>Quarterly Revenue</h2>
          <p style={{ color: "#666" }}>Steady Growth with Q1 Fluctuation</p>
        </div>

        <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
          <div style={{ flex: 1, height: "380px" }}>
            {chartType === "line" && (
              <Line data={lineData} options={options} />
            )}

            {(chartType === "bar" || chartType === "column") && (
              <Bar data={barData} options={options} />
            )}

            {chartType === "pie" && <Pie data={pieData} />}
          </div>

          {chartType === "line" && (
            <div
              style={{
                width: "180px",
                borderLeft: "2px solid #1e88e5",
                paddingLeft: "20px",
              }}
            >
              <p style={{ fontSize: "13px", color: "#666" }}>YOR Growth</p>
              <h2 style={{ color: "#1e88e5", margin: "5px 0" }}>
                +{growth.toFixed(0)}%
              </h2>
              <p style={{ fontSize: "12px", color: "#999" }}>
                Previous Year Average
              </p>
            </div>
          )}
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            display: "flex",
            gap: "15px",
            justifyContent: "center",
          }}
        >
          <button className="auth-btn" onClick={() => navigate("/data-upload")}>
            Upload New Data
          </button>
          <button
            className="auth-btn"
            onClick={() =>
              navigate("/business-health", { state: { csvData } })
            }
          >
            Business Advisory & Health
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnalyzeData;

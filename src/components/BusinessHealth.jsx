import React, { useState, useEffect } from "react";
import "./BusinessHealth.css";

const BusinessHealth = () => {
  // 🔹 Business Insights shown by default
  const [showStatus, setShowStatus] = useState(true);
  const [showAdvisory, setShowAdvisory] = useState(false);

  // Example CSV data
  const [businessData, setBusinessData] = useState([
    { city: "Hyderabad", email: "rajaniu.18@gmail.com", sales: 1000, cost: 700 },
    { city: "Mumbai", email: "Sonwane.pratil@gmail.com", sales: 1500, cost: 1200 },
  ]);

  const [totalSales, setTotalSales] = useState(0);
  const [totalProfit, setTotalProfit] = useState(0);
  const [riskInsights, setRiskInsights] = useState([]);

  useEffect(() => {
    // 🔹 Calculate totals
    const sales = businessData.reduce(
      (acc, row) => acc + parseFloat(row.sales || 0),
      0
    );
    const cost = businessData.reduce(
      (acc, row) => acc + parseFloat(row.cost || 0),
      0
    );

    setTotalSales(sales);
    setTotalProfit(sales - cost);

    // 🔹 Detect risks
    const missingCity = businessData.filter(
      (r) => !r.city || r.city.trim() === ""
    ).length;

    const missingEmail = businessData.filter(
      (r) => !r.email || r.email.trim() === ""
    ).length;

    const emailSet = new Set();
    let duplicateEmails = 0;

    businessData.forEach((r) => {
      if (r.email) {
        if (emailSet.has(r.email)) duplicateEmails++;
        else emailSet.add(r.email);
      }
    });

    const risks = [];
    if (missingCity) risks.push(`⚠ ${missingCity} missing city`);
    if (missingEmail) risks.push(`⚠ ${missingEmail} missing email`);
    if (duplicateEmails) risks.push(`⚠ ${duplicateEmails} duplicate emails`);
    if (sales < 2000) risks.push("⚠ Total sales are low!");
    if (sales - cost < 0) risks.push("⚠ Business is running at a loss!");
    if (risks.length === 0) risks.push("✅ No major risks detected");

    setRiskInsights(risks);
  }, [businessData]);

  const generateSuggestions = () => {
    const suggestions = [];

    if (totalProfit < 20000) {
      suggestions.push(
        "Increase marketing campaigns to boost sales.",
        "Negotiate with suppliers to reduce costs.",
        "Introduce seasonal discounts or bundle offers."
      );
    } else {
      suggestions.push(
        "Maintain current strategy but monitor inventory levels.",
        "Focus on retaining loyal customers."
      );
    }

    businessData.forEach((row) => {
      if (parseFloat(row.sales) < parseFloat(row.cost)) {
        suggestions.push(`⚠ Check cost vs sales for ${row.city}.`);
      }
    });

    return suggestions;
  };

  const generateAdvisory = () => [
    "Focus on high-margin products to improve profitability.",
    "Invest in digital marketing targeting your best customer segments.",
    "Regularly monitor sales trends and adjust inventory accordingly.",
    "Implement a customer feedback system to reduce churn.",
    "Automate repetitive tasks to reduce operational costs.",
  ];

  return (
    <div className="business-health-container">
      <h2>Business Health Dashboard</h2>

      {/* 🔹 Business Risks */}
      <div className="risk-anomaly-panel">
        <h3>⚠ Business Risks & Anomalies</h3>
        <ul>
          {riskInsights.map((risk, idx) => (
            <li key={idx}>{risk}</li>
          ))}
        </ul>
      </div>

      {/* 🔹 Only Advisory Button */}
      <div className="button-group">
        <button
          className="advisory-button"
          onClick={() => {
            setShowAdvisory(true);
            setShowStatus(false);
          }}
        >
          Business Advisory
        </button>
      </div>

      {/* 🔹 Business Insights (Default View) */}
      {showStatus && (
        <div className="status-panel">
          <h3>Current Status</h3>
          <p>
            <strong>Total Sales:</strong> ₹{totalSales.toFixed(2)}
          </p>
          <p>
            <strong>Total Profit:</strong> ₹{totalProfit.toFixed(2)}
          </p>

          <h3>Recommended Actions</h3>
          <ul>
            {generateSuggestions().map((action, index) => (
              <li key={index}>{action}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 🔹 Advisory Panel */}
      {showAdvisory && (
        <div className="advisory-panel">
          <h3>Business Advisory Recommendations</h3>
          <ul>
            {generateAdvisory().map((advice, index) => (
              <li key={index}>{advice}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default BusinessHealth;

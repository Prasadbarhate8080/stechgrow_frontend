import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function BusinessSetup() {
  const [businessName, setBusinessName] = useState("");
  const [businessCategory, setBusinessCategory] = useState("");
  const [language, setLanguage] = useState("English");

  const navigate = useNavigate();

  const handleNext = () => {
    if (!businessName || !businessCategory) {
      alert("Please fill all fields");
      return;
    }

    // Optional: store data for next steps
    localStorage.setItem(
      "businessSetup",
      JSON.stringify({
        businessName,
        businessCategory,
        language,
      })
    );

    // Navigate to DataUpload page
    navigate("/data-upload");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Business Setup</h2>

        {/* Business Name */}
        <div className="input-group">
          <label>Business Name</label>
          <input
            type="text"
            placeholder="Enter your business name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
        </div>

        {/* Business Category */}
        <div className="input-group">
          <label>Business Category</label>
          <select
            className="dropdown"
            value={businessCategory}
            onChange={(e) => setBusinessCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option>Manufacturing</option>
            <option>Retail / Trading</option>
            <option>IT and Software</option>
            <option>AI Tech</option>
            <option>Healthcare</option>
            <option>Real Estate</option>
            <option>Education</option>
            <option>HR and Recruiters</option>
            <option>E-commerce</option>
            <option>Food and Hospitality</option>
            <option>Logistics</option>
            <option>Finance and Legal</option>
            <option>Agriculture</option>
            <option>Media and Marketing</option>
            <option>Others</option>
          </select>
        </div>

        {/* Language Selection */}
        <div className="input-group">
          <label>Choose Language</label>
          <select
            className="dropdown"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Marathi</option>
            <option>Telugu</option>
            <option>Kannada</option>
          </select>
        </div>

        {/* Next Button */}
        <button className="auth-btn" onClick={handleNext}>
          Next
        </button>
      </div>
    </div>
  );
}

export default BusinessSetup;

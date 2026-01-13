import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Auth.css";

function BusinessSetup() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [businessName, setBusinessName] = useState("");
  const [businessCategory, setBusinessCategory] = useState("");
  const [language, setLanguage] = useState(
    localStorage.getItem("appLanguage") || "en"
  );

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);               // 🔥 MAIN LOGIC
    localStorage.setItem("appLanguage", lang);
  };

  const handleNext = () => {
    if (!businessName || !businessCategory) {
      alert(t("fillAllFields"));
      return;
    }

    localStorage.setItem(
      "businessSetup",
      JSON.stringify({
        businessName,
        businessCategory,
        language,
      })
    );

    navigate("/data-upload");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{t("businessSetup")}</h2>

        {/* Business Name */}
        <div className="input-group">
          <label>{t("businessName")}</label>
          <input
            type="text"
            placeholder={t("enterBusinessName")}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
        </div>

        {/* Business Category */}
        <div className="input-group">
          <label>{t("businessCategory")}</label>
          <select
            className="dropdown"
            value={businessCategory}
            onChange={(e) => setBusinessCategory(e.target.value)}
          >
            <option value="">{t("selectCategory")}</option>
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
          <label>{t("chooseLanguage")}</label>
          <select
            className="dropdown"
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
            <option value="te">తెలుగు</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>
        </div>

        <button className="auth-btn" onClick={handleNext}>
          {t("next")}
        </button>
      </div>
    </div>
  );
}

export default BusinessSetup;

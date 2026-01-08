import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Signup from "./components/Signup";
import BusinessSetup from "./components/BusinessSetup";
import DataUpload from "./components/DataUpload";
import AnalyzeData from "./components/AnalyzeData";
import BusinessHealth from "./components/BusinessHealth";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Business Flow */}
        <Route path="/business-setup" element={<BusinessSetup />} />
        <Route path="/data-upload" element={<DataUpload />} />
         <Route path="/analyze" element={<AnalyzeData />} />
         <Route path="/business-health" element={<BusinessHealth />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
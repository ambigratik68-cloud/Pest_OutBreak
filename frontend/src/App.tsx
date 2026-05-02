import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import AIBrain from "./pages/AIBrain";
import Prediction from "./pages/Prediction";
import FieldMap from "./pages/FieldMap";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import "./App.css";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ai-brain" element={<AIBrain />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/field-map" element={<FieldMap />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

import React from "react";
import {
  FaHome,
  FaBook,
  FaCog,
  FaChartBar,
} from "react-icons/fa";

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="sidebar">
      <h2>JONIBEK DEV</h2>

      {/* Dashboard tugmasi */}
      <div 
        className={`menu-item ${activeTab === "Dashboard" ? "active" : ""}`}
        onClick={() => setActiveTab("Dashboard")}
      >
        <FaHome /> Dashboard
      </div>

      {/* Imtihon tugmasi */}
      <div 
        className={`menu-item ${activeTab === "Imtihon" ? "active" : ""}`}
        onClick={() => setActiveTab("Imtihon")}
      >
        <FaBook /> Imtihon
      </div>

      {/* Stats tugmasi */}
      <div 
        className={`menu-item ${activeTab === "Stats" ? "active" : ""}`}
        onClick={() => setActiveTab("Stats")}
      >
        <FaChartBar /> Stats
      </div>

      {/* Settings tugmasi */}
      <div 
        className={`menu-item ${activeTab === "Settings" ? "active" : ""}`}
        onClick={() => setActiveTab("Settings")}
      >
        <FaCog /> Settings
      </div>
    </div>
  );
}
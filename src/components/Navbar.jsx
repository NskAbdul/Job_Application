import React from "react";
import { FiBriefcase, FiSearch, FiSliders, FiTerminal } from "react-icons/fi";

export default function Navbar({ activeTab, setActiveTab, jobsCount, appsCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => setActiveTab("jobs")}>
          <FiTerminal className="navbar-logo-icon" />
          <span>Job<span style={{ fontWeight: 400, color: "var(--primary)" }}>Hub</span></span>
        </div>
        <div className="navbar-menu">
          <div
            className={`navbar-item ${activeTab === "jobs" ? "active" : ""}`}
            onClick={() => setActiveTab("jobs")}
          >
            <FiSearch />
            <span>Find Jobs</span>
            {jobsCount > 0 && <span className="badge" style={{ backgroundColor: "rgba(255, 255, 255, 0.2)", color: "var(--text-primary)" }}>{jobsCount}</span>}
          </div>
          <div
            className={`navbar-item ${activeTab === "applications" ? "active" : ""}`}
            onClick={() => setActiveTab("applications")}
          >
            <FiBriefcase />
            <span>My Applications</span>
            {appsCount > 0 && <span className="badge">{appsCount}</span>}
          </div>
          <div
            className={`navbar-item ${activeTab === "employer" ? "active" : ""}`}
            onClick={() => setActiveTab("employer")}
          >
            <FiSliders />
            <span>Recruiter Console</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

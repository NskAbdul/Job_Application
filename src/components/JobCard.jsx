import React from "react";
import { FiMapPin, FiDollarSign, FiClock, FiCheck, FiChevronRight } from "react-icons/fi";

export default function JobCard({ job, isSelected, onClick, application }) {
  // Format dates nicely
  const getRelativeTime = (dateStr) => {
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 1) return "Today";
      if (diffDays === 2) return "Yesterday";
      return `${diffDays} days ago`;
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className={`job-card ${isSelected ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="job-card-header">
        <div
          className="company-logo"
          style={{ backgroundColor: job.logoColor || "var(--primary)" }}
        >
          {job.company.charAt(0)}
        </div>
        <div className="job-meta">
          <div className="job-company">{job.company}</div>
          <h3 className="job-title">{job.title}</h3>
        </div>
        
        {application && (
          <span className={`applied-status-badge ${application.status.toLowerCase().replace(" ", "")}`}>
            <FiCheck /> {application.status}
          </span>
        )}
      </div>

      <div className="job-card-pills">
        <span className="pill department">{job.department}</span>
        <span className="pill type">{job.type}</span>
        <span className="pill salary">
          <FiDollarSign /> {job.salary}
        </span>
        <span className="pill location">
          <FiMapPin /> {job.location}
        </span>
      </div>

      <div className="job-card-footer">
        <span className="job-date">
          <FiClock style={{ verticalAlign: "middle", marginRight: "4px" }} />
          Posted {getRelativeTime(job.postedDate)}
        </span>
        <span className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: "0.25rem", padding: "0.3rem 0.75rem" }}>
          View Details <FiChevronRight />
        </span>
      </div>
    </div>
  );
}

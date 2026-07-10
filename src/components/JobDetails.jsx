import React from "react";
import { FiX, FiMapPin, FiDollarSign, FiBriefcase, FiFolder, FiCheck } from "react-icons/fi";

export default function JobDetails({ job, onClose, onApplyClick, application }) {
  if (!job) return null;

  return (
    <div className="job-details-pane">
      <button className="job-details-close" onClick={onClose} aria-label="Close details">
        <FiX />
      </button>

      <div className="job-details-header">
        <div className="job-details-company-section">
          <div
            className="company-logo"
            style={{
              backgroundColor: job.logoColor || "var(--primary)",
              width: "56px",
              height: "56px",
              fontSize: "1.5rem"
            }}
          >
            {job.company.charAt(0)}
          </div>
          <div>
            <div className="job-company" style={{ fontSize: "1rem" }}>{job.company}</div>
            <h2 className="job-details-title">{job.title}</h2>
          </div>
        </div>

        <div className="job-details-meta-grid">
          <div className="meta-item">
            <FiFolder />
            <span>{job.department}</span>
          </div>
          <div className="meta-item">
            <FiBriefcase />
            <span>{job.type}</span>
          </div>
          <div className="meta-item">
            <FiDollarSign />
            <span>{job.salary}</span>
          </div>
          <div className="meta-item">
            <FiMapPin />
            <span>{job.location}</span>
          </div>
        </div>
      </div>

      <div className="job-details-section">
        <h4>About the Role</h4>
        <p>{job.description}</p>
      </div>

      {job.requirements && job.requirements.length > 0 && (
        <div className="job-details-section">
          <h4>Requirements</h4>
          <ul className="job-details-list">
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
      )}

      {job.responsibilities && job.responsibilities.length > 0 && (
        <div className="job-details-section">
          <h4>Key Responsibilities</h4>
          <ul className="job-details-list">
            {job.responsibilities.map((resp, index) => (
              <li key={index}>{resp}</li>
            ))}
          </ul>
        </div>
      )}

      {job.benefits && job.benefits.length > 0 && (
        <div className="job-details-section">
          <h4>Benefits & Perks</h4>
          <ul className="job-details-list">
            {job.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="job-details-footer">
        {application ? (
          <button className="btn-primary-large" disabled>
            <FiCheck style={{ marginRight: "6px", verticalAlign: "middle" }} />
            Applied ({application.status})
          </button>
        ) : (
          <button className="btn-primary-large" onClick={onApplyClick}>
            Apply for this Job
          </button>
        )}
      </div>
    </div>
  );
}

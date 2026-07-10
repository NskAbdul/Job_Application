import React, { useMemo } from "react";
import { FiBriefcase, FiCalendar, FiClock, FiTrash2, FiSearch, FiCheckSquare, FiSend, FiLoader, FiXCircle } from "react-icons/fi";

export default function Applications({ applications, onWithdraw, onGoToJobs }) {
  // Memoize counts for the stats dashboard
  const stats = useMemo(() => {
    const counts = {
      total: applications.length,
      pending: 0,
      reviewing: 0,
      shortlisted: 0,
      rejected: 0
    };

    applications.forEach((app) => {
      const status = app.status.toLowerCase().replace(" ", "");
      if (status === "pending") counts.pending++;
      else if (status === "underreview" || status === "reviewing") counts.reviewing++;
      else if (status === "shortlisted") counts.shortlisted++;
      else if (status === "rejected") counts.rejected++;
    });

    return counts;
  }, [applications]);

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="applications-container">
      <div className="applications-header">
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.5rem" }}>My Applications</h2>
        <p style={{ color: "var(--text-secondary)" }}>Track and manage the progress of your active job applications.</p>
      </div>

      {applications.length > 0 && (
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon-wrapper primary">
              <FiSend />
            </div>
            <div className="stat-info">
              <h3>Total Applications</h3>
              <p>{stats.total}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper warning">
              <FiClock />
            </div>
            <div className="stat-info">
              <h3>Pending</h3>
              <p>{stats.pending}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper info">
              <FiLoader />
            </div>
            <div className="stat-info">
              <h3>Under Review</h3>
              <p>{stats.reviewing}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper success">
              <FiCheckSquare />
            </div>
            <div className="stat-info">
              <h3>Shortlisted</h3>
              <p>{stats.shortlisted}</p>
            </div>
          </div>
        </div>
      )}

      {applications.length === 0 ? (
        <div className="no-data">
          <FiBriefcase className="no-data-icon" />
          <h3>No applications yet</h3>
          <p>Explore our job board to find openings that fit your profile and skills.</p>
          <button
            className="search-btn"
            style={{ marginTop: "1rem", display: "inline-flex" }}
            onClick={onGoToJobs}
          >
            <FiSearch /> Browse Openings
          </button>
        </div>
      ) : (
        <div className="applications-grid">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="application-job-info">
                <div
                  className="company-logo"
                  style={{
                    backgroundColor: app.logoColor || "var(--primary)",
                    width: "44px",
                    height: "44px"
                  }}
                >
                  {app.company.charAt(0)}
                </div>
                <div className="application-job-details">
                  <h4>{app.jobTitle}</h4>
                  <p>
                    <span>{app.company}</span>
                    <span style={{ color: "var(--text-muted)" }}>•</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                      <FiCalendar style={{ fontSize: "0.85rem" }} /> Applied on {formatDate(app.appliedDate)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="application-status-area">
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", alignItems: "flex-end" }}>
                  <span className={`applied-status-badge ${app.status.toLowerCase().replace(" ", "")}`}>
                    {app.status}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    Resume: {app.resumeName || "uploaded_resume.pdf"}
                  </span>
                </div>
                
                <button
                  className="btn-secondary"
                  style={{
                    color: "var(--danger)",
                    borderColor: "transparent",
                    padding: "0.5rem",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to withdraw your application for ${app.jobTitle} at ${app.company}?`)) {
                      onWithdraw(app.id);
                    }
                  }}
                  title="Withdraw application"
                >
                  <FiTrash2 style={{ fontSize: "1.1rem" }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

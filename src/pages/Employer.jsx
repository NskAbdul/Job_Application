import React, { useState } from "react";
import { FiPlusCircle, FiUsers, FiMail, FiLink, FiFileText, FiSliders, FiClock, FiCheckCircle, FiInfo, FiTrash2, FiEye, FiCheck } from "react-icons/fi";

export default function Employer({
  jobs,
  applications,
  onAddJob,
  onUpdateStatus,
  onDeleteJob,
  onAddToast
}) {
  // Local state for job form
  const [jobForm, setJobForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    type: "Full-time",
    department: "Engineering",
    description: "",
    requirements: "",
    responsibilities: "",
    benefits: ""
  });

  const [formErrors, setFormErrors] = useState({});
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setJobForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!jobForm.title.trim()) errors.title = "Job title is required";
    if (!jobForm.company.trim()) errors.company = "Company name is required";
    if (!jobForm.location.trim()) errors.location = "Location is required";
    if (!jobForm.salary.trim()) errors.salary = "Salary is required";
    if (!jobForm.description.trim()) errors.description = "Job description is required";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Color selector based on department
      const colors = {
        Engineering: "#6366f1", // Indigo
        Design: "#ec4899", // Pink
        Marketing: "#f59e0b", // Amber
        Product: "#8b5cf6" // Purple
      };
      
      const newJob = {
        id: `job-${Date.now()}`,
        title: jobForm.title,
        company: jobForm.company,
        location: jobForm.location,
        type: jobForm.type,
        department: jobForm.department,
        salary: jobForm.salary,
        postedDate: new Date().toISOString().split("T")[0],
        logoColor: colors[jobForm.department] || "#10b981",
        description: jobForm.description,
        requirements: jobForm.requirements
          ? jobForm.requirements.split("\n").filter((item) => item.trim() !== "")
          : [],
        responsibilities: jobForm.responsibilities
          ? jobForm.responsibilities.split("\n").filter((item) => item.trim() !== "")
          : [],
        benefits: jobForm.benefits
          ? jobForm.benefits.split("\n").filter((item) => item.trim() !== "")
          : []
      };

      onAddJob(newJob);
      
      // Reset form
      setJobForm({
        title: "",
        company: "",
        location: "",
        salary: "",
        type: "Full-time",
        department: "Engineering",
        description: "",
        requirements: "",
        responsibilities: "",
        benefits: ""
      });
      
      onAddToast("Job posting created successfully!", "success");
    }
  };

  return (
    <div className="employer-layout">
      {/* Job Creator Form (Left Column) */}
      <div className="employer-sidebar-form">
        <h3 className="employer-form-title">
          <FiPlusCircle /> Add New Job Opening
        </h3>

        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="title">Job Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              placeholder="e.g. Senior React Developer"
              value={jobForm.title}
              onChange={handleInputChange}
            />
            {formErrors.title && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{formErrors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="company">Company *</label>
            <input
              type="text"
              id="company"
              name="company"
              className="form-control"
              placeholder="e.g. ACME Corp"
              value={jobForm.company}
              onChange={handleInputChange}
            />
            {formErrors.company && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{formErrors.company}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select
                id="department"
                name="department"
                className="form-control"
                value={jobForm.department}
                onChange={handleInputChange}
              >
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Product">Product</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="type">Job Type</label>
              <select
                id="type"
                name="type"
                className="form-control"
                value={jobForm.type}
                onChange={handleInputChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                className="form-control"
                placeholder="e.g. Remote, NY, SF"
                value={jobForm.location}
                onChange={handleInputChange}
              />
              {formErrors.location && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{formErrors.location}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="salary">Salary Range *</label>
              <input
                type="text"
                id="salary"
                name="salary"
                className="form-control"
                placeholder="e.g. $100k - $120k"
                value={jobForm.salary}
                onChange={handleInputChange}
              />
              {formErrors.salary && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{formErrors.salary}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">About the Role *</label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              placeholder="Provide a summary description of the position..."
              value={jobForm.description}
              onChange={handleInputChange}
              style={{ minHeight: "80px" }}
            ></textarea>
            {formErrors.description && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{formErrors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="requirements">Requirements (One per line)</label>
            <textarea
              id="requirements"
              name="requirements"
              className="form-control"
              placeholder="Requirement 1&#10;Requirement 2&#10;Requirement 3"
              value={jobForm.requirements}
              onChange={handleInputChange}
              style={{ minHeight: "80px" }}
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="responsibilities">Responsibilities (One per line)</label>
            <textarea
              id="responsibilities"
              name="responsibilities"
              className="form-control"
              placeholder="Responsibility 1&#10;Responsibility 2"
              value={jobForm.responsibilities}
              onChange={handleInputChange}
              style={{ minHeight: "80px" }}
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn-primary-sm"
            style={{ width: "100%", padding: "0.75rem", display: "flex", justifyContent: "center", gap: "0.5rem" }}
          >
            <FiPlusCircle /> Post Listing
          </button>
        </form>
      </div>

      {/* Recruiter Console Main Board (Right Column) */}
      <div className="employer-dashboard-main">
        {/* Active Postings Overview */}
        <div className="section-card">
          <h3 className="section-card-title">
            <FiSliders /> Active Postings ({jobs.length})
          </h3>
          <div className="table-wrapper">
            <table className="applicants-table">
              <thead>
                <tr>
                  <th>Job Details</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="table-job-title" style={{ fontWeight: 600 }}>{job.title}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{job.company} • {job.location}</div>
                    </td>
                    <td>
                      <span className="pill department" style={{ fontSize: "0.7rem", padding: "0.15rem 0.5rem" }}>
                        {job.department}
                      </span>
                    </td>
                    <td>{job.salary}</td>
                    <td>
                      <button
                        className="btn-secondary"
                        style={{ color: "var(--danger)", padding: "0.3rem", borderRadius: "4px" }}
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete the job posting for "${job.title}"?`)) {
                            onDeleteJob(job.id);
                          }
                        }}
                        title="Delete listing"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Candidate Submissions Board */}
        <div className="section-card">
          <h3 className="section-card-title">
            <FiUsers /> Candidates Board ({applications.length})
          </h3>
          {applications.length === 0 ? (
            <div className="no-data" style={{ padding: "2rem" }}>
              <FiUsers className="no-data-icon" />
              <h4>No applications received</h4>
              <p>When candidates apply for jobs, their entries will show up here.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="applicants-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Role Applied For</th>
                    <th>Date Applied</th>
                    <th>Status</th>
                    <th>Resume / Details</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="candidate-name">
                          {app.fullName}
                          <span className="candidate-email">{app.email}</span>
                        </div>
                      </td>
                      <td>
                        <div className="table-job-title">{app.jobTitle}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{app.company}</div>
                      </td>
                      <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                      <td>
                        <select
                          className="table-status-select"
                          value={app.status}
                          onChange={(e) => onUpdateStatus(app.id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="btn-secondary"
                          style={{ display: "flex", alignItems: "center", gap: "0.25rem", padding: "0.3rem 0.6rem", fontSize: "0.75rem" }}
                          onClick={() => setSelectedApplicant(app)}
                        >
                          <FiEye /> View Pitch
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Applicant Detail Dialog / Modal */}
      {selectedApplicant && (
        <div className="modal-overlay" onClick={() => setSelectedApplicant(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="job-details-close" onClick={() => setSelectedApplicant(null)}>
              <FiEye />
            </button>

            <h3 className="modal-title">Candidate Profile</h3>
            <p className="modal-subtitle">Applied for {selectedApplicant.jobTitle} at {selectedApplicant.company}</p>

            <div className="form-group" style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "1rem" }}>
              <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Contact Details</h4>
              <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                <FiMail /> {selectedApplicant.email}
              </p>
              {selectedApplicant.portfolio && (
                <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", color: "var(--primary)", marginTop: "0.25rem" }}>
                  <FiLink /> <a href={selectedApplicant.portfolio} target="_blank" rel="noreferrer">{selectedApplicant.portfolio}</a>
                </p>
              )}
            </div>

            <div className="form-group" style={{ borderBottom: "1px solid var(--border-color)", padding: "1rem 0" }}>
              <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Attached Documents</h4>
              <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                <FiFileText style={{ color: "var(--primary)" }} /> {selectedApplicant.resumeName || "uploaded_resume.pdf"}
              </p>
            </div>

            <div className="form-group" style={{ paddingTop: "1rem" }}>
              <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Cover Letter / Pitch</h4>
              <p style={{
                color: "var(--text-secondary)",
                fontSize: "0.9rem",
                lineHeight: "1.5",
                whiteSpace: "pre-wrap",
                backgroundColor: "var(--bg-primary)",
                padding: "1rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)"
              }}>
                {selectedApplicant.coverLetter}
              </p>
            </div>

            <div className="modal-actions" style={{ marginTop: "1.5rem" }}>
              <button className="btn-primary-sm" onClick={() => setSelectedApplicant(null)}>
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

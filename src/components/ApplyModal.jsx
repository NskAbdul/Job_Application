import React, { useState, useRef } from "react";
import { FiX, FiUploadCloud, FiFileText, FiTrash2 } from "react-icons/fi";
import applyBanner from "../assets/apply_banner.png";

export default function ApplyModal({ job, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    portfolio: "",
    coverLetter: ""
  });
  
  const [resumeName, setResumeName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  if (!job) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);
    setResumeName(file.name);

    // Simulate file upload progress
    const totalTime = 1200; // 1.2 seconds
    const intervalTime = 100;
    const step = 100 / (totalTime / intervalTime);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          if (errors.resume) {
            setErrors((prevErr) => ({ ...prevErr, resume: "" }));
          }
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, intervalTime);
  };

  const triggerFileSelect = () => {
    if (!uploading) {
      const name = formData.fullName.trim()
        ? `${formData.fullName.trim().replace(/\s+/g, "_")}_Resume.pdf`
        : "Jane_Doe_Resume.pdf";
      
      setUploading(true);
      setUploadProgress(0);
      setResumeName(name);

      const totalTime = 1000;
      const intervalTime = 100;
      const step = 100 / (totalTime / intervalTime);

      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploading(false);
            if (errors.resume) {
              setErrors((prevErr) => ({ ...prevErr, resume: "" }));
            }
            return 100;
          }
          return Math.min(prev + step, 100);
        });
      }, intervalTime);
    }
  };

  const removeResume = (e) => {
    e.stopPropagation();
    setResumeName("");
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = "Please write a cover letter or pitch";
    }

    if (!resumeName) {
      newErrors.resume = "Please upload your resume";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (uploading) return; // Prevent submitting during file upload
    
    if (validate()) {
      onSubmit({
        ...formData,
        resumeName,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content split-modal" onClick={(e) => e.stopPropagation()}>
        <button className="job-details-close" onClick={onClose} aria-label="Close modal">
          <FiX />
        </button>

        <div className="modal-image-sidebar">
          <img src={applyBanner} alt="Workspace Illustration" className="modal-sidebar-img" />
          <div className="modal-sidebar-overlay">
            <h3>Start Your Journey</h3>
            <p>Applying for <strong>{job.title}</strong> at <strong>{job.company}</strong></p>
            <p className="modal-sidebar-hint">Fill out the details, upload your CV profile, and click submit to apply directly.</p>
          </div>
        </div>

        <div className="modal-form-container">
          <h3 className="modal-title">Apply for {job.title}</h3>
          <p className="modal-subtitle">at {job.company}</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className="form-control"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleInputChange}
              />
              {errors.fullName && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{errors.fullName}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {errors.email && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{errors.email}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="portfolio">Portfolio / LinkedIn (Optional)</label>
                <input
                  type="url"
                  id="portfolio"
                  name="portfolio"
                  className="form-control"
                  placeholder="https://myportfolio.dev"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Resume / CV *</label>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />

              {!resumeName && !uploading && (
                <div className="file-upload-container" onClick={triggerFileSelect}>
                  <FiUploadCloud className="file-upload-icon" />
                  <p className="file-upload-text">
                    <span>Click to upload</span> or drag and drop
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                    PDF, DOC, DOCX up to 10MB
                  </p>
                </div>
              )}

              {uploading && (
                <div className="file-upload-container" style={{ cursor: "default" }}>
                  <FiFileText className="file-upload-icon" style={{ color: "var(--primary)" }} />
                  <div className="upload-progress-wrapper">
                    <div className="upload-progress-info">
                      <span>Uploading {resumeName}...</span>
                      <span>{Math.round(uploadProgress)}%</span>
                    </div>
                    <div className="progress-bar-bg">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {resumeName && !uploading && (
                <div className="file-uploaded-item">
                  <span className="file-uploaded-name">
                    <FiFileText />
                    {resumeName}
                  </span>
                  <button
                    type="button"
                    className="file-remove-btn"
                    onClick={removeResume}
                    title="Remove resume"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              )}
              
              {errors.resume && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{errors.resume}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="coverLetter">Cover Letter / Why should we hire you? *</label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                className="form-control"
                placeholder={`Introduce yourself and describe why you are a great fit for ${job.company}...`}
                value={formData.coverLetter}
                onChange={handleInputChange}
              ></textarea>
              {errors.coverLetter && <span style={{ color: "var(--danger)", fontSize: "0.8rem" }}>{errors.coverLetter}</span>}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={onClose}
                disabled={uploading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary-sm"
                style={{ padding: "0.6rem 1.5rem" }}
                disabled={uploading}
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useMemo } from "react";
import { initialJobs } from "./data/initialJobs";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import JobsPage from "./pages/JobsPage";
import Applications from "./pages/Applications";
import Employer from "./pages/Employer";
import ApplyModal from "./components/ApplyModal";
import { ToastContainer } from "./components/Toast";
import "./App.css";

export default function App() {
  // --- Global States ---
  const [activeTab, setActiveTab] = useState("jobs");
  
  useEffect(() => {
    document.title = "JobHub | Find Your Next Career Milestone";
  }, []);
  
  const [jobs, setJobs] = useState(() => {
    const localData = localStorage.getItem("jobhub_jobs") || localStorage.getItem("antigravity_jobs");
    return localData ? JSON.parse(localData) : initialJobs;
  });

  const [applications, setApplications] = useState(() => {
    const localData = localStorage.getItem("jobhub_applications") || localStorage.getItem("antigravity_applications");
    return localData ? JSON.parse(localData) : [];
  });

  const [toasts, setToasts] = useState([]);
  
  // Candidate Search Filters
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [selectedDept, setSelectedDept] = useState("All");

  // Selected Detail views & Modals
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyingJob, setApplyingJob] = useState(null);

  // --- Sync States with LocalStorage ---
  useEffect(() => {
    localStorage.setItem("jobhub_jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem("jobhub_applications", JSON.stringify(applications));
  }, [applications]);

  // --- Toast Handlers ---
  const addToast = (message, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Dynamic Search Options ---
  const locations = useMemo(() => {
    const locs = jobs.map((job) => job.location);
    return [...new Set(locs)].sort();
  }, [jobs]);

  const departments = useMemo(() => {
    const depts = jobs.map((job) => job.department);
    return [...new Set(depts)].sort();
  }, [jobs]);

  // --- Jobs Filtering ---
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.description.toLowerCase().includes(search.toLowerCase());
      
      const matchLocation = location === "All" || job.location === location;
      const matchDept = selectedDept === "All" || job.department === selectedDept;

      return matchSearch && matchLocation && matchDept;
    });
  }, [jobs, search, location, selectedDept]);

  // --- Candidate Application Actions ---
  const handleApplySubmit = (appDetails) => {
    const newApplication = {
      id: `app-${Date.now()}`,
      jobId: appDetails.jobId,
      jobTitle: appDetails.jobTitle,
      company: appDetails.company,
      logoColor: applyingJob.logoColor,
      fullName: appDetails.fullName,
      email: appDetails.email,
      portfolio: appDetails.portfolio,
      coverLetter: appDetails.coverLetter,
      resumeName: appDetails.resumeName,
      appliedDate: new Date().toISOString(),
      status: "Pending" // Initial state
    };

    setApplications((prev) => [newApplication, ...prev]);
    setApplyingJob(null);
    addToast(`Successfully applied for ${appDetails.jobTitle}!`, "success");
  };

  const handleWithdrawApplication = (appId) => {
    const appToWithdraw = applications.find((app) => app.id === appId);
    setApplications((prev) => prev.filter((app) => app.id !== appId));
    addToast(
      `Withdrew application for ${appToWithdraw ? appToWithdraw.jobTitle : "job"}.`,
      "warning"
    );
  };

  // --- Recruiter / Admin Actions ---
  const handleAddJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleDeleteJob = (jobId) => {
    const jobToDelete = jobs.find((j) => j.id === jobId);
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
    
    // Clean up applications for that job
    setApplications((prev) => prev.filter((app) => app.jobId !== jobId));
    
    if (selectedJob && selectedJob.id === jobId) {
      setSelectedJob(null);
    }
    
    addToast(
      `Removed job listing: ${jobToDelete ? jobToDelete.title : "Job Posting"}.`,
      "danger"
    );
  };

  const handleUpdateStatus = (appId, newStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status: newStatus } : app))
    );
    addToast(`Candidate application status updated to: ${newStatus}`, "success");
  };

  // --- View Helpers ---
  const handleGoToJobs = () => {
    setActiveTab("jobs");
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        jobsCount={jobs.length}
        appsCount={applications.length}
      />

      {/* Hero Search Section - Rendered only on the core job search page */}
      {activeTab === "jobs" && (
        <Hero
          search={search}
          setSearch={setSearch}
          location={location}
          setLocation={setLocation}
          selectedDept={selectedDept}
          setSelectedDept={setSelectedDept}
          locations={locations}
          departments={departments}
        />
      )}

      {/* Main Page Content */}
      <main className="main-content">
        {activeTab === "jobs" && (
          <JobsPage
            filteredJobs={filteredJobs}
            applications={applications}
            selectedJob={selectedJob}
            setSelectedJob={setSelectedJob}
            onApplyClick={() => setApplyingJob(selectedJob)}
          />
        )}

        {activeTab === "applications" && (
          <Applications
            applications={applications}
            onWithdraw={handleWithdrawApplication}
            onGoToJobs={handleGoToJobs}
          />
        )}

        {activeTab === "employer" && (
          <Employer
            jobs={jobs}
            applications={applications}
            onAddJob={handleAddJob}
            onUpdateStatus={handleUpdateStatus}
            onDeleteJob={handleDeleteJob}
            onAddToast={addToast}
          />
        )}
      </main>

      {/* Application Form Dialog overlay */}
      {applyingJob && (
        <ApplyModal
          job={applyingJob}
          onClose={() => setApplyingJob(null)}
          onSubmit={handleApplySubmit}
        />
      )}

      {/* Alert Banner System */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
}

import React from "react";
import JobCard from "../components/JobCard";
import JobDetails from "../components/JobDetails";
import { FiAlertCircle } from "react-icons/fi";

export default function JobsPage({
  filteredJobs,
  applications,
  selectedJob,
  setSelectedJob,
  onApplyClick
}) {
  const getJobApplication = (jobId) => {
    return applications.find((app) => app.jobId === jobId);
  };

  return (
    <div className="jobs-layout">
      <div className={`jobs-list-container ${selectedJob ? "list-layout" : "grid-layout"}`}>
        <div className="jobs-count">
          {filteredJobs.length === 1
            ? "1 job opening found"
            : `${filteredJobs.length} job openings found`}
        </div>
        
        {filteredJobs.length === 0 ? (
          <div className="no-data">
            <FiAlertCircle className="no-data-icon" />
            <h3>No jobs match your search</h3>
            <p>Try adjusting your search keywords, location filters, or category tags.</p>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSelected={selectedJob && selectedJob.id === job.id}
              onClick={() => setSelectedJob(job)}
              application={getJobApplication(job.id)}
            />
          ))
        )}
      </div>

      {selectedJob && (
        <JobDetails
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onApplyClick={onApplyClick}
          application={getJobApplication(selectedJob.id)}
        />
      )}
    </div>
  );
}

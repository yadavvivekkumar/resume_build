import React from "react";
import ResumeCreate from "../components/ResumeCreate";

function ResumePage() {
  return (
    <div className="resume-page">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12">
            {/* Page Header */}
            <div className="text-center mb-5">
              <h2 className="display-4 fw-bold text-primary mb-3">
                Create Your Resume
              </h2>
              <p className="lead text-muted">
                Build a professional resume in minutes with our easy-to-use builder
              </p>
              <hr className="w-25 mx-auto border-primary border-2 opacity-75" />
            </div>

            {/* Resume Create Component */}
            <div className="card shadow-lg border-0">
              <div className="card-body p-4 p-md-5">
                <ResumeCreate />
              </div>
            </div>

            {/* Optional: Help Section */}
            <div className="alert alert-info mt-4 border-0 shadow-sm" role="alert">
              <div className="d-flex align-items-center">
                <i className="bi bi-info-circle-fill me-2 fs-4"></i>
                <div>
                  <strong>Tip:</strong> Fill out all sections carefully to create a comprehensive resume that stands out to employers.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumePage;

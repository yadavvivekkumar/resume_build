import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const user = localStorage.getItem("auth");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  return (
    <div className="dashboard min-vh-100 bg-light">
      {user ? (
        <div className="container py-5">
          {/* Header Section */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h2 className="display-5 fw-bold text-primary mb-2">
                    <i className="bi bi-speedometer2 me-2"></i>
                    Dashboard
                  </h2>
                  <p className="text-muted mb-0">Welcome back! Manage your resumes and profile.</p>
                </div>
                <button
                  className="btn btn-outline-danger"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <i className="bi bi-file-earmark-text-fill fs-1 text-primary"></i>
                  </div>
                  <h3 className="fs-2 fw-bold mb-1">5</h3>
                  <p className="text-muted mb-0">Total Resumes</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <i className="bi bi-download fs-1 text-success"></i>
                  </div>
                  <h3 className="fs-2 fw-bold mb-1">12</h3>
                  <p className="text-muted mb-0">Downloads</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body text-center p-4">
                  <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <i className="bi bi-eye-fill fs-1 text-info"></i>
                  </div>
                  <h3 className="fs-2 fw-bold mb-1">48</h3>
                  <p className="text-muted mb-0">Profile Views</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="row mb-5">
            <div className="col-12">
              <h3 className="fw-bold mb-4">
                <i className="bi bi-lightning-charge-fill text-warning me-2"></i>
                Quick Actions
              </h3>
              <div className="row g-3">
                <div className="col-md-6 col-lg-3">
                  <Link to="/create" className="text-decoration-none">
                    <div className="card border-0 shadow-sm h-100 hover-card">
                      <div className="card-body text-center p-4">
                        <i className="bi bi-plus-circle-fill fs-1 text-primary mb-3 d-block"></i>
                        <h5 className="card-title mb-2">Create Resume</h5>
                        <p className="card-text text-muted small">Build a new professional resume</p>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="col-md-6 col-lg-3">
                  <Link to="/edit" className="text-decoration-none">
                    <div className="card border-0 shadow-sm h-100 hover-card">
                      <div className="card-body text-center p-4">
                        <i className="bi bi-pencil-square fs-1 text-success mb-3 d-block"></i>
                        <h5 className="card-title mb-2">Edit Profile</h5>
                        <p className="card-text text-muted small">Update your information</p>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="col-md-6 col-lg-3">
                  <Link to="/templates" className="text-decoration-none">
                    <div className="card border-0 shadow-sm h-100 hover-card">
                      <div className="card-body text-center p-4">
                        <i className="bi bi-collection-fill fs-1 text-info mb-3 d-block"></i>
                        <h5 className="card-title mb-2">Templates</h5>
                        <p className="card-text text-muted small">Browse resume templates</p>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="col-md-6 col-lg-3">
                  <Link to="/settings" className="text-decoration-none">
                    <div className="card border-0 shadow-sm h-100 hover-card">
                      <div className="card-body text-center p-4">
                        <i className="bi bi-gear-fill fs-1 text-secondary mb-3 d-block"></i>
                        <h5 className="card-title mb-2">Settings</h5>
                        <p className="card-text text-muted small">Manage your preferences</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Resumes */}
          <div className="row">
            <div className="col-12">
              <h3 className="fw-bold mb-4">
                <i className="bi bi-clock-history me-2 text-primary"></i>
                Recent Resumes
              </h3>
              <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead className="bg-light">
                        <tr>
                          <th className="border-0 py-3 px-4">Resume Name</th>
                          <th className="border-0 py-3">Created</th>
                          <th className="border-0 py-3">Status</th>
                          <th className="border-0 py-3 text-end px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-3 px-4">
                            <i className="bi bi-file-earmark-text me-2 text-primary"></i>
                            <strong>Software Developer Resume</strong>
                          </td>
                          <td className="py-3">Oct 24, 2025</td>
                          <td className="py-3">
                            <span className="badge bg-success">Complete</span>
                          </td>
                          <td className="py-3 text-end px-4">
                            <button className="btn btn-sm btn-outline-primary me-2">
                              <i className="bi bi-eye"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-secondary me-2">
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-danger">
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4">
                            <i className="bi bi-file-earmark-text me-2 text-primary"></i>
                            <strong>Full Stack Java Resume</strong>
                          </td>
                          <td className="py-3">Oct 20, 2025</td>
                          <td className="py-3">
                            <span className="badge bg-warning text-dark">Draft</span>
                          </td>
                          <td className="py-3 text-end px-4">
                            <button className="btn btn-sm btn-outline-primary me-2">
                              <i className="bi bi-eye"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-secondary me-2">
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-danger">
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4">
                            <i className="bi bi-file-earmark-text me-2 text-primary"></i>
                            <strong>Internship Resume</strong>
                          </td>
                          <td className="py-3">Oct 15, 2025</td>
                          <td className="py-3">
                            <span className="badge bg-success">Complete</span>
                          </td>
                          <td className="py-3 text-end px-4">
                            <button className="btn btn-sm btn-outline-primary me-2">
                              <i className="bi bi-eye"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-secondary me-2">
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-danger">
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tips Section */}
          <div className="row mt-5">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm bg-primary text-white">
                <div className="card-body p-4">
                  <h5 className="card-title mb-3">
                    <i className="bi bi-lightbulb-fill me-2"></i>
                    Resume Tips
                  </h5>
                  <ul className="mb-0 ps-3">
                    <li className="mb-2">Keep your resume to 1-2 pages</li>
                    <li className="mb-2">Use action verbs to describe achievements</li>
                    <li className="mb-2">Customize resume for each job application</li>
                    <li className="mb-0">Include relevant keywords from job description</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow-sm bg-success text-white">
                <div className="card-body p-4">
                  <h5 className="card-title mb-3">
                    <i className="bi bi-trophy-fill me-2"></i>
                    Profile Strength
                  </h5>
                  <p className="mb-2">Your profile is <strong>85% complete</strong></p>
                  <div className="progress mb-3" style={{ height: '10px' }}>
                    <div
                      className="progress-bar bg-white"
                      role="progressbar"
                      style={{ width: '85%' }}
                      aria-valuenow="85"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                  <small>Add more projects to reach 100%!</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="container min-vh-100 d-flex align-items-center justify-content-center">
          <div className="text-center">
            <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex p-4 mb-4">
              <i className="bi bi-lock-fill fs-1 text-warning"></i>
            </div>
            <h2 className="fw-bold mb-3">Access Restricted</h2>
            <p className="text-muted mb-4">
              Please log in to access your dashboard and manage your resumes.
            </p>
            <Link to="/login" className="btn btn-primary btn-lg px-5">
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Login to Continue
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

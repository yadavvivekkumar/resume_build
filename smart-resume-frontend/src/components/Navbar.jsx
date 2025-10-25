import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container-fluid px-4">
        {/* Brand/Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <i className="bi bi-file-earmark-person-fill me-2 fs-4"></i>
          <span className="fw-bold fs-5">Smart Resume</span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <Link to="/" className="nav-link px-3 py-2">
                <i className="bi bi-house-door me-1"></i>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard" className="nav-link px-3 py-2">
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/create" className="nav-link px-3 py-2">
                <i className="bi bi-plus-circle me-1"></i>
                Create Resume
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="btn btn-light text-primary px-4 py-2">
                <i className="bi bi-box-arrow-in-right me-1"></i>
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

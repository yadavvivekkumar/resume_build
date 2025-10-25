import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

function HomePage() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4 mb-3">Welcome to Smart Resume Builder</h1>
      <p className="lead mb-4">Create professional resumes easily and download as PDF.</p>
      <div className="d-flex justify-content-center gap-3">
        <Link to="/create" className="btn btn-primary">Create Resume</Link>
        <Link to="/dashboard" className="btn btn-secondary">Dashboard</Link>
        <Link to="/login" className="btn btn-outline-dark">Login</Link>
      </div>
    </div>
  );
}

export default HomePage;
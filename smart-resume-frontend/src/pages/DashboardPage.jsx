import React from "react";
import Dashboard from "../components/Dashboard";

function DashboardPage() {
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Dashboard</h4>
            </div>
            <div className="card-body">
              <Dashboard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
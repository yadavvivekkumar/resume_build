import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import ResumePage from "./pages/ResumePage";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import "./app.css";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/create" element={<ResumePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

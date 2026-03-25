import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./components/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

// Global Chart Configuration
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

ChartJS.defaults.font.family = "'Inter', sans-serif";
ChartJS.defaults.color = "#94a3b8";
ChartJS.defaults.plugins.tooltip.backgroundColor = "#1e293b";
ChartJS.defaults.plugins.tooltip.padding = 12;
ChartJS.defaults.plugins.tooltip.cornerRadius = 8;

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("tw_theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("tw_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("tw_theme", "light");
    }
  }, [darkMode]);

  const themeProps = { darkMode, setDarkMode };

  return (
    <div className="font-sans">
      <Routes>
        <Route path="/" element={<LoginPage {...themeProps} />} />
        <Route path="/signup" element={<SignupPage {...themeProps} />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard {...themeProps} />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
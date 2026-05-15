import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import AddFacility from "./pages/AddFacility";
import CourseForm from "./pages/CourseForm";
import Student from "./pages/Student";

import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import AddSuccessStory from "./pages/AddSuccessStory";


function Layout({ children, onSearch }) {
  return (
    <>
      <Navbar onSearch={onSearch} />

      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          {children}
        </div>
      </div>
    </>
  );
}

function AppWrapper() {
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();

  // 👉 check if login page
  const isLoginPage = location.pathname === "/login";

  return (
    <>
      <Routes>

        {/* LOGIN PAGE (NO NAVBAR/SIDEBAR) */}
        <Route path="/login" element={<AdminLogin />} />

        {/* ALL PROTECTED ROUTES */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              {!isLoginPage && (
                <Layout onSearch={setSearchTerm}>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/student" element={<Student searchTerm={searchTerm} />} />
                   <Route path="/add-facility" element={<AddFacility />} />
                    <Route path="/add-success-story" element={<AddSuccessStory />} />
                    <Route path="/courseForm" element={<CourseForm />} />
                  </Routes>
                </Layout>
              )}
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
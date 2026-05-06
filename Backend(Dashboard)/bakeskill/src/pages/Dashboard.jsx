import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import DashboardCards from "../components/DashboardCards";
import MonthlyChart from "../components/MonthlyChart";

function Dashboard({ searchTerm = "" }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 🔐 Check login first
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (!isAdmin) {
      navigate("/login"); // ❌ not logged in
    }
  }, [navigate]);

  // 📡 Fetch data
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admission");

      console.log("API RESPONSE:", res.data);

      if (Array.isArray(res.data)) {
        setStudents(res.data);
      } else if (Array.isArray(res.data.data)) {
        setStudents(res.data.data);
      } else {
        setStudents([]);
      }

      setLoading(false);
    } catch (err) {
      console.log("API ERROR:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 🔍 Filter logic
  const filteredStudents = students.filter((s) => {
    const name = s.nameEnglish || "";
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div>
      <h2>Dashboard</h2>

      {/* ⏳ Loading */}
      {loading ? (
        <h3>Loading data... ⏳</h3>
      ) : filteredStudents.length === 0 ? (
        <h3 style={{ color: "red" }}>No students found 😢</h3>
      ) : (
        <>
          <DashboardCards totalStudents={filteredStudents.length} />
          <MonthlyChart students={filteredStudents} />
        </>
      )}
    </div>
  );
}

export default Dashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

const Certificates = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admission");

      if (Array.isArray(res.data)) setStudents(res.data);
      else if (Array.isArray(res.data.data)) setStudents(res.data.data);
      else setStudents([]);
    } catch (error) {
      console.log(error);
    }
  };

  // 🎓 BATCH COMPLETE (ALL STUDENTS UPDATE)
  const completeBatch = async () => {
    try {
      await axios.patch("http://localhost:8000/api/admission/complete-batch");

      fetchStudents(); // refresh UI
    } catch (error) {
      console.log(error);
    }
  };

  const completed = students.filter((s) => s.status === "Complete").length;
  const pending = students.length - completed;

  const chartData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending }
  ];

  const COLORS = ["#22c55e", "#f59e0b"];

  return (
    <div style={pageStyle}>

      <h2>📜 Certificates Dashboard</h2>

      {/* 🎓 BATCH BUTTON */}
      <button onClick={completeBatch} style={batchBtn}>
        🎓 Mark Entire Batch as Completed
      </button>

      {/* CARDS */}
      <div style={cardRow}>

        <div style={cardStyle}>
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div style={cardStyle}>
          <h2 style={{ color: "green" }}>{completed}</h2>
          <p>Certificates Generated</p>
        </div>

        <div style={cardStyle}>
          <h2 style={{ color: "orange" }}>{pending}</h2>
          <p>Pending</p>
        </div>

      </div>

      {/* PIE CHART */}
      <div style={boxStyle}>
        <h3>Batch Status Overview</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* TABLE */}
      <div style={boxStyle}>
        <h3>Student Status</h3>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{s.nameEnglish}</td>
                <td>{s.training}</td>

                <td style={{ color: s.status === "Complete" ? "green" : "orange" }}>
                  {s.status || "Pending"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

/* 🎨 STYLES */

const pageStyle = {
  padding: "30px",
  background: "#f4f6f8",
  minHeight: "100vh"
};

const batchBtn = {
  backgroundColor: "orange",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  margin: "10px 0 20px 0"
};

const cardRow = {
  display: "flex",
  gap: "15px",
  marginBottom: "20px"
};

const cardStyle = {
  flex: 1,
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const boxStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "center"
};

export default Certificates;
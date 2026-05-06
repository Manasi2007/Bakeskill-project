import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card } from "react-bootstrap";
import { FaBook } from "react-icons/fa";

const Courses = () => {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

 const fetchStudents = async () => {
  try {
    const res = await axios.get("http://localhost:8000/api/admission");

    console.log("COURSES DATA:", res.data); // 👈 debug

    // ✅ FIX
    if (Array.isArray(res.data)) {
      setStudents(res.data);
    } else if (Array.isArray(res.data.data)) {
      setStudents(res.data.data);
    } else {
      setStudents([]);
    }

  } catch (error) {
    console.log("Error fetching students:", error);
  }
};

  const courses = [
    { name: "Yeast Product Training", duration: "2 Weeks" },
    { name: "Puff Product Training", duration: "2 Weeks" },
    { name: "Biscuit and cookies Training", duration: "3 Weeks" },
    { name: "Cakes Training", duration: "1 Week" }
  ];

  const getStudentCount = (courseName) => {
    return students.filter(
      (s) =>
        s.course &&
        s.course.toLowerCase().includes(courseName.split(" ")[0].toLowerCase())
    ).length;
  };

  const maxStudents =
    Math.max(...courses.map((c) => getStudentCount(c.name))) || 1;

  return (
    <Container fluid className="p-4" style={{ background: "#f5f7fa", minHeight: "100vh" }}>

      <h2 className="mb-4">Courses</h2>

      <Card className="shadow p-4" style={{ borderRadius: "15px", maxWidth: "750px" }}>
        <h4 className="mb-4">Course Admissions</h4>

        {courses.map((c, index) => {
          const count = getStudentCount(c.name);
          const percent = (count / maxStudents) * 100;

          return (
            <div key={index} className="mb-4">

              {/* 🔥 TOP ROW */}
              <div className="d-flex justify-content-between align-items-center">
                
                <div className="d-flex align-items-center gap-2">
                  <FaBook color={index % 2 === 0 ? "#2563eb" : "#ff5722"} />
                  <span style={{ fontWeight: "500" }}>{c.name}</span>
                </div>

                <span style={{ fontWeight: "500" }}>
                  {count} ({Math.round(percent)}%)
                </span>

              </div>

              {/* 🔥 PROGRESS BAR */}
              <div
                style={{
                  height: "10px",
                  background: "#e0e0e0",
                  borderRadius: "6px",
                  marginTop: "8px",
                  overflow: "hidden"
                }}
              >
                <div
                  style={{
                    width: `${percent}%`,
                    height: "100%",
                    background:
                      index % 2 === 0 ? "#2563eb" : "#ff5722",
                    borderRadius: "6px",
                    transition: "0.6s ease"
                  }}
                ></div>
              </div>

            </div>
          );
        })}
      </Card>

    </Container>
  );
};

export default Courses;
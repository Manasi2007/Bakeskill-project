import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function DashboardCards({ totalStudents }) {
  const data = [
    { title: "Total Students", value: totalStudents || 0, color: "#3b82f6" },
    { title: "Total Courses", value: 0, color: "#ef4444" },
    { title: "Certificates", value: 0, color: "#8b5cf6" },
     { title: "Learning", value: totalStudents || 0, color: "#facc15" },
  ];

  return (
    <div className="cards-container">
      {data.map((item, index) => (
        <div className="card" key={index}>
          <h3>{item.title}</h3>

          <div className="progress-circle">
            <CircularProgressbar
              value={item.value}
              text={`${item.value}%`}
              styles={buildStyles({
                pathColor: item.color,
                textColor: "#333",
                trailColor: "#eee",
              })}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
// ============================================================
// FILE 1: Facilities.jsx  — navigate madhe key use karo
// ============================================================

import React, { useState } from "react";
import "../assets/CSS/Facilities.css";
import { useNavigate } from "react-router-dom";

import center from "../assets/images/Facilities/center.jpg";
import trainer from "../assets/images/Facilities/trainer.jpg";
import training from "../assets/images/Facilities/training.jpg";
import industry from "../assets/images/Facilities/industryvisit.jpg";
import certificate from "../assets/images/Facilities/certificate.jpg";
import bakerylab from "../assets/images/Facilities/bakerylab.jpg";
import hostel from "../assets/images/Facilities/hostel.jpg";

const Facilities = () => {
  const [hideText, setHideText] = useState(false);
  const navigate = useNavigate();

  const facilitiesData = [
    { img: trainer,     title: "Expert Trainers",   desc: "Professional baking guidance", key: "expert_trainers"    },
    { img: training,    title: "Practical Training", desc: "Hands-on baking practice",    key: "practical_training" },
    { img: industry,    title: "Industry Visit",     desc: "Real industry exposure",       key: "industry_visit"     },
    { img: certificate, title: "Certificate",        desc: "Recognized certification",     key: "certificate"        },
    { img: bakerylab,   title: "Modern Lab",         desc: "Advanced bakery lab",          key: "modern_lab"         },
    { img: hostel,      title: "Hostel Facility",    desc: "Comfortable student stay",     key: "hostel_facility"    },
  ];

  return (
    <div className="fac-page-main">
      <div className="fac-page-circle">

        {/* Center */}
        <div className="fac-page-center" onClick={() => setHideText(!hideText)}>
          <img src={center} alt="" />
          {!hideText && (
            <div className="fac-page-title">
              <h2>Our Facilities</h2>
              <p>For Students</p>
            </div>
          )}
        </div>

        {/* Cards */}
        {facilitiesData.map((item, i) => (
          <div className={`fac-page-card fac-page-card-${i}`} key={i}>

            <img src={item.img} alt="" />

            <div className="fac-page-overlay">
              <p>{item.title}</p>
            </div>

            <div className="fac-page-overlay">
              <p>{item.desc}</p>
            </div>

            {/* ✅ FIX: item.title cha nahi, item.key use karo */}
            <button
              className="fac-page-btn"
              onClick={() => navigate(`/Facility/${item.key}`)}
            >
              Visit
            </button>

            <div className="fac-page-text">
              {item.title}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Facilities;



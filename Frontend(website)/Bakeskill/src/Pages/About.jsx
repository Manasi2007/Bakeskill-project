import { Container, Row, Col } from "react-bootstrap";
import { useState } from "react";
import { FaAward, FaUsers, FaBreadSlice, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../assets/CSS/About.css";
import certificate from "../assets/images/About/certificate.jpeg";

import video1 from "../assets/videos/video1.mp4";
import video2 from "../assets/videos/video2.mp4";
import video3 from "../assets/videos/video3.mp4";

import thumb1 from "../assets/images/About/thumbnail1.jpeg";
import thumb2 from "../assets/images/About/thumbnail2.jpeg";
import thumb3 from "../assets/images/About/thumbnail3.jpeg";

function About() {

  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="about-page">

      {/* HERO */}
      <div className="about-hero">
        <div className="hero-content">
          <Container>
            <h1>BakeSkill</h1>
            <p>Professional Bakery & Pastry Training Institute</p>
          </Container>
        </div>
      </div>

      {/* TRAINER */}
      <div className="trainer-section py-5">
        <Container>
          <h2 className="trainer-title text-center mb-5">Our Trainer</h2>

          <Row className="align-items-center">
            <Col lg={6}>
              <img src={certificate} className="certificate-img" />
            </Col>

            <Col lg={6}>
              <div className="trainer-info">
                <h3>Chef Amol Chintaman Borse</h3>

                <p className="trainer-degree">
                  M.Tech (Food Safety and Quality Management) 
                </p>
                <p className="trainer-org">
                  Professional Training Associate (PTA) - KVIC
                </p>
                 <p className="trainer-inst">
                  Dr. B.R. Ambedkar institute of Rural Technology and Management, Nashik 
                 </p>
                 <p>
                  Khadi and Village Industries Commission (Ministry of MSME, Govt. of India)
                 </p>
                 <p>
                  Our trainer is a professional bakery expert with many years of Experience in
                   cake baking, pastry making and bread baking.
                 </p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* SUCCESS SECTION */}
      <div className="success-section">
        <Container>
          <h2 className="success-title text-center">Success Stories</h2>

          <Row>

            {/* CARD 1 */}
            <Col md={4}>
              <div className="video-card">
                <div className="video-thumb" onClick={() => setActiveVideo(video1)}>
                  <img src={thumb1} />
                  <div className="play-btn">▶</div>
                </div>
                <h4>Pranjal Foods</h4>
                <h5> MFG OF HIGH CLASS BAKERY PRODUCT</h5>
              </div>
            </Col>

            {/* CARD 2 */}
            <Col md={4}>
              <div className="video-card">
                <div className="video-thumb" onClick={() => setActiveVideo(video2)}>
                  <img src={thumb2} />
                  <div className="play-btn">▶</div>
                </div>
                <h4>Khari Ghar</h4>
                <h5>SPECIAL KHARI BAKERS</h5>
              </div>
            </Col>

            {/* CARD 3 */}
            <Col md={4}>
              <div className="video-card">
                <div className="video-thumb" onClick={() => setActiveVideo(video3)}>
                  <img src={thumb3} />
                  <div className="play-btn">▶</div>
                </div>
                <h4>Pav Bakery</h4>
                <h5>AAPLYA MANSANCHI, AAPLI BAKERY</h5>
              </div>
            </Col>
            
          </Row>


          {/* VIEW MORE */}
          <div className="text-center mt-4">
            <Link to="/success-gallery">
              <button className="orange-btn">View More</button>
            </Link>
          </div>

        </Container>
      </div>

      {/* ✅ SINGLE VIDEO MODAL (IMPORTANT) */}
     {activeVideo && (
  <div
    className="video-modal"
    onClick={() => setActiveVideo(null)}
  >
    <div
      className="video-box"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="close-btn"
        onClick={() => setActiveVideo(null)}
      >
        ✖
      </button>

      <video autoPlay controls className="modal-video">
        <source src={activeVideo} type="video/mp4" />
      </video>
    </div>
  </div>
)}
      {/* WHY CHOOSE SECTION */}
<div className="why-section py-5">
  <Container>

    <h2 className="text-center mb-5 why-title">
      Why Choose BakeSkill?
    </h2>

    <Row>

      <Col md={3}>
        <div className="about-card text-center">
          <FaAward className="feature-icon"/>
          <h5>Certified Course</h5>
          <p>Industry recognized bakery certification.</p>
        </div>
      </Col>

      <Col md={3}>
        <div className="about-card text-center">
          <FaUsers className="feature-icon"/>
          <h5>Expert Trainer</h5>
          <p>Learn from professional bakery chefs.</p>
        </div>
      </Col>

      <Col md={3}>
        <div className="about-card text-center">
          <FaBreadSlice className="feature-icon"/>
          <h5>Eggless Baking</h5>
          <p>Special focus on eggless bakery products.</p>
        </div>
      </Col>

      <Col md={3}>
        <div className="about-card text-center">
          <FaClock className="feature-icon"/>
          <h5>15 Days Training</h5>
          <p>Complete practical hands-on sessions.</p>
        </div>
      </Col>

    </Row>

  </Container>
</div>

    </div>
  );
}

export default About;
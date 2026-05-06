import { Container, Row, Col, Button } from "react-bootstrap";
import { useState } from "react";
import { FaAward, FaUsers, FaBreadSlice, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../assets/CSS/About.css";
import certificate from "../assets/images/About/certificate.jpeg";

import video1 from "../assets/Videos/video1.mp4";
import video2 from "../assets/Videos/video2.mp4";
import video3 from "../assets/Videos/video3.mp4";

function About(){

  const handlePlay = (e) => {
  const videos = document.querySelectorAll(".video-player");

  videos.forEach((video) => {
    if (video !== e.target) {
      video.pause();
    }
  });

  e.target.play();
};
  return (
    
    <div className="about-page">


      {/* HERO SECTION */}
      <div className="about-hero">
          <div className="hero-content">
        <Container>
          <h1>BakeSkill</h1>
          <p>Professional Bakery & Pastry Training Institute</p>
        </Container>
        </div>
      </div>

<div className="trainer-section py-5">
  <Container>
    <h2 className="trainer-title text-center mb-5">Our Trainer</h2>

    <Row className="align-items-center">

<Col lg={6} md={12}>

  <div className="trainer-images">

    

    {/* Certificate Image */}
    <img
      src={certificate}
      alt="certificate"
      className="certificate-img"
    />

  </div>

</Col>

      {/* RIGHT - INFO */}
      <Col lg={6} md={6} sm={12}>
        <div className="trainer-info">

  <h3>Chef Amol Chintaman Borse</h3>

  <p className="trainer-degree">
    M.Tech (Food Safety & Quality Management)
  </p>

  <p className="trainer-highlight">
    Certified Trainer (PTA - KVIC)
  </p>

  <p>
    Dr. B.R. Ambedkar Institute of Rural Technology & Management, Nashik
  </p>

  <p>
    <b>Expertise:</b> Bakery & Confectionery Training
  </p>

  <p>
    <b>Specialization:</b> Eggless Baking
  </p>
         
          <p>
            Trambak Vidya Mandir Nashik - 422213
          </p>

        </div>
      </Col>

    </Row>
  </Container>
</div>

<div className="success-section">
  <Container>

    <h2 className="success-title text-center">Success Stories</h2>

    <Row>

      {/* Video 1 */}
      <Col lg={4} md={6}>
        <div className="video-card">
          <video
  className="video-player"
  loop
  playsInline
  onMouseEnter={handlePlay}
  onMouseLeave={(e) => e.target.pause()}
   onClick={(e) => e.target.classList.toggle("active-video")}
>
  <source src={video1} type="video/mp4" />
</video>
          <h5 style={{color:"#e85d25"}}>Student Achievement</h5>
          <p>Started own bakery business after training</p>
        </div>
      </Col>

      {/* Video 2 */}
      <Col lg={4} md={6}>
        <div className="video-card">
          <video
  className="video-player"
  loop
  playsInline
  onMouseEnter={handlePlay}
  onMouseLeave={(e) => e.target.pause()}
   onClick={(e) => e.target.classList.toggle("active-video")}
>
  <source src={video2} type="video/mp4" />
</video>
          <h5 style={{color:"#e85d25"}}>Success Journey</h5>
          <p>From beginner to professional baker</p>
        </div>
      </Col>

      {/* Video 3 */}
      <Col lg={4} md={6}>
        <div className="video-card">
          <video
  className="video-player"
  loop
  playsInline
  onMouseEnter={handlePlay}
  onMouseLeave={(e) => e.target.pause()}
   onClick={(e) => e.target.classList.toggle("active-video")}
>
  <source src={video3} type="video/mp4" />
</video>
          <h5 style={{color:"#e85d25"}}>Real Experience</h5>
          <p>Hands-on training and real skills</p>
        </div>
      </Col>

    </Row>

     <div className="text-center mt-4">
  <Link to="/success-gallery">
    <button className="orange-btn">
      View More
    </button>
  </Link>
</div>


  </Container>

</div>

    

      {/* WHY CHOOSE SECTION */}

      <div className="why-section py-5">

        <Container>

          <h2 className="text-center mb-5">Why Choose BakeSkill?</h2>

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
                <h5>Expert Trainers</h5>
                <p>Learn from professional bakery chefs.</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="about-card text-center">
                <FaBreadSlice className="feature-icon"/>
                <h5>Eggless Products</h5>
                <p>Special focus on eggless baking.</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="about-card text-center">
                <FaClock className="feature-icon"/>
                <h5>15 Days Training</h5>
                <p>Complete hands-on practical sessions.</p>
              </div>
            </Col>

          </Row>

        </Container>

      </div>


  
    </div>
  );
}

export default About;
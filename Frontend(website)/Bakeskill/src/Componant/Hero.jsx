import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import heroImg from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center">

          {/* LEFT TEXT */}
          <Col md={6}>
            <h1 className="hero-title">
              Government Bakery Training Course
            </h1>

            <p className="hero-text">
              BakeSkill is a government certified bakery training program under PMEGP that focuses on practical learning and industry skills. The course covers biscuits, cakes, puff and yeast products along with food safety and machinery handling. Students receive hands-on experience and exposure to real bakery production.
            </p>

            <div className="hero-buttons">
               <Link to="/AdmissionForm">
              <Button className="hero-btn-primary">
                Apply for Admission
              </Button>
              </Link>
                 <Link to="/Courses">
              <Button className="hero-btn-outline">
                View Courses
              </Button>
              </Link>
            </div>
          </Col>

          {/* RIGHT IMAGE */}
          <Col md={6} className="text-center">
            <img src={heroImg} alt="Bakery Training" className="hero-image" />
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Hero;
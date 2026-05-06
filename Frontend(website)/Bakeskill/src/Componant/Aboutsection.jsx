import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import aboutImg from "../assets/about.jpg";


function Aboutsection() {
  return (
    <section className="about-section">
      <Container>
        <Row className="align-items-center">

          <Col md={6}>
            <img src={aboutImg} alt="About BakeSkill" className="about-image" />
          </Col>

          <Col md={6}>
            <h5 className="about-subtitle">About BakeSkill</h5>

            <h2 className="about-title">
              Government Certified Bakery Training Program
            </h2>

            <p className="about-text">
              BakeSkill is a skill development initiative designed to train
              students in modern bakery technology. The program focuses on
              practical learning, food safety and real bakery production.
            </p>

            <p className="about-text">
              Students gain hands-on experience in cakes, biscuits, puff and
              yeast products and are prepared for self-employment and bakery jobs.
            </p>
            <Link to="/About">
            <Button className="viewmore-btn">
                 View More
            </Button>
            </Link>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Aboutsection;
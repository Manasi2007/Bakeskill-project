import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../../assets/CSS/PuffProducts.css";
import p_banner from "../../assets/images/Courses/p_banner.webp";

import { FaBreadSlice } from "react-icons/fa";
import { GiCroissant, GiHotMeal } from "react-icons/gi";

const PuffProducts = () => {

  const navigate = useNavigate();

  const products = [
    "Khari",
    "Cream Roll",
    "Vegetable Puff Pastry"
  ];

  const icons = [
    <GiCroissant />,
    <FaBreadSlice />,
    <GiHotMeal />
  ];

  return (
    <>
      {/* ✅ Banner SAME */}
      <div
        className="puff-banner"
        style={{ backgroundImage: `url(${p_banner})` }}
      >
        <div className="banner-text">
          <h1>Puff Products Mastery</h1>
          <p>
            Learn professional puff pastry and bakery snack preparation.
          </p>
        </div>
      </div>

      {/* ✅ WHAT YOU WILL LEARN */}
      <Container className="my-5">
        <h3 className="text-center mb-4">What You Will Learn</h3>

        <Row className="g-3">
          {products.map((item, index) => (
            <Col md={4} sm={6} xs={12} key={index}>

              <div
                className="learn-card"
                onClick={() => navigate("/training")}
              >

                <div className="icon-circle">
                  {icons[index]}
                </div>

                <div>
                  <h6 className="mb-1">{item}</h6>
                  <small>Practical + Theory</small>
                </div>

              </div>

            </Col>
          ))}
        </Row>
      </Container>

      {/* Training Section (unchanged) */}
    </>
  );
};

export default PuffProducts;
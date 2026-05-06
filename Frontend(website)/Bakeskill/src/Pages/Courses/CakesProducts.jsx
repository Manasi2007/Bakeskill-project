import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import "../../assets/CSS/CakesProducts.css";
import cake_banner from "../../assets/images/Courses/banner.jpg";

import { FaBirthdayCake } from "react-icons/fa";
import { GiCupcake } from "react-icons/gi";

const CakesProducts = () => {

  const navigate = useNavigate();

  const cakes = [
    "Black Forest Cake",
    "Vanilla Cake",
    "Cup Cakes"
  ];

  const icons = [
    <FaBirthdayCake />,
    <FaBirthdayCake />,
    <GiCupcake />
  ];

  return (
    <>
      {/* ✅ Banner SAME */}
      <div
        className="cake-banner"
        style={{ backgroundImage:`url(${cake_banner})` }}
      >
        <div className="banner-text">
          <h1>Cake Baking Mastery</h1>
          <p>
            Learn professional cake baking and decoration techniques.
          </p>
        </div>
      </div>

      {/* ✅ WHAT YOU WILL LEARN */}
      <Container className="my-5">

        <h3 className="text-center mb-4">What You Will Learn</h3>

        <Row className="g-3">

          {cakes.map((cake, index) => (
            <Col md={4} sm={6} xs={12} key={index}>

              <div
                className="learn-card"
                onClick={() => navigate("/training")}
              >

                <div className="icon-circle">
                  {icons[index]}
                </div>

                <div>
                  <h6 className="mb-1">{cake}</h6>
                  <small>Practical + Theory</small>
                </div>

              </div>

            </Col>
          ))}

        </Row>

      </Container>

      {/* Training Section unchanged */}
      
    </>
  );
};

export default CakesProducts;
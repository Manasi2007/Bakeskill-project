import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../../assets/CSS/CookiesProducts.css";
import c_banner from "../../assets/images/Courses/c_banner.jpg";

import { FaCookieBite } from "react-icons/fa";
import { GiWheat, GiBowlOfRice } from "react-icons/gi";
import { MdBakeryDining } from "react-icons/md";

const CookiesProducts = () => {

  const products = [
    { name: "Whole Wheat Flour Nankhatai", icon: <FaCookieBite /> },
    { name: "Choco Chips Cookies", icon: <FaCookieBite /> },
    { name: "Osmania Biscuit", icon: <MdBakeryDining /> },
    { name: "Karachi Cookie", icon: <FaCookieBite /> },
    { name: "Ragi Biscuit", icon: <GiWheat /> },
    { name: "Multi Grain Biscuit", icon: <GiWheat /> },
    { name: "Oats Meal Biscuit", icon: <GiBowlOfRice /> },
    { name: "Coconut Cookies", icon: <FaCookieBite /> },
    { name: "Sweet & Salty Biscuit", icon: <MdBakeryDining /> }
  ];

  return (
    <>
      {/* Banner */}
      <div
        className="cookie-banner"
        style={{ backgroundImage: `url(${c_banner})` }}
      >
        <div className="banner-text">
          <h1>Biscuit & Cookies Mastery</h1>
          <p>Learn professional biscuit and cookie baking techniques.</p>
        </div>
      </div>

      {/* What You Will Learn */}
      <Container className="my-5">
        <h3 className="text-center mb-4">What You Will Learn</h3>

        <Row className="g-3">
          {products.map((item) => (
            <Col md={4} sm={6} xs={12} key={item.name}>
              <div className="learn-card">
                <div className="icon-circle">
                  {item.icon}
                </div>

                <div>
                  <h6 className="mb-1">{item.name}</h6>
                  <small>Practical + Theory</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default CookiesProducts;
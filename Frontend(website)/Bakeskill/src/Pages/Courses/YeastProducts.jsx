import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaBreadSlice, FaHamburger, FaPizzaSlice, FaCookie } from "react-icons/fa";
import { GiDonut, GiSlicedBread } from "react-icons/gi";

import "../../assets/CSS/YeastProducts.css";

const yeastItems = [
  { name: "Ladi Pav", icon: <FaBreadSlice /> },
  { name: "Sandwich Bread", icon: <GiSlicedBread /> },
  { name: "Bun Pav", icon: <FaBreadSlice /> },
  { name: "Burger Bun", icon: <FaHamburger /> },
  { name: "Milk Bread", icon: <GiSlicedBread /> },
  { name: "Doughnut", icon: <GiDonut /> },
  { name: "Sweet Toast", icon: <FaCookie /> },
  { name: "Jeera Toast", icon: <FaCookie /> },
  { name: "Pizza Base", icon: <FaPizzaSlice /> },
];

const YeastProducts = () => {
  return (
    <>
      {/* Banner */}
      <div className="yeast-banner">
        <div className="banner-text">
          <h1>Yeast Products Master Course</h1>
          <p>Learn all bakery items professionally</p>
        </div>
      </div>

      {/* WHAT YOU WILL LEARN */}
      <Container className="syllabus-container">
        <h2 className="section-title">What You Will Learn</h2>

        <Row className="g-3">
          {yeastItems.map((item, index) => (
            <Col md={4} sm={6} xs={12} key={index}>
              <div className="syllabus-item">
                <div className="icon">{item.icon}</div>

                <div className="text">
                  <h5>{item.name}</h5>
                  <p>Practical + Theory</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default YeastProducts;
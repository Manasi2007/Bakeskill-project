import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import biscuit from "../assets/biscuit.jpg"
import cake from "../assets/cake.jpg"
import puff from "../assets/puff.jpg"
import bread from "../assets/bread.jpg"
import machine from "../assets/machine.jpg"
import packaging from "../assets/packaging.jpg"


const courses = [
  {
    title: "Biscuit & Cookies",
    img: biscuit,
    
  },
  {
    title: "Cakes",
    img: cake,
    
  },
  {
    title: "Puff",
    img: puff,
    
  },
  {
    title: "Yeast Products",
    img: bread,
    
  },
  {
    title: "Bakery Machinery",
    img: machine,
    
  },
  {
    title: "Packaging & Marketing",
    img: packaging,
    
  }
];

function Coursesection() {

  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="courses-section">

      <Container>

        <h5 className="courses-subtitle text-center">Courses</h5>
        <h2 className="courses-title text-center mb-5">
          Bakery Training Programs
        </h2>

        <Row>

          {courses.map((course, index) => (

            <Col md={4} key={index}>

              <Card
                className="course-card"
                onClick={() => handleClick(index)}
              >

                <div className="course-img-wrapper">
                  <Card.Img
                   variant="top"
                    src={course.img}
                    className="course-img"
                    />
                </div>

                <Card.Body>

                  <Card.Title className="course-title">
                    {course.title}
                  </Card.Title>

                  {activeIndex === index && (
                    <p className="course-text">
                      {course.text}
                    </p>
                  )}

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>
        <div className="text-center mt-4">
           <Link to="/Courses">
  <button className="view-btn">View More</button>
  </Link>
</div>

      </Container>

    </section>
  );
}

export default Coursesection;
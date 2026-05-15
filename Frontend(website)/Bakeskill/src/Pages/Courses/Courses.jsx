import React, {
  useEffect,
  useState
} from "react";

import {
  Container,
  Card,
  Row,
  Col,
  Button
} from "react-bootstrap";

import { Link } from "react-router-dom";

import "../../assets/CSS/Courses.css";

import yeastImg from "../../assets/images/Courses/yeastImg.jpg";
import cookiesImg from "../../assets/images/Courses/cookiesImg.jpg";
import puffImg from "../../assets/images/Courses/puffImg.jpg";
import cakeImg from "../../assets/images/Courses/cakeImg.jpg";
import banner from "../../assets/images/Courses/banner.jpg";

const Courses = () => {

  // DYNAMIC COURSES
  const [courses, setCourses] =
    useState([]);

  // API
  const API =
    "http://localhost:8000/api/bakeskills";

  // FETCH DATA
  const getCourses = async () => {

    try {

      const res =
        await fetch(API);

      const data =
        await res.json();

      setCourses(data);

    } catch (err) {

      console.log(err);
    }
  };

  useEffect(() => {

    getCourses();

  }, []);

  // ALL COURSES
  const allCourses = [

    // STATIC COURSES
    {
      title: "Yeast Products 🥖",
      img: yeastImg,
      link: "/yeast",
      desc: "Learn breads and buns"
    },

    {
      title: "Cookies 🍪",
      img: cookiesImg,
      link: "/cookies",
      desc: "Crunchy cookies"
    },

    {
      title: "Puff 🥐",
      img: puffImg,
      link: "/puff",
      desc: "Puff pastry"
    },

    {
      title: "Cakes 🎂",
      img: cakeImg,
      link: "/cake",
      desc: "Professional cakes"
    },

    // DYNAMIC COURSES
    ...courses.map((course) => ({

      title: course.name,

      img:
        `http://localhost:8000/uploads/${course.image}`,

      link: "#",

      desc: course.description
    }))
  ];

  return (
    <>
      {/* Banner */}
      <div
        className="courses-banner"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="banner-content">
          <h1>Our Baking Courses</h1>
        </div>
      </div>

      {/* Courses */}
      <Container className="my-5">
        <Row className="g-4">

          {allCourses.map((course, index) => (
            <Col md={6} lg={3} key={index}>
              <Card className="course-card h-100">

                <Card.Img
                  src={course.img}
                  className="course-img"
                />

                <Card.Body className="text-center">
                  <h4>{course.title}</h4>

                  <p>{course.desc}</p>

                  <Button
                    as={Link}
                    to={course.link}
                    className="course-btn"
                  >
                    Learn More
                  </Button>

                </Card.Body>

              </Card>
            </Col>
          ))}

        </Row>
      </Container>

      {/* Basic + Advanced */}
      <Container className="mb-5">
        <Row className="g-4 justify-content-center">

          {/* BASIC */}
          <Col md={6} lg={4}>
            <Card className="course-card h-100 p-4">
              <Card.Body>

                <h4 className="text-center">
                  Basic Level 👶
                </h4>

                <p>
                  Learn baking from scratch. Understand basic ingredients,
                  simple recipes and essential techniques.
                </p>

                <ul style={{ textAlign: "left" }}>
                  <li>✔ Duration: 15 Days</li>
                  <li>✔ Introduction to baking tools</li>
                  <li>✔ Basic cakes & cookies</li>
                  <li>✔ Dough making fundamentals</li>
                  <li>✔ Home-style baking methods</li>
                  <li>✔ Price: ₹6000/-</li>
                </ul>

                <div className="text-center">
                  <Link
                    to="/training"
                    className="btn course-btn"
                  >
                    Explore
                  </Link>
                </div>

              </Card.Body>
            </Card>
          </Col>

          {/* ADVANCED */}
          <Col md={6} lg={4}>
            <Card className="course-card h-100 p-4">
              <Card.Body>

                <h4 className="text-center">
                  Advanced Level 🔥
                </h4>

                <p>
                  Take your skills to the next level. Learn professional baking
                  techniques and advanced recipes.
                </p>

                <ul style={{ textAlign: "left" }}>
                  <li>✔ Duration: 15 Days</li>
                  <li>✔ Advanced cake decoration</li>
                  <li>✔ Professional baking techniques</li>
                  <li>✔ Premium desserts & pastries</li>
                  <li>✔ Industry-level knowledge</li>
                  <li>✔ Price: ₹7500/-</li>
                </ul>

                <div className="text-center">
                  <Link
                    to="/training"
                    className="btn course-btn"
                  >
                    Explore
                  </Link>
                </div>

              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </>
  );
};

export default Courses;
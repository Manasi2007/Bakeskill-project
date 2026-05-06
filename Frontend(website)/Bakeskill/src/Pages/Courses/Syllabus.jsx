import React from "react";
import { Container, Accordion } from "react-bootstrap";
import "../../assets/CSS/Syllabus.css";

const Syllabus = () => {
  return (
    <Container className="syllabus-container">

      <h2 className="text-center mb-4">Course Syllabus</h2>

      <Accordion>

        <Accordion.Item eventKey="0">
          <Accordion.Header>Day 1</Accordion.Header>
          <Accordion.Body>Introduction</Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>Day 2</Accordion.Header>
          <Accordion.Body>Raw Materials</Accordion.Body>
        </Accordion.Item>

      </Accordion>

    </Container>
  );
};

export default Syllabus;
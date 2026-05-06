import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="footer-section">
      <Container>
        <Row>

          {/* About */}
          <Col md={4} className="mb-4">
     
            <h5 className="footer-title">BakeSkill</h5>
            <p>
              We provide government certified bakery training with modern labs,
              expert trainers and practical exposure to industry standards.
            </p>
          </Col>

          {/* Menu */}
          <Col md={4} className="mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
  <li><a href="/">Home</a></li>
  <li><a href="/about">About</a></li>
  <li><a href="/courses">Courses</a></li>
  <li><a href="/facilities">Facilities</a></li>
  <li><a href="/contact">Contact</a></li>
</ul>
          </Col>

          {/* Contact */}
          <Col md={4} className="mb-4">
            <h5 className="footer-title">Contact Us</h5>
            <p><i className="bi bi-geo-alt-fill"></i>KVIC institute, Tryambak Vidya Mandir, trimbakeshwar road, Nashik </p>

         <p><i className="bi bi-telephone-fill"></i> 9834866872 (WhatsApp)
9975556165</p>

         <p><i className="bi bi-envelope-fill"></i> bakeryskill@gmail.com</p>
          </Col>

        </Row>

        <hr className="footer-line" />

        <p className="text-center mb-0">
          © 2026 BakeSkill. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
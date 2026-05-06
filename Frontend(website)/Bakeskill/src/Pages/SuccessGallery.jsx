import { Container, Row, Col } from "react-bootstrap";
import photo1 from "../assets/images/About/photo1.jpeg";
import photo2 from "../assets/images/About/photo2.jpeg";
import photo3 from "../assets/images/About/photo3.jpeg";
import photo4 from "../assets/images/About/photo4.jpeg";
import photo5 from "../assets/images/About/photo5.jpeg";
import photo6 from "../assets/images/About/photo6.jpeg";
import photo7 from "../assets/images/About/photo7.jpeg";
import photo8 from "../assets/images/About/photo8.jpeg";
import photo9 from "../assets/images/About/photo9.jpeg";
import "../assets/CSS/SuccessGallery.css";   

function SuccessGallery() {
  return (
    <div className="gallery-page">
      <Container>

        <h2 className="text-center mb-5" style={{color:"#e85d25"}}>
          Success Stories Gallery
        </h2>

  <Row>

  <Col md={4}>
    <img src={photo1} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo2} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo3} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo4} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo5} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo6} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo7} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo8} className="success-img" />
  </Col>

  <Col md={4}>
    <img src={photo9} className="success-img" />
  </Col>

</Row>
   
       


      </Container>
    </div>
  );
}

export default SuccessGallery;
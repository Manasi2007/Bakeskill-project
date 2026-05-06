import { Container, Row, Col, Card } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const facilities = [
  {
    title: "Modern Bakery Lab",
    text: "Fully equipped bakery lab with modern machines."
  },
  {
    title: "Hostel Facility",
    text: "Separate hostel accommodation for boys and girls - ₹1500/- (Lunch + Dinner)"
  },
  {
    title: "Hands-on Practical Training",
    text: "Students learn baking through real practical experience."
  },
  {
    title: "Industry Visit",
    text: "Visit real bakery industries for practical experience"
  },
  {
    title: "Government Certificate",
    text: "Recognized government certificate after course completion."
  },
  {
    title: "Expert Trainer",
    text: "Learn from experienced and skilled bakery professionals."
  }
];

function Facilitiessection() {

  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate();

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="section-padding facilities-section">

      <Container>

        <h5 className="section-title text-center">Facilities</h5>
        <h3 className="text-center mb-5">Training Features</h3>

        <Row>

          {facilities.map((item, index) => (

            <Col md={4} className="mb-4" key={index}>

              <Card
                className={`facility-card text-center ${activeIndex === index ? "active-card" : ""}`}
                onClick={() => handleClick(index)}
              >

                <Card.Body>

                  <Card.Title>{item.title}</Card.Title>

                  <Card.Text>
                    {item.text}
                  </Card.Text>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

        <div className="text-center mt-4">
          <button 
  className="view-btn"
  onClick={() => navigate("/Facilities")}
>
  View More
</button>
        </div>

      </Container>

    </div>
  );
}

export default Facilitiessection;
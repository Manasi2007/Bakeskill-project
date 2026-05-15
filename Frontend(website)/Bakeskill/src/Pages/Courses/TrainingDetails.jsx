import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaClock, FaCalendarAlt, FaLanguage } from "react-icons/fa";
import "../../assets/CSS/TrainingDetails.css";
import banner from "../../assets/images/Courses/banner.jpg"; // banner image

const TrainingDetails = () => {

return(
<>
{/* 🔥 HERO BANNER */}
<div
  className="training-banner"
  style={{ backgroundImage: `url(${banner})` }}
>
  <div className="banner-overlay">
    <h1>Professional Bakery Training</h1>
    <p>Learn from experts & build your baking career</p>
    
  </div>
</div>

{/* EXISTING CONTENT (NO CHANGE) */}
<Container className="training-container">

<h2 className="main-title">Professional Bakery Training</h2>

<Row className="g-4">

{/* LEFT SIDE */}
<Col md={6}>

<Card className="info-card">

<h4>Course Details</h4>

<div className="info-item">
<FaCalendarAlt className="info-icon"/>
<span>15 Days Intensive Training</span>
</div>

<div className="info-item">
<FaClock className="info-icon"/>
<span>10:30 AM – 4:00 PM</span>
</div>

<div className="info-item">
<FaLanguage className="info-icon"/>
<span>Marathi / Hindi</span>
</div>

</Card>

</Col>

{/* RIGHT SIDE */}
<Col md={6}>

<Card className="price-card">

<h4>Course Fees</h4>

<h2>₹6000/-</h2>

<p>Including GST & Registration</p>

<hr/>

<h5>Hostel Facility</h5>
<p>₹1500/- (Lunch + Dinner)</p>

<Button className="register-btn">
Register Now
</Button>

</Card>

</Col>

</Row>

{/* HIGHLIGHTS */}

<Row className="mt-4">

<Col md={6}>
<Card className="highlight-card">
✅ Hands-on Practical Training
</Card>
</Col>

<Col md={6}>
<Card className="highlight-card">
✅ Industry Level Equipment Knowledge
</Card>
</Col>

</Row>

</Container>
</>
);

};

export default TrainingDetails;
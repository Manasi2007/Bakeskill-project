import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function NavbarComponent() {
  return (
    <Navbar expand="lg" className="savora-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
  <img src={logo} alt="BakeSkill Logo" className="navbar-logo" />
  <span className="navbar-title">BakeSkill</span>
</Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="nav-link-savora">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="nav-link-savora">About</Nav.Link>
            <Nav.Link as={Link} to="/courses" className="nav-link-savora">Courses</Nav.Link>
            <Nav.Link as={Link} to="/FeedbackPage" className="nav-link-savora">Feedback</Nav.Link>
            <Nav.Link as={Link} to="/admission" className="nav-link-savora">Admission</Nav.Link>
            <Nav.Link as={Link} to="/facilities" className="nav-link-savora">Facilities</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="nav-link-savora">Contact</Nav.Link>
            
            <Link to="/AdmissionForm">
            <Button className="apply-btn">
                Apply Now
                    </Button>
                    </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
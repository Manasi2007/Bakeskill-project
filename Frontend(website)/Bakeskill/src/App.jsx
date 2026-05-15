import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarComponent from "./Componant/Navbar";
import Footer from "./Componant/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import SuccessGallery from "./Pages/SuccessGallery";
import Feedback from "./Pages/FeedbackPage";
import Admission from "./Pages/AdmissionForm";
import Acceptrule from "./Pages/Acceptrule";
import Facilities from "./Pages/Facilities";
import FacilityDetails from "./Pages/FacilityDetails"; // 👈 ADD THIS
import Contact from "./Pages/Contact";

import Courses from "./Pages/Courses/Courses";
import CookiesProducts from "./Pages/Courses/CookiesProducts";
import PuffProducts from "./Pages/Courses/PuffProducts";
import YeastProducts from "./Pages/Courses/YeastProducts";
import CakesProducts from "./Pages/Courses/CakesProducts";
import TrainingDetails from "./Pages/Courses/TrainingDetails";

function App() {
  return (
    <Router>
      <NavbarComponent />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

<Route path="/success-gallery" element={<SuccessGallery />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/FeedbackPage" element={<Feedback />} />

        {/* 🔥 IMPORTANT FLOW */}
        <Route path="/admission" element={<Acceptrule />} />
        <Route path="/admissionForm" element={<Admission />} />

        {/* ✅ Facilities */}
        <Route path="/Facilities" element={<Facilities />} />
        <Route path="/Facility/:facility" element={<FacilityDetails />} /> {/* 👈 ADD THIS */}

        <Route path="/contact" element={<Contact />} />

        {/* Product Pages */}
        <Route path="/cookies" element={<CookiesProducts />} />
        <Route path="/puff" element={<PuffProducts />} />
        <Route path="/yeast" element={<YeastProducts />} />
        <Route path="/cake" element={<CakesProducts />} />

        {/* Training */}
        <Route path="/training" element={<TrainingDetails />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
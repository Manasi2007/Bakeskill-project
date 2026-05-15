import React, { useState } from "react";
import "../assets/CSS/contact.css";

import instagram from "../assets/images/contact/instagram-icon.png";
import youtube from "../assets//images/contact/Youtube-icon.png";
import whatsapp from "../assets/images/contact/Whatsapp-icon.png";
import contact from "../assets/images/contact/contact.jpeg";
function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendToWhatsapp = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    const phone = "919975556165";

    const text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

    const url = `https://wa.me/${phone}?text=${text}`;

    window.open(url, "_blank");
  };

  return (
    <div className="contact-page">

      {/* Banner */}
      <div className="contact-banner">
        <div className="banner-content">
          <h1>BakeSkill</h1>
          <p>Contact Us For Professional Bakery Training</p>
        </div>
      </div>

      {/* 🔥 Social Section (FULL WIDTH) */}
      <div className="contact-container">
        <h2 className="contact-title">Follow us</h2>

        <p className="contact-text">
          Have questions about our bakery training course? Feel free to connect with us.
        </p>

        <div className="social-icons">

          <a href="https://www.instagram.com/govt_bakery_course?igsh=cDl3dGxyZXF5NWw4" target="_blank" rel="noopener noreferrer">
            <img src={instagram} alt="Instagram" className="social-icon"/>
          </a>

          <a href="https://youtube.com/@govt.bakerycourse?si=zosXTcxUeLR-bjSf" target="_blank" rel="noopener noreferrer">
            <img src={youtube} alt="Youtube" className="social-icon"/>
          </a>

          <a href="https://wa.me/919975556165" target="_blank" rel="noopener noreferrer">
            <img src={whatsapp} alt="Whatsapp" className="social-icon"/>
          </a>

        </div>
      </div>

      {/* Form + Image Section */}
      <div className="contact-form-section">

        {/* Left Image */}
        <div className="contact-image">
          <img 
            src={contact} 
            alt="cont_img" 
/>
        </div>

        {/* Right Form */}
        <div className="contact-form">

          <h2>Send Message</h2>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e)=>setMessage(e.target.value)}
          ></textarea>

          <button className="contact-btn" onClick={sendToWhatsapp}>
            Send Message
          </button>

        </div>

      </div>

      {/* Map */}
      <div className="full-map">
        <iframe
          src="https://maps.google.com/maps?q=nashik&t=&z=13&ie=UTF8&iwloc=&output=embed"
          title="map"
        ></iframe>
      </div>

    </div>
  );
}

export default Contact;
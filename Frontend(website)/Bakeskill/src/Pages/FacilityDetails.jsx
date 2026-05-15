import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/CSS/FacilityDetails.css";

const FacilityDetails = () => {
  const { facility } = useParams();
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [popupImg, setPopupImg] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/api/facilities/${facility}`)
      .then((res) => res.json())
      .then((data) => {
        setCards(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [facility]);

  const facilityTitle = facility?.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  if (loading) return (
    <div className="fd-loading">
      <div className="fd-spinner"></div>
      <p>Loading...</p>
    </div>
  );

  if (error) return <div className="fd-error">Something went wrong: {error}</div>;

  return (
    <div className="fd-page">

      {/* Hero Banner */}
      <div className="fd-hero">
        <div className="fd-hero-overlay"></div>
        <div className="fd-hero-content">
          <button className="fd-back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <h1 className="fd-hero-title">{facilityTitle}</h1>
          <p className="fd-hero-sub">{cards.length} {cards.length === 1 ? "Feature" : "Features"} Available</p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="fd-container">
        {cards.length === 0 ? (
          <div className="fd-empty">
            <div className="fd-empty-icon">🏗️</div>
            <h3>Coming Soon</h3>
            <p>No features added yet for this facility.</p>
          </div>
        ) : (
          <div className="fd-grid">
            {cards.map((card, i) => (
              <div
                className="fd-card"
                key={card._id}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="fd-card-img-wrap" onClick={() => setPopupImg(`http://localhost:8000/uploads/${card.image?.replace(/\\/g, "/")}`)}>
                  <img
                    src={`http://localhost:8000/uploads/${card.image?.replace(/\\/g, "/")}`}
                    alt={card.title}
                    className="fd-card-img"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/400x250?text=No+Image"; }}
                  />
                  <div className="fd-card-img-overlay">
                    <span>🔍 View</span>
                  </div>
                </div>
                <div className="fd-card-body">
                  <div className="fd-card-num">0{i + 1}</div>
                  <h3 className="fd-card-title">{card.title}</h3>
                  <p className="fd-card-desc">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Image Popup */}
      {popupImg && (
        <div className="fd-popup" onClick={() => setPopupImg(null)}>
          <span className="fd-popup-close">✕</span>
          <img src={popupImg} alt="popup" className="fd-popup-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

    </div>
  );
};

export default FacilityDetails;

import React, { useState, useEffect, useRef } from 'react';
import "../assets/CSS/Feedback.css"

const FeedbackPage = () => {
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('bakeskill_feedbacks');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Allan Collins", message: "The sourdough is just perfect. Fresh every time!", rating: 5, avatar: "https://i.pravatar.cc/150?u=allan" },
      { id: 2, name: "Clay Washington", message: "Amazing taste! Best bakery experience in town.", rating: 4, avatar: "https://i.pravatar.cc/150?u=clay" },
      { id: 3, name: "Tanya Grant", message: "Fast delivery and the cake was so moist!", rating: 5, avatar: "https://i.pravatar.cc/150?u=tanya" },
      { id: 4, name: "Marc Peterson", message: "Love the new orange theme and the cookies!", rating: 5, avatar: "https://i.pravatar.cc/150?u=marc" }
    ];
  });

  const [formData, setFormData] = useState({ name: '', message: '', rating: 5 });
  const [hoverRating, setHoverRating] = useState(0);
  const scrollRef = useRef(null);

  // 1. AUTO-SCROLL LOGIC
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollInterval = setInterval(() => {
      if (scrollContainer.scrollLeft + scrollContainer.offsetWidth >= scrollContainer.scrollWidth) {
        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' }); // Reset to start
      } else {
        scrollContainer.scrollBy({ left: 320, behavior: 'smooth' }); // Move by one bubble width
      }
    }, 3000); // Scrolls every 3 seconds

    return () => clearInterval(scrollInterval);
  }, [feedbacks]);

  // 2. DATA PERSISTENCE
  useEffect(() => {
    localStorage.setItem('bakeskill_feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    const newFeedback = {
      id: Date.now(),
      name: formData.name,
      message: formData.message,
      rating: formData.rating,
      avatar: `https://ui-avatars.com/api/?name=${formData.name}&background=fd7e14&color=fff`
    };

    setFeedbacks([newFeedback, ...feedbacks]);
    setFormData({ name: '', message: '', rating: 5 });
  };

  return (
    <div className="feedback-wrapper py-5">
      <div className="container main-content-box rounded-5 p-4 p-md-5 shadow-lg">
        
        <div className="text-center mb-5">
          <p className="text-uppercase ls-2 fw-bold color-orange m-0">Bakeskill</p>
          <h1 className="h2 fw-bold color-dark">Feedback & Reviews</h1>
        </div>

        {/* --- 1. FEEDBACK FORM (NOW FIRST) --- */}
        <div className="row justify-content-center mb-5">
          <div className="col-md-10 col-lg-6">
            <div className="form-container-clean p-4 p-md-4 shadow-sm border">
              <h4 className="text-center mb-4 color-orange fw-bold">Post a Review</h4>
              <form onSubmit={handleSubmit}>
                <div className="text-center mb-3">
                  <div className="interactive-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span 
                        key={star} 
                        className={`rating-star ${star <= (hoverRating || formData.rating) ? 'active' : ''}`}
                        onClick={() => setFormData({...formData, rating: star})}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mb-3">
                  <input 
                    type="text" 
                    className="form-control minimal-input" 
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="mb-4">
                  <textarea 
                    className="form-control minimal-input" 
                    rows="2" 
                    placeholder="What's your feedback?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-bakeskill w-100 fw-bold py-2 shadow-sm">
                  SUBMIT NOW
                </button>
              </form>
            </div>
          </div>
        </div>

        <hr className="my-5 divider-orange" />

        {/* --- 2. AUTO-SCROLLING BUBBLES --- */}
        <div className="text-center mb-4">
          <h5 className="fw-bold text-muted">Recent Community Voices</h5>
        </div>

        <div className="modern-scroll-container">
          <div 
            className="d-flex flex-nowrap overflow-auto pb-4 custom-scrollbar scroll-snap-x"
            ref={scrollRef}
          >
            {feedbacks.map((fb) => (
              <div className="bubble-wrapper flex-shrink-0 scroll-snap-align px-3" key={fb.id}>
                <div className="feedback-bubble">
                  <div className="bubble-stars mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < fb.rating ? "star-filled" : "star-empty"}>★</span>
                    ))}
                  </div>
                  <p className="bubble-text">"{fb.message}"</p>
                  <div className="bubble-footer mt-auto">
                    <img src={fb.avatar} alt={fb.name} className="bubble-avatar" />
                    <div>
                      <h6 className="bubble-name m-0">{fb.name}</h6>
                      <small className="text-muted">Student</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;
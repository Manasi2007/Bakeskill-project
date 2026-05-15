import { Container, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";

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
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [uploadedStories, setUploadedStories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/videos")
      .then((res) => res.json())
      .then((data) => {
        setVideos(data.data || data);
      })
      .catch((err) => console.log(err));

    fetch("http://localhost:8000/api/success-story")
      .then((res) => res.json())
      .then((data) => {
        setUploadedStories(data.data || []);
      })
      .catch((err) => console.log(err));
  }, []);

  const images = [
    photo1,
    photo2,
    photo3,
    photo4,
    photo5,
    photo6,
    photo7,
    photo8,
    photo9,
  ];

  return (
    <div className="gallery-page">
      <Container>
        <h2 className="text-center mb-5">Success Gallery</h2>

        <Row>
          {images.map((img, index) => (
            <Col md={4} key={index}>
              <img src={img} className="success-img" alt="gallery" />
            </Col>
          ))}
        </Row>

        <Row className="mt-4">
          {uploadedStories
            .filter((item) => item.image)
            .map((item) => (
              <Col md={4} key={item._id}>
                <img
                  src={`http://localhost:8000/successUploads/${item.image}`}
                  className="success-img"
                  alt="uploaded"
                />
              </Col>
            ))}
        </Row>
      </Container>

      <h2 className="video-title">Success Videos</h2>

      <div className="video-wrapper">
        {videos.length > 0 &&
          videos.map((item) => (
            <div key={item._id} className="video-card">
              <video
                className="video-player"
                onClick={() => setSelectedVideo(item)}
              >
                <source
                  src={`http://localhost:8000/uploads/${item.videoUrl}`}
                  type="video/mp4"
                />
              </video>

              <h5>{item.title || "My video"}</h5>
              <p>{item.description || "Our real success story"}</p>
            </div>
          ))}

        {uploadedStories
          .filter((item) => item.video)
          .map((item) => (
            <div key={item._id} className="video-card">
              <video
                className="video-player"
                onClick={() => setSelectedVideo(item)}
              >
                <source
                  src={`http://localhost:8000/successUploads/${item.video}`}
                  type="video/mp4"
                />
              </video>

              <h5>Success Story</h5>
              <p>Our real success story</p>
            </div>
          ))}

        {videos.length === 0 &&
          uploadedStories.filter((item) => item.video).length === 0 && (
            <p>No videos found</p>
          )}
      </div>

     {selectedVideo && (
  <div
    className="video-modal"
    onClick={() => setSelectedVideo(null)}
  >
    <div
      className="video-popup"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="close-btn"
        onClick={() => setSelectedVideo(null)}
      >
        ✖
      </button>

      <video autoPlay className="popup-video">
        <source
          src={
            selectedVideo.videoUrl
              ? `http://localhost:8000/uploads/${selectedVideo.videoUrl}`
              : `http://localhost:8000/successUploads/${selectedVideo.video}`
          }
          type="video/mp4"
        />
      </video>

      <h4>{selectedVideo.title || "Success Story"}</h4>
      <p>{selectedVideo.description || "Our real success story"}</p>
    </div>
  </div>
)}
    </div>
  );
}

export default SuccessGallery;
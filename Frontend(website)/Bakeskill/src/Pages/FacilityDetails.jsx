import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const FacilityDetails = () => {
  const { id } = useParams();
  const [facility, setFacility] = useState(null);
  const [selectedImg, setSelectedImg] = useState(null);
 

  useEffect(() => {
    fetch("http://localhost:8000/api/facilities")
      .then(res => res.json())
      .then(data => {
       const found = data.find(item => item.title === id);
        setFacility(found);
      });
  }, [id]);

  if (!facility) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ textAlign: "center" }}>
     
      <h1>{facility.title}</h1>

      {/* 🔥 GALLERY */}
      <div className="gallery">
  {facility?.images?.map((img, index) => (
    <div className="gallery-item" key={index}>
      <img
        src={`http://localhost:8000${img}`}
        alt=""
        onClick={() => setSelectedImg(img)}
      />
    </div>
  ))}
</div>

      {/* 🔥 POPUP MODAL */}
      {selectedImg && (
        <div
          onClick={() => setSelectedImg(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}
        >
          <img
            src={`http://localhost:8000${selectedImg}`}
            alt=""
            style={{
              width: "80%",
              maxHeight: "80%",
              borderRadius: "10px"
            }}
          />

          {/* ❌ Close Button */}
          <span
            onClick={() => setSelectedImg(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "30px",
              fontSize: "30px",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            ✖
          </span>
        </div>
      )}
    </div>
  );
};

export default FacilityDetails;
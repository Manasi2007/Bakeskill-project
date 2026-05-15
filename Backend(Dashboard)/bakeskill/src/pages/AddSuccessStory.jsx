import React, { useEffect, useState } from "react";
import axios from "axios";

function AddSuccessStory() {
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stories, setStories] = useState([]);

  const fetchStories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/success-story"
      );
      setStories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image && !video) {
      alert("Upload image or video");
      return;
    }

    const formData = new FormData();

    if (image) formData.append("image", image);
    if (video) formData.append("video", video);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:8000/api/success-story/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(res.data.message);

      setImage(null);
      setVideo(null);
      e.target.reset();

      fetchStories();
    } catch (error) {
      console.log(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8000/api/success-story/${id}`
      );

      alert("Deleted successfully");
      fetchStories();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add Success Story</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label>Upload Image:</label>
          <br />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Upload Video:</label>
          <br />
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Submit"}
        </button>
      </form>

      <hr />

      <h3>Uploaded Stories</h3>

      {stories.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "20px",
          }}
        >
          {item.image && (
            <img
              src={`http://localhost:8000/successUploads/${item.image}`}
              width="150"
              alt=""
            />
          )}

          <br />

          {item.video && (
            <video width="200" controls>
              <source
                src={`http://localhost:8000/successUploads/${item.video}`}
                type="video/mp4"
              />
            </video>
          )}

          <br />

          <button
            onClick={() => handleDelete(item._id)}
            style={{
              marginTop: "10px",
              background: "red",
              color: "white",
              border: "none",
              padding: "8px 14px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default AddSuccessStory;
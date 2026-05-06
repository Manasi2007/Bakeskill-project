import React, { useState } from "react";
import axios from "axios";

const AddCourse = () => {
  const [form, setForm] = useState({
    title: "",
    desc: "",
    img: "",
    link: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ POST
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/courses", form);

    alert("Course Added 🔥");
    setForm({ title: "", desc: "", img: "", link: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Course</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <br />

        <input name="desc" placeholder="Description" onChange={handleChange} />
        <br />

        <input name="img" placeholder="Image name" onChange={handleChange} />
        <br />

        <input name="link" placeholder="Link" onChange={handleChange} />
        <br />

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddCourse;
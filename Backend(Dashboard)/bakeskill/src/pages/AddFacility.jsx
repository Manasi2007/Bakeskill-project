
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/AddFacility.css";

const FACILITIES = [
  { value: "expert_trainers",   label: "Expert Trainers"   },
  { value: "practical_training", label: "Practical Training" },
  { value: "industry_visit",    label: "Industry Visit"    },
  { value: "certificate",       label: "Certificate"       },
  { value: "modern_lab",        label: "Modern Lab"        },
  { value: "hostel_facility",   label: "Hostel Facility"   },
];

const AddFacility = () => {
  const [form, setForm] = useState({ facility: "", title: "", description: "", image: null });
  const [preview, setPreview] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchData = async () => {
    const res = await axios.get("http://localhost:8000/api/facilities/all");
    setData(res.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, image: file });
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.facility || !form.title || !form.description || !form.image) return;

    const formData = new FormData();
    formData.append("facility", form.facility);
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("image", form.image);

    setLoading(true);
    await axios.post("http://localhost:8000/api/facilities/add", formData);
    setForm({ facility: "", title: "", description: "", image: null });
    setPreview(null);
    document.getElementById("fileInput").value = "";
    setSuccess("Card added successfully!");
    setTimeout(() => setSuccess(""), 3000);
    fetchData();
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this card?")) return;
    await axios.delete(`http://localhost:8000/api/facilities/delete/${id}`);
    setData((prev) => prev.filter((i) => i._id !== id));
  };

  const filtered = filter === "all" ? data : data.filter((i) => i.facility === filter);

  return (
    <div className="af-page">

      {/* ── Header ── */}
      <div className="af-header">
        <div>
          <h1 className="af-header-title">Facility Dashboard</h1>
          <p className="af-header-sub">Manage facility cards for the website</p>
        </div>
        <div className="af-header-count">{data.length} Total Cards</div>
      </div>

      <div className="af-body">

        {/* ── Left: Form ── */}
        <div className="af-form-wrap">
          <div className="af-form-card">
            <h2 className="af-section-title">Add New Card</h2>

            {success && <div className="af-success">{success}</div>}

            <form onSubmit={handleSubmit} className="af-form">

              <div className="af-field">
                <label>Select Facility</label>
                <select name="facility" value={form.facility} onChange={handleChange} required>
                  <option value="">-- Choose Facility --</option>
                  {FACILITIES.map((f) => (
                    <option key={f.value} value={f.value}>{f.label}</option>
                  ))}
                </select>
              </div>

              <div className="af-field">
                <label>Card Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter card title"
                  required
                />
              </div>

              <div className="af-field">
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter card description..."
                  rows={4}
                  required
                />
              </div>

              <div className="af-field">
                <label>Image</label>
                <label className="af-file-label" htmlFor="fileInput">
                  {preview ? "✓ Image Selected" : "📁 Choose Image"}
                </label>
                <input id="fileInput" type="file" accept="image/*" onChange={handleFile} required />
              </div>

              {preview && (
                <div className="af-preview">
                  <img src={preview} alt="preview" />
                  <button type="button" className="af-preview-remove" onClick={() => { setPreview(null); setForm({ ...form, image: null }); document.getElementById("fileInput").value = ""; }}>✕</button>
                </div>
              )}

              <button type="submit" className="af-submit-btn" disabled={loading}>
                {loading ? <span className="af-btn-loading"></span> : "＋ Add Card"}
              </button>

            </form>
          </div>
        </div>

        {/* ── Right: Cards ── */}
        <div className="af-cards-wrap">

          {/* Filter */}
          <div className="af-filter-row">
            <button className={`af-filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
            {FACILITIES.map((f) => (
              <button
                key={f.value}
                className={`af-filter-btn ${filter === f.value ? "active" : ""}`}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="af-no-cards">
              <p>No cards found.</p>
            </div>
          ) : (
            <div className="af-cards-grid">
              {filtered.map((item, i) => (
                <div className="af-card" key={item._id} style={{ animationDelay: `${i * 0.07}s` }}>
                  <div className="af-card-img-wrap">
                    <img
                      src={`http://localhost:8000/uploads/${item.image?.replace(/\\/g, "/")}`}
                      alt={item.title}
                      className="af-card-img"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/300x180?text=No+Image"; }}
                    />
                    <span className="af-card-badge">
                      {FACILITIES.find((f) => f.value === item.facility)?.label || item.facility}
                    </span>
                  </div>
                  <div className="af-card-body">
                    <h3 className="af-card-title">{item.title}</h3>
                    <p className="af-card-desc">{item.description}</p>
                    <button className="af-delete-btn" onClick={() => handleDelete(item._id)}>
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AddFacility;
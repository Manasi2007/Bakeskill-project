import React, { useState } from "react";

function Navbar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value); // 👈 send to App
  };

  return (
    <div className="navbar">
      <h2 className="logo">BakeSkill Dashboard</h2>

      <input
        type="text"
        placeholder="Search student..."
        className="search-box"
        value={search}
        onChange={handleChange}
      />
    </div>
  );
}

export default Navbar;
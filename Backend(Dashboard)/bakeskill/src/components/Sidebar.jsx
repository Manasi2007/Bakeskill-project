import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3 className="menu-title">BakeSkill</h3>

      <ul>
        <li>
          <NavLink to="/" className="link">
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/courses" className="link">
            Courses
          </NavLink>
        </li>

        <li>
          <NavLink to="/student" className="link">
            Students
          </NavLink>
        </li>

        <NavLink to="/add-facility" className="link">
  Add Facility
</NavLink>

         <li>
          <NavLink to="/add-success-story" className="link">
            Success Story
          </NavLink>
        </li>
        
      </ul>
    </div>
  );
}

export default Sidebar;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Acceptrule() {

  const [accepted, setAccepted] = useState(false);
  const navigate = useNavigate();

  const handleCheckbox = (e) => {
    setAccepted(e.target.checked);
  };

  const goToForm = () => {
    navigate("/AdmissionForm");
  };

  return (

    <div className="container mt-4">

      <div className="card shadow">

       <div className="card-header text-white" style={{ backgroundColor: "#e85d25" }}>
          <h4 className="mb-0">Rules & Regulations for Trainees</h4>
        </div>

        <div className="card-body">

          <ol>

            <li>Trainees have to attend all theory and practical classes between 10:00 AM to 5:00 PM.</li>
            <li>Coming late and leaving early without permission will be considered indiscipline.</li>
            <li>No trainee is allowed to leave campus without permission.</li>
            <li>Leave must be informed with written request.</li>
            <li>Course start date may be postponed if minimum students not enrolled.</li>
            <li>No refund during waiting period.</li>
            <li>If course not started after postponement, fees will be refunded.</li>
            <li>If student does not attend course, admission cancelled.</li>
            <li>Attendance must be minimum 80%.</li>
            <li>Participation in official programs is compulsory.</li>
            <li>Maintain peace in campus.</li>
            <li>Do not damage institute property.</li>
            <li>Maintain cleanliness.</li>
            <li>Report problems to course in-charge.</li>
            <li>No quarrels or disturbance.</li>
            <li>No discrimination.</li>
            <li>Maintain respectful behaviour.</li>
            <li>Smoking, alcohol, tobacco prohibited.</li>
            <li>No photography without permission.</li>
            <li>Be careful of snakes/insects in campus.</li>
            <li>Only first aid medical facility available.</li>
            <li>Hostel students follow hostel timing.</li>
            <li>Provide guardian mobile number.</li>

          </ol>

          {/* Checkbox */}

          <div className="form-check mt-4">

            <input
              type="checkbox"
              className="form-check-input"
              id="rulesCheck"
              checked={accepted}
              onChange={handleCheckbox}
            />

            <label className="form-check-label" htmlFor="rulesCheck">
              I have read and accept all the rules
            </label>

          </div>

          {/* Button */}

          <button
            className="btn btn-primary mt-3"
            disabled={!accepted}
            onClick={goToForm}
          >
            Go to Admission Form
          </button>

        </div>

      </div>

    </div>

  );
}

export default Acceptrule;
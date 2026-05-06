import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import header from "../Pages/Header";
import Acceptrule from "../Pages/Acceptrule";
import logo1 from "../assets/images/AdmissionForm/logo1.jpg";
import logo2 from "../assets/images/AdmissionForm/logo2.jpg";


function AdmissionForm() {
  const [courses, setCourses] = useState([]);
const [ageError, setAgeError] = useState("");
  const formRef = useRef();
  const mobileRefs = useRef([]);
  const aadharRefs = useRef([]);

  // --- STATES ---
  const [list, setList] = useState([]); // Initialized as empty array to avoid .map error
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [education, setEducation] = useState([
    { exam: "", school: "", year: "", maxMarks: "", obtained: "", division: "", percent: "" },
    { exam: "", school: "", year: "", maxMarks: "", obtained: "", division: "", percent: "" },
    { exam: "", school: "", year: "", maxMarks: "", obtained: "", division: "", percent: "" }
  ]);

  const [mobile, setMobile] = useState(Array(10).fill(""));
  const [aadhar, setAadhar] = useState(Array(12).fill(""));
  
  // Files & Previews
  const [photo, setPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [signature, setSignature] = useState(null);
  const [signatureFile, setSignatureFile] = useState(null);
  
  const [schoolLeaving, setSchoolLeaving] = useState(null);
  const [educationDoc, setEducationDoc] = useState(null);
  const [aadharDoc, setAadharDoc] = useState(null);
  const [castCert, setCastCert] = useState(null);

  // Error States for Files (Red Warnings)
  const [fileErrors, setFileErrors] = useState({});

  // --- GET DATA FROM API ---
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admission");
      // Ensuring list is always an array
      const data = res.data.data || res.data;
      setList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching data:", err);
      setList([]);
    }
  };

  useEffect(() => {
    fetchData();
    axios.get("http://localhost:8000/api/courses")
    .then(res => setCourses(res.data))
    .catch(err => console.log(err));
}, []);
 

  // --- FILE SIZE VALIDATION (300KB) ---
  const validateFile = (file, fieldName) => {
    if (file && file.size > 300 * 1024) {
      setFileErrors(prev => ({ ...prev, [fieldName]: "File size must be less than 300KB!" }));
      return false;
    }
    setFileErrors(prev => ({ ...prev, [fieldName]: null }));
    return true;
  };

  // --- HANDLERS ---
  const handleEducationChange = (index, field, value) => {
    const updated = [...education];
    updated[index][field] = value;
    setEducation(updated);
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentId(null);
    setEducation([
      { exam: "", school: "", year: "", maxMarks: "", obtained: "", division: "", percent: "" },
      { exam: "", school: "", year: "", maxMarks: "", obtained: "", division: "", percent: "" },
      { exam: "", school: "", year: "", maxMarks: "", obtained: "", division: "", percent: "" }
    ]);
    setMobile(Array(10).fill(""));
    setAadhar(Array(12).fill(""));
    setPhoto(null); setPhotoFile(null);
    setSignature(null); setSignatureFile(null);
    setFileErrors({});
    // Clear all inputs
    const inputs = document.querySelectorAll("input.form-control, textarea.form-control");
    inputs.forEach(el => el.value = "");
  };

  const handleSubmit = async () => {
    // Check for any file size errors before proceeding
    if (Object.values(fileErrors).some(err => err !== null)) {
      alert("Please fix file size errors first (Max 300KB)!");
      return;
    }

    if (ageError) {
    alert("Please fix age limit error before submitting.");
    return;
  }

    const formData = new FormData();
    const fields = ["training", "nameEnglish", "nameHindi", "fatherName", "dob", "age", "email", "category", "correspondenceAddress", "permanentAddress", "sponsor", "plan", "place", "date"];
    
    fields.forEach(field => {
      formData.append(field, document.getElementById(field).value);
    });

    formData.append("mobile", mobile.join(""));
    formData.append("aadhar", aadhar.join(""));
    formData.append("education", JSON.stringify(education.filter(row => row.exam)));

    if (photoFile) formData.append("photo", photoFile);
    if (signatureFile) formData.append("signature", signatureFile);
    if (schoolLeaving) formData.append("schoolLeaving", schoolLeaving);
    if (educationDoc) formData.append("educationDoc", educationDoc);
    if (aadharDoc) formData.append("aadharDoc", aadharDoc);
    if (castCert) formData.append("castCert", castCert);

    try {
      if (isEditing) {
        await axios.put(`http://localhost:8000/api/admission/${currentId}`, formData);
        alert("Record Updated Successfully!");
      } else {
        await axios.post("http://localhost:8000/api/admission", formData);
        alert("Form Submitted Successfully!");
      }
      fetchData();
      resetForm();
    } catch (err) {
      alert("Action failed! Check Console.");
    }
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentId(item._id);
    
    // Using timeout to ensure DOM elements are ready if needed
    setTimeout(() => {
      const fields = ["training", "nameEnglish", "nameHindi", "fatherName", "dob", "age", "email", "category", "correspondenceAddress", "permanentAddress", "sponsor", "plan", "place", "date"];
      fields.forEach(f => {
        if(document.getElementById(f)) document.getElementById(f).value = item[f] || "";
      });
      
      if(item.mobile) setMobile(item.mobile.split(""));
      if(item.aadhar) setAadhar(item.aadhar.split(""));
      if(item.education) {
        const eduData = typeof item.education === 'string' ? JSON.parse(item.education) : item.education;
        setEducation(eduData);
      }
    }, 100);
    window.scrollTo(0, 0);
  };

  const deleteData = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        await axios.delete(`http://localhost:8000/api/admission/${id}`);
        fetchData();
      } catch (err) { alert("Delete failed!"); }
    }
  };

  // UI Components
  const Required = () => <span className="text-danger fw-bold">*</span>;

  return (
    <div className="container mt-3 pb-5">
      <div ref={formRef} className="bg-white p-4 border shadow-sm">
        {/* HEADER SECTION */}
        <div className="border p-3 mb-3">
          <div className="d-flex align-items-center justify-content-between text-center">
            <img src={logo1} alt="L1" style={{ width: "80px" }} />
            <div>
              <h5 className="fw-bold mb-1">डॉ.बी.आर.अंबेडकर ग्रामीण प्रौद्योगिकी एवं प्रबंध संस्थान</h5>
              <h6 className="fw-bold mb-1">DR. B.R. AMBEDKAR INSTITUTE OF RURAL TECHNOLOGY & MANAGEMENT</h6>
              <p className="mb-0" style={{ fontSize: "12px" }}>Nashik - 422213 (Maharashtra) | Email: airtmkvicnsk@gmail.com</p>
            </div>
            <img src={logo2} alt="L2" style={{ width: "100px" }} />
          </div>
        </div>

        <h5 className="text-center mb-4 text-decoration-underline fw-bold">
          {isEditing ? "UPDATE ADMISSION FORM" : "APPLICATION FOR TRAINING"} / प्रशिक्षण हेतु आवेदन पत्र
        </h5>

        <table className="table table-bordered align-middle">
          <tbody>
            <tr>
              <td width="75%">
  
  <b>Course <Required /></b>
  <select id="training" className="form-control mb-2 border-dark">
    <option value="">Select Course</option>
    <option value="Basic">Basic</option>
    <option value="Advance">Advance</option>
    
  </select>

  <b>Applicant Name (English) <Required /></b>
  <input id="nameEnglish" className="form-control mb-2 border-dark" />

  <b>Applicant Name (Hindi) <Required /></b>
  <input id="nameHindi" className="form-control mb-2 border-dark" />

  <b>Father / Husband Name <Required /></b>
  <input id="fatherName" className="form-control border-dark" />

</td>
              <td className="text-center">
                <div className="mx-auto border mb-2 bg-light d-flex align-items-center justify-content-center" style={{ width: "110px", height: "130px" }}>
                  {photo ? <img src={photo} alt="P" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "Photo"}
                </div>
                <input type="file" className="form-control form-control-sm" onChange={(e) => {
                  const file = e.target.files[0];
                  if(validateFile(file, "photo")) {
                    setPhotoFile(file); setPhoto(URL.createObjectURL(file));
                  }
                }} />
                {fileErrors.photo ? <small className="text-danger fw-bold">{fileErrors.photo}</small> : <small className="text-muted">Max 300KB <Required /></small>}
              </td>
            </tr>
            <tr>
              <td><b>Date of Birth <Required /></b> <input id="dob" type="date" className="form-control border-dark" /></td>
              <td>
  <b>Age <Required /></b>
  <input
    id="age"
    className="form-control border-dark"
    onChange={(e) => {
      const value = Number(e.target.value);

      if (value < 16 || value > 55) {
        setAgeError("Age must be between 16 and 55 years.");
      } else {
        setAgeError("");
      }
    }}
  />

  <div className="w-100">
    {ageError && (
      <small className="text-danger fw-bold d-block mt-1">
        {ageError}
      </small>
    )}
  </div>
</td>
            </tr>
            <tr>
              <td>
                <b>Mobile No <Required /></b>
                <div className="d-flex gap-1 mt-1">
                  {mobile.map((n, i) => (
                    <input key={i} ref={el => mobileRefs.current[i] = el} maxLength="1" value={n} className="text-center border-dark" style={{ width: "28px" }} 
                      onChange={e => {
                        const v = e.target.value; if(!/^[0-9]?$/.test(v)) return;
                        const arr = [...mobile]; arr[i] = v; setMobile(arr);
                        if (v && i < 9) mobileRefs.current[i + 1].focus();
                      }} />
                  ))}
                </div>
              </td>
              <td>
                <b>Aadhar No <Required /></b>
                <div className="d-flex gap-1 mt-1">
                  {aadhar.map((n, i) => (
                    <input key={i} ref={el => aadharRefs.current[i] = el} maxLength="1" value={n} className="text-center border-dark" style={{ width: "28px" }} 
                      onChange={e => {
                        const v = e.target.value; if(!/^[0-9]?$/.test(v)) return;
                        const arr = [...aadhar]; arr[i] = v; setAadhar(arr);
                        if (v && i < 11) aadharRefs.current[i + 1].focus();
                      }} />
                  ))}
                </div>
              </td>
            </tr>
            <tr>
              <td>Email <Required /> <input id="email" type="email" className="form-control border-dark" /></td>
              <td>Category <Required /> 
                <select id="category" className="form-control border-dark">
                  <option>General</option><option>OBC</option><option>SC</option><option>ST</option>
                </select>
              </td>
            </tr>
            <tr><td colSpan="2">Correspondence Address <Required /> <textarea id="correspondenceAddress" className="form-control border-dark" rows="2" /></td></tr>
            <tr><td colSpan="2">Permanent Address <Required /> <textarea id="permanentAddress" className="form-control border-dark" rows="2" /></td></tr>
          </tbody>
        </table>

        {/* EDUCATION TABLE */}
        <h6 className="fw-bold mt-4">Education Qualification / शैक्षणिक योग्यता <Required /></h6>
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr><th>Exam</th><th>School/Uni</th><th>Year</th><th>Max</th><th>Obt</th><th>Div</th><th>%</th></tr>
          </thead>
          <tbody>
            {education.map((row, i) => (
              <tr key={i}>
                <td><input value={row.exam} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "exam", e.target.value)} /></td>
                <td><input value={row.school} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "school", e.target.value)} /></td>
                <td><input value={row.year} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "year", e.target.value)} /></td>
                <td><input value={row.maxMarks} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "maxMarks", e.target.value)} /></td>
                <td><input value={row.obtained} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "obtained", e.target.value)} /></td>
                <td><input value={row.division} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "division", e.target.value)} /></td>
                <td><input value={row.percent} className="form-control form-control-sm border-dark" onChange={e => handleEducationChange(i, "percent", e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3"><b>Sponsored Agency Name:</b> <textarea id="sponsor" className="form-control border-dark" /></div>
        <div className="mt-3"><b>Plan After Training:</b> <textarea id="plan" className="form-control border-dark" /></div>

        {/* FILE UPLOADS WITH 300KB LIMIT */}
        <div className="row mt-4">
          {[
            { label: "School Leaving", state: setSchoolLeaving, key: "sl" },
            { label: "Edu Certificate", state: setEducationDoc, key: "ed" },
            { label: "Aadhar Copy", state: setAadharDoc, key: "aa" },
            { label: "Cast Cert", state: setCastCert, key: "cc" }
          ].map((doc, idx) => (
            <div className="col-md-3" key={idx}>
              <b>{doc.label} <Required /></b>
              <input type="file" className="form-control form-control-sm mt-1" onChange={e => {
                if(validateFile(e.target.files[0], doc.key)) doc.state(e.target.files[0]);
              }} />
              {fileErrors[doc.key] ? <small className="text-danger fw-bold d-block">{fileErrors[doc.key]}</small> : <small className="text-muted">Max 300KB</small>}
            </div>
          ))}
        </div>

        {/* SIGNATURE */}
        <div className="mt-4">
          <b>Signature of Trainee <Required /></b>
          <div className="border mt-1 bg-light d-flex align-items-center justify-content-center" style={{ width: "200px", height: "70px" }}>
            {signature ? <img src={signature} alt="S" style={{ maxHeight: "100%" }} /> : <small className="text-muted">No Signature</small>}
          </div>
          <input type="file" className="form-control form-control-sm mt-2 border-dark" style={{ width: "250px" }} onChange={e => {
            const file = e.target.files[0];
            if(validateFile(file, "sign")) {
              setSignatureFile(file); setSignature(URL.createObjectURL(file));
            }
          }} />
          {fileErrors.sign && <small className="text-danger d-block fw-bold">{fileErrors.sign}</small>}
        </div>

        <div className="row mt-4">
          <div className="col">Place <Required />: <input id="place" className="form-control border-dark" /></div>
          <div className="col">Date <Required />: <input id="date" type="date" className="form-control border-dark" /></div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="text-center my-4">
        <button className={`btn ${isEditing ? 'btn-warning' : 'btn-success'} px-4 me-2`} onClick={handleSubmit}>
          {isEditing ? "Update Data" : "Submit Admission"}
        </button>
        {isEditing && <button className="btn btn-secondary px-4 me-2" onClick={resetForm}>Cancel</button>}
        <button className="btn btn-primary px-4 me-2" onClick={() => {
          html2canvas(formRef.current).then(canvas => {
            const img = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "mm", "a4");
            pdf.addImage(img, "PNG", 0, 0, 210, (canvas.height * 210) / canvas.width);
            pdf.save("Admission_Form.pdf");
          });
        }}>Download PDF</button>
        <button className="btn btn-dark px-4" onClick={() => window.print()}>Print Form</button>
      </div>

      
    </div>
  );
}

export default AdmissionForm;
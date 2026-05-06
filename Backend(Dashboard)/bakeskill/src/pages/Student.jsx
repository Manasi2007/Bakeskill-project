import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Table, Form, Pagination, Button } from "react-bootstrap";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admission");

      if (Array.isArray(res.data)) setStudents(res.data);
      else if (Array.isArray(res.data.data)) setStudents(res.data.data);
      else setStudents([]);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredStudents = students.filter((s) => {
    const name = s.nameEnglish || "";
    const email = s.email || "";
    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );
  });

  const indexOfLast = currentPage * recordsPerPage;
  const indexOfFirst = indexOfLast - recordsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredStudents.length / recordsPerPage);

  const handleView = (student) => {
    setSelectedStudent(student);
    setShowModal(true);
  };

  return (
    <Container fluid className="p-4">

      <h2 className="mb-3">Student Admissions</h2>

      {/* SEARCH */}
      <Form.Control
        type="text"
        placeholder="Search by name or email..."
        className="mb-3"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* TABLE */}
      <div style={{ overflowX: "auto" }}>
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentStudents.map((s, index) => (
              <tr key={index}>
                <td>{indexOfFirst + index + 1}</td>
                <td>{s.nameEnglish}</td>
                <td>{s.email}</td>
                <td>{s.mobile}</td>
                <td>{s.training}</td>

                <td>
                  <Button
  size="sm"
  onClick={() => handleView(s)}
  style={{
    backgroundColor: "orange",
    border: "none",
    color: "white"
  }}
>
  View More
</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* PAGINATION */}
      <Pagination className="justify-content-center mt-3 custom-pagination">
        <Pagination.Prev
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        />

        {[...Array(totalPages)].map((_, i) => (
          <Pagination.Item
            key={i}
            active={i + 1 === currentPage}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </Pagination.Item>
        ))}

        <Pagination.Next
          onClick={() =>
            setCurrentPage((p) => Math.min(p + 1, totalPages))
          }
        />
      </Pagination>

      {/* MODAL - FULL DATA */}
      {showModal && selectedStudent && (
        <div className="modal show d-block" style={{ background: "rgba(0,0,0,0.6)" }}>
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header bg-dark text-white">
                <h5>Full Student Details</h5>
                <button className="btn-close btn-close-white" onClick={() => setShowModal(false)} />
              </div>

              <div className="modal-body" style={{ maxHeight: "75vh", overflowY: "auto" }}>

                <p><b>Name (Eng):</b> {selectedStudent.nameEnglish}</p>
                <p><b>Name (Hindi):</b> {selectedStudent.nameHindi}</p>
                <p><b>Father:</b> {selectedStudent.fatherName}</p>
                <p><b>Mobile:</b> {selectedStudent.mobile}</p>
                <p><b>Email:</b> {selectedStudent.email}</p>
                <p><b>Aadhar:</b> {selectedStudent.aadhar}</p>
                <p><b>Category:</b> {selectedStudent.category}</p>
                <p><b>Course:</b> {selectedStudent.training}</p>
                <p><b>Plan:</b> {selectedStudent.plan}</p>
                <p><b>Place:</b> {selectedStudent.place}</p>
                <p><b>Date:</b> {selectedStudent.date}</p>
                <p><b>Address:</b> {selectedStudent.correspondenceAddress}</p>
                <p><b>Permanent Address:</b> {selectedStudent.permanentAddress}</p>
                <p><b>Sponsor:</b> {selectedStudent.sponsor}</p>

                <hr />

                {/* EDUCATION */}
                <h5>Education</h5>
                {selectedStudent.education && typeof selectedStudent.education === "object"
                  ? Object.entries(selectedStudent.education).map(([key, value], i) => (
                      <div key={i}>
                        <b>{key}:</b> {value}
                      </div>
                    ))
                  : "N/A"
                }

                <hr />

                {/* PHOTO */}
                <h5>Photo</h5>
                {selectedStudent.photo && (
                  <img
                    src={`http://localhost:8000/${selectedStudent.photo}`}
                    width="120"
                    style={{ borderRadius: "10px" }}
                  />
                )}

                <hr />

                {/* SIGNATURE */}
                <h5>Signature</h5>
                {selectedStudent.signature && (
                  <img
                    src={`http://localhost:8000/${selectedStudent.signature}`}
                    width="120"
                  />
                )}

                <hr />

                {/* DOCUMENTS */}
                <h5>Documents</h5>

                {selectedStudent.schoolLeaving && (
                  <p>📄 <a href={`http://localhost:8000/${selectedStudent.schoolLeaving}`} target="_blank">School Leaving</a></p>
                )}

                {selectedStudent.educationDoc && (
                  <p>📄 <a href={`http://localhost:8000/${selectedStudent.educationDoc}`} target="_blank">Education Doc</a></p>
                )}

                {selectedStudent.aadharDoc && (
                  <p>📄 <a href={`http://localhost:8000/${selectedStudent.aadharDoc}`} target="_blank">Aadhar</a></p>
                )}

                {selectedStudent.castCert && (
                  <p>📄 <a href={`http://localhost:8000/${selectedStudent.castCert}`} target="_blank">Caste Certificate</a></p>
                )}

                

              </div>

            </div>
          </div>
        </div>
      )}

    </Container>
  );
};

export default Students;
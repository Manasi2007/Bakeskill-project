import { useState, useEffect } from "react";

import CourseForm from "../pages/CourseForm";

export default function Courses() {

  const [courses, setCourses] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [editCourse, setEditCourse] =
    useState(null);

  const API =
    "http://localhost:8000/api/bakeskills";

  // FETCH COURSES
  const getCourses = () => {

    fetch(API)

      .then((res) => res.json())

      .then((data) => {

        const staticCourses = [

          {
            _id: "1",
            name: "Yeast Products 🥖",
            description: "Learn breads and buns",
            image: "yeastImg.jpg",
            static: true
          },

          {
            _id: "2",
            name: "Cookies 🍪",
            description: "Crunchy cookies",
            image: "cookiesImg.jpg",
            static: true
          },

          {
            _id: "3",
            name: "Puff 🥐",
            description: "Puff pastry",
            image: "puffImg.jpg",
            static: true
          },

          {
            _id: "4",
            name: "Cakes 🎂",
            description: "Professional cakes",
            image: "cakeImg.jpg",
            static: true
          }
        ];

        setCourses([
          ...staticCourses,
          ...data
        ]);
      });
  };

  useEffect(() => {

    getCourses();

  }, []);

  // SAVE COURSE
  const saveCourse = async (formData) => {

    if (editCourse) {

      await fetch(
        `${API}/${editCourse._id}`,
        {
          method: "PUT",
          body: formData
        }
      );

    } else {

      await fetch(
        `${API}/add`,
        {
          method: "POST",
          body: formData
        }
      );
    }

    setEditCourse(null);

    setShowForm(false);

    getCourses();
  };

  // DELETE COURSE
  const deleteCourse = async (
    id,
    isStatic
  ) => {

    if (isStatic) {

      alert(
        "Default courses cannot be deleted 😄"
      );

      return;
    }

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this course?"
      );

    if (!confirmDelete) return;

    await fetch(
      `${API}/${id}`,
      {
        method: "DELETE"
      }
    );

    getCourses();
  };

  return (

    <div style={{ padding: "30px" }}>

      <div style={styles.header}>

        <h1 style={styles.heading}>
          Baking Courses Dashboard 🎂
        </h1>

        <button

          style={styles.addBtn}

          onClick={() => {

            setEditCourse(null);

            setShowForm(true);
          }}
        >
          ➕ Add Course
        </button>

      </div>

      {/* TABLE */}
      <div style={styles.tableContainer}>

        <table style={styles.table}>

          <thead>

            <tr style={styles.headRow}>

              <th style={styles.th}>
                Course
              </th>

              <th style={styles.th}>
                Description
              </th>

              <th style={styles.th}>
                Image
              </th>

              <th style={styles.th}>
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {courses.map((course) => (

              <tr key={course._id}>

                <td style={styles.td}>
                  {course.name}
                </td>

                <td style={styles.td}>
                  {course.description}
                </td>

                <td style={styles.td}>

                  <img

                    src={
                      course.static

                        ? `/src/assets/${course.image}`

                        : `http://localhost:8000/uploads/${course.image}`
                    }

                    alt={course.name}

                    style={styles.image}
                  />

                </td>

                <td style={styles.td}>

                  {!course.static && (

                    <>

                      {/* EDIT */}
                      <button

                        style={styles.editBtn}

                        onClick={() => {

                          setEditCourse(course);

                          setShowForm(true);
                        }}
                      >
                        ✏ Edit
                      </button>

                      {/* DELETE */}
                      <button

                        style={styles.deleteBtn}

                        onClick={() =>
                          deleteCourse(
                            course._id,
                            course.static
                          )
                        }
                      >
                        Delete
                      </button>

                    </>

                  )}

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* FORM */}
      {showForm && (

        <CourseForm

          editCourse={editCourse}

          onClose={() =>
            setShowForm(false)
          }

          onSave={saveCourse}
        />
      )}

    </div>
  );
}

const styles = {

  header: {

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: "20px"
  },

  heading: {

    color: "#cf4f1d",

    fontWeight: "bold"
  },

  addBtn: {

    background:
      "linear-gradient(90deg,#cf4f1d,#a93e16)",

    border: "none",

    color: "white",

    padding: "12px 20px",

    borderRadius: "12px",

    fontWeight: "bold",

    cursor: "pointer"
  },

  tableContainer: {

    background: "#fff",

    borderRadius: "20px",

    padding: "20px",

    boxShadow:
      "0 10px 30px rgba(0,0,0,0.1)"
  },

  table: {

    width: "100%",

    borderCollapse: "collapse"
  },

  headRow: {

    background:
      "linear-gradient(90deg,#cf4f1d,#a93e16)",

    color: "white"
  },

  th: {

    padding: "18px",

    textAlign: "center"
  },

  td: {

    padding: "18px",

    textAlign: "center",

    borderBottom:
      "1px solid #eee"
  },

  image: {

    width: "110px",

    height: "80px",

    borderRadius: "12px",

    objectFit: "cover"
  },

  editBtn: {

    background: "#28a745",

    border: "none",

    color: "white",

    padding: "10px 15px",

    borderRadius: "10px",

    marginRight: "10px",

    cursor: "pointer"
  },

  deleteBtn: {

    background: "#cf4f1d",

    border: "none",

    color: "white",

    padding: "10px 15px",

    borderRadius: "10px",

    cursor: "pointer"
  }
};
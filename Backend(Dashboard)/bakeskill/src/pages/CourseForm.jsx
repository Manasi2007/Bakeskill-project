import { useState } from "react";

export default function CourseForm({
  onClose,
  onSave,
  editCourse
}) {

  const [name, setName] = useState(
    editCourse?.name || ""
  );

  const [description, setDescription] = useState(
    editCourse?.description || ""
  );

  const [image, setImage] = useState(null);

  const handleSubmit = () => {

    if (!name || !description) return;

    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);

    if(image){
      formData.append("image", image);
    }

    onSave(formData);

    onClose();
  };

  return (

    <div style={modalStyle}>

      <div style={boxStyle}>

        <h3>
          {editCourse
            ? "Edit Course"
            : "Add Course"}
        </h3>

        <input
          placeholder="Course Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <br /><br />

        <input
          type="file"
          onChange={(e)=>
            setImage(e.target.files[0])
          }
        />

        <br /><br />

        <button onClick={handleSubmit}>
          {editCourse
            ? "Update"
            : "Create"}
        </button>

        <button onClick={onClose}>
          Cancel
        </button>

      </div>

    </div>
  );
}

const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
};

const boxStyle = {
  background: "#fff",
  padding: "20px",
  width: "300px",
  margin: "100px auto",
};
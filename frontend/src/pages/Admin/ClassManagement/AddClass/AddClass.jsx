import { useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import subjects from "../../../../data/subjects";


function AddClass() {
    const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [formData, setFormData] = useState({
    className: "",
    subjects: ""
  });

  const navigate = useNavigate()
  const handleSubjectChange = (e) => {
  const value = e.target.value;

  if (
    value &&
    !selectedSubjects.includes(value)
  ) {
    setSelectedSubjects([
      ...selectedSubjects,
      value
    ]);
  }
};
const removeSubject = (subject) => {
  setSelectedSubjects(
    selectedSubjects.filter(
      (s) => s !== subject
    )
  );
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
     await axios.post(
  "http://localhost:5050/api/classes",
  {
    className: formData.className,
    subjects: selectedSubjects
  }
);

      alert("Class Added Successfully");
        navigate("/admin/view-class");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="form-container">
        <h1 className="form-title">Add Class</h1>

        <form onSubmit={handleSubmit}>
          <input
            className="form-input"
            type="text"
            placeholder="Class Name (10A)"
            value={formData.className}
            onChange={(e) =>
              setFormData({
                ...formData,
                className: e.target.value
              })
            }
          />
        <select
  className="form-select"
  onChange={handleSubjectChange}
>
  <option value="">
    Select Subject
  </option>

  {subjects.map((sub) => (
    <option
      key={sub}
      value={sub}
    >
      {sub}
    </option>
  ))}
</select>

          <div className="selected-subjects">

  {selectedSubjects.map((sub) => (
    <span
      key={sub}
      className="subject-chip"
      onClick={() =>
        removeSubject(sub)
      }
    >
      {sub} ✕
    </span>
  ))}

</div>
          <button
            className="form-button"
            type="submit"
          >
            Save Class
          </button>
        </form>
      </div>
    </>
  );
}

export default AddClass;
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

import subjects from "../../../../data/subjects";

import "./EditClass.css";

function EditClass() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [className, setClassName] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  useEffect(() => {
    fetchClass();
  }, []);

  const fetchClass = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/classes"
      );

      const cls = res.data.classes.find(
        (c) => c._id === id
      );

      if (cls) {
        setClassName(cls.className);
        setSelectedSubjects(cls.subjects || []);
      }
    } catch (error) {
      console.log(error);
    }
  };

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
      await axios.put(
        `http://localhost:5050/api/classes/${id}`,
        {
          className,
          subjects: selectedSubjects
        }
      );

      alert("Class Updated Successfully");

      navigate("/admin/view-class");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="edit-class-container">

        <h1>Edit Class</h1>

        <form
          className="edit-class-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            value={className}
            onChange={(e) =>
              setClassName(e.target.value)
            }
            placeholder="Class Name"
          />

          <select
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

          <div className="subject-list">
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

          <button type="submit">
            Update Class
          </button>

        </form>

      </div>
    </>
  );
}

export default EditClass;
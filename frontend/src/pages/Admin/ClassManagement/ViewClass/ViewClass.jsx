import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

import "./ViewClass.css";

function ViewClass() {
  const [classes, setClasses] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/classes"
      );

      setClasses(res.data.classes || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this class?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5050/api/classes/${id}`
      );

      alert("Class Deleted Successfully");

      fetchClasses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="page-layout">
        <Sidebar />

        <div className="view-class-container">
          <h1 className="view-class-title">
            Class Management
          </h1>

          <table className="class-table">
            <thead>
              <tr>
                <th>Class Name</th>
                <th>Subjects</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {classes.length > 0 ? (
                classes.map((cls) => (
                  <tr key={cls._id}>
                    <td>{cls.className}</td>

                    <td>
                      {cls.subjects?.map((sub) => (
                        <span
                          key={sub}
                          className="subject-badge"
                        >
                          {sub}
                        </span>
                      ))}
                    </td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(
                            `/admin/edit-class/${cls._id}`
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(cls._id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">
                    No Classes Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ViewClass;
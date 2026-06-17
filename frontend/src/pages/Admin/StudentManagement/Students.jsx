import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "../TeacherManagement/Teachers.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("");

  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/students"
      );

      setStudents(res.data.students || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/classes"
      );

      setClasses(res.data.classes || []);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete Student?")) return;

    try {
      await axios.delete(
        `http://localhost:5050/api/students/${id}`
      );

      fetchStudents();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (
        selectedClass === "" ||
        student.className === selectedClass
      )
  );

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="page">
        <div className="container">

          <h1>Students</h1>

          <button
            className="addBtn"
            onClick={() =>
              navigate("/admin/add-student")
            }
          >
            + Add Student
          </button>

          <div
            style={{
              display: "flex",
              gap: "10px",
              margin: "20px 0"
            }}
          >

            <input
              type="text"
              placeholder="Search Student..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <select
              value={selectedClass}
              onChange={(e) =>
                setSelectedClass(e.target.value)
              }
            >
              <option value="">
                All Classes
              </option>

              {classes.map((cls) => (
                <option
                  key={cls._id}
                  value={cls.className}
                >
                  {cls.className}
                </option>
              ))}
            </select>

          </div>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginBottom: "20px"
            }}
          >
            <div>
              Total Students: {students.length}
            </div>

            <div>
              Showing: {filteredStudents.length}
            </div>
          </div>

          <table className="table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Class</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredStudents.length > 0 ? (

                filteredStudents.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.rollNumber}</td>
                    <td>{s.className}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>

                    <td>

                      <button
                        onClick={() =>
                          navigate(
                            `/admin/edit-student/${s._id}`
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteStudent(s._id)
                        }
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))

              ) : (

                <tr>
                  <td colSpan="5">
                    No Students Found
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

export default Students;
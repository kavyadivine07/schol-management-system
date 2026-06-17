import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "./Teachers.css";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const navigate = useNavigate();

  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/teachers");
      setTeachers(res.data.teachers);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTeacher = async (id) => {
    if (!window.confirm("Delete Teacher?")) return;

    await axios.delete(`http://localhost:5050/api/teachers/${id}`);
    fetchTeachers();
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5050/api/teachers/${id}`, { status });
    fetchTeachers();
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <>
   

      <Navbar />
      
      <Sidebar />
       <div className="page">
      

      <div className="container">
        <h1>Teachers</h1>

        <button
          className="addBtn"
          onClick={() => navigate("/admin/add-teacher")}
        >
          + Add Teacher
        </button>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Employee ID</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {teachers.map((t) => (
              <tr key={t._id}>
                <td>{t.name}</td>
                <td>{t.employeeId}</td>
                <td>{t.email}</td>
                <td>{t.subject}</td>
                <td>{t.salary}</td>
                <td>
                  <button
                    className={t.status}
                    onClick={() =>
                      updateStatus(
                        t._id,
                        t.status === "active" ? "inactive" : "active"
                      )
                    }
                  >
                    {t.status}
                  </button>
                </td>
                <td>
                  <button onClick={() => navigate(`/admin/edit-teacher/${t._id}`)}>
                    Edit
                  </button>
                  <button onClick={() => deleteTeacher(t._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
 </>
   
  );
}

export default Teachers;
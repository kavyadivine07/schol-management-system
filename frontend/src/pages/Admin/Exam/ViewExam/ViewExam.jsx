import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import "./ViewExam.css";

function ViewExam() {
  const [exams, setExams] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/exams");
      setExams(res.data.exams || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5050/api/exams/${id}`);
      alert("Exam Deleted");
      fetchExams();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="view-container">
        <div className="header">
          <h1>Exams</h1>

          <button
            className="add-btn"
            onClick={() => navigate("/admin/add-exam")}
          >
            + Add Exam
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Exam Name</th>
              <th>Class</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {exams.length > 0 ? (
              exams.map((exam) => (
                <tr key={exam._id}>
                  <td>{exam.examName}</td>
                  <td>{exam.className}</td>
                  <td>
                    {exam.examDate
                      ? new Date(exam.examDate).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/admin/edit-exam/${exam._id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(exam._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Exams Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ViewExam;
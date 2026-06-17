import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import "./ViewResult.css";
import { useNavigate } from "react-router-dom";


function ViewResult() {
  const [results, setResults] = useState([]);

  const navigate = useNavigate();

  
  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/results");
      setResults(res.data.results || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
  try {
    await axios.delete(
      `http://localhost:5050/api/results/${id}`
    );

    alert("Result Deleted");
    fetchResults();

  } catch (error) {
    console.log(error);
  }
};
  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="view-result-container">
        <h1>All Results</h1>

        <table className="result-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No</th>
              <th>Class</th>
              <th>Exam</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {results.length > 0 ? (
              results.map((res) => (
                <tr key={res._id}>
                  <td>{res.studentName}</td>
                  <td>{res.rollNumber}</td>
                  <td>{res.className}</td>
                  <td>{res.examId?.examName}</td>
                  <td>{res.total}</td>
                  <td>
                    <span className={`grade ${res.grade}`}>
                      {res.grade}
                    </span>
                  </td>
                    <td>
  <button
    className="view-btn"
    onClick={() =>
      navigate(`/admin/edit-result/${res._id}`)
    }
  >
    Edit
  </button>

  <button
    className="delete-btn"
    onClick={() => handleDelete(res._id)}
  >
    Delete
  </button>
</td>
                  
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">
                  No Results Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ViewResult;
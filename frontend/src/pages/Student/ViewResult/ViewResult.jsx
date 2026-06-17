import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "./ViewResult.css";

function ViewResult() {
  const [results, setResults] = useState([]);

  const studentId = localStorage.getItem("userId");

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5050/api/results/student/${studentId}`
      );

      setResults(res.data.results || []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="view-result-container">
        <h1>My Results</h1>

        <table className="result-table">
          <thead>
            <tr>
              <th>Exam</th>
              <th>Total</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {results.length > 0 ? (
              results.map((res) => (
                <tr key={res._id}>
                  <td>{res.examId?.examName}</td>
                  <td>{res.total}</td>
                  <td>
                    <span className={`grade ${res.grade}`}>
                      {res.grade}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No Results Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ViewResult;
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import "./Result.css";

function Result() {

  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="result-page">

        <h1>Result Management</h1>

        <div className="result-cards">

          <div
            className="result-card"
            onClick={() => navigate("/admin/add-result")}
          >
            <h2>Add Result</h2>
            <p>
              Enter marks and create new student results.
            </p>
          </div>

          <div
            className="result-card"
            onClick={() => navigate("/admin/view-result")}
          >
            <h2>View Results</h2>
            <p>
              View, edit and manage all student results.
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default Result;
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";



function Exams() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="class-page">

        <h1>Exam Management</h1>

        <div className="class-cards">

          <div
            className="class-card"
            onClick={() => navigate("/admin/add-exam")}
          >
            <h2>Add Exam</h2>

            <p>
              Create a new exam.
            </p>
          </div>

          <div
            className="class-card"
            onClick={() => navigate("/admin/view-exam")}
          >
            <h2>View Exams</h2>

            <p>
              View and manage all exams.
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default Exams;
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";

function ViewAllLeaveRequests() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="class-page">

        <h1>Leave Management</h1>

        <div className="class-cards">

          <div
            className="class-card"
            onClick={() => navigate("/admin/teacher-leaves")}
          >
            <h2>Teacher Leave Requests</h2>

            <p>
              View and manage all teacher leave requests.
            </p>
          </div>

          <div
            className="class-card"
            onClick={() => navigate("/admin/student-leaves")}
          >
            <h2>Student Leave Requests</h2>

            <p>
              View and manage all student leave requests.
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default ViewAllLeaveRequests;
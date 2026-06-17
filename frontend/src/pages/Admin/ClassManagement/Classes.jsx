import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";

import "./Classes.css";

function Classes() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="class-page">

        <h1>Class Management</h1>

        <div className="class-cards">

          <div
            className="class-card"
            onClick={() => navigate("/admin/add-class")}
          >
            <h2>Add Class</h2>
            <p>
              Create a new class and assign subjects.
            </p>
          </div>

          <div
            className="class-card"
            onClick={() => navigate("/admin/view-class")}
          >
            <h2>View Classes</h2>
            <p>
              View and manage all classes.
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default Classes;
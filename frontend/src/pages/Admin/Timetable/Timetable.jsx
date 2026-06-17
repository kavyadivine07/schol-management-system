import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import "./Timetable.css";

function TimeTable() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="timetable-page">

       

        <div className="timetable-cards">
     
           <h1>Time Table Management</h1>
        
          <div
            className="timetable-card"
            onClick={() => navigate("/admin/add-timetable")}
          >
            <h2>Add Time Table</h2>
            <p>Create new class timetable</p>
          </div>

          <div
            className="timetable-card"
            onClick={() => navigate("/admin/view-timetable")}
          >
            <h2>View Time Table</h2>
            <p>View and manage all timetables</p>
          </div>

        </div>

      </div>
    </>
  );
}

export default TimeTable;
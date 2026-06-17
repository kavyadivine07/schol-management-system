import { useEffect, useState } from "react";
import axios from "axios";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [scheduleCount, setScheduleCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const studentId = localStorage.getItem("studentId");

      const res = await axios.get(
        `http://localhost:5050/api/timetable/student/${studentId}`
      );

      const timetable = res.data.timetable || [];

      setScheduleCount(timetable.length);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dash-container">
      <h1>Student Dashboard </h1>

      <div className="cards">
        <div className="card orange">
          <h3>Total Schedule</h3>
          <p>{scheduleCount}</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
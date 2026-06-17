import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "./MyTimetable.css";

import { useNavigate } from "react-router-dom";

function MyTimetable() {
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [classes, setClasses] = useState([]); // ✅ FIXED
  const [classFilter, setClassFilter] = useState("");

  useEffect(() => {
    fetchData();
    fetchClasses();
  }, []);

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const teacherId = localStorage.getItem("teacherId");

      if (!teacherId) {
        alert("Teacher ID missing");
        return;
      }

      const res = await axios.get(
        `http://localhost:5050/api/timetable/teacher/${teacherId}`
      );

      setData(res.data.timetable || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/classes");

      setClasses(Array.isArray(res.data.classes) ? res.data.classes : []);
    } catch (err) {
      console.log(err);
      setClasses([]);
    }
  };

  const filteredData = data
    .filter((item) => {
      const itemDate = new Date(item.startDate);

      const from = fromDate ? new Date(fromDate) : null;
      const to = toDate ? new Date(toDate) : null;

      if (from && itemDate < from) return false;
      if (to && itemDate > to) return false;

      if (classFilter && item.className !== classFilter) return false;

      return true;
    })
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

  return (
    <>
      <Navbar />

      <div className="app-layout">
        <Sidebar />


        <div className="main-content">
          <div className="header-bar">
  <button className="back-btn" onClick={() => navigate(-1)}>
    ← Back
  </button>

  <h1 className="title">My Timetable</h1>
</div>
          <div className="timetable-container">
            <h1 className="title">My Timetable</h1>

            {/* FILTERS */}
            <div className="filters">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />

              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />

              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
              >
                <option value="">All Classes</option>

                {classes.map((cls) => (
                  <option key={cls._id} value={cls.className}>
                    {cls.className}
                  </option>
                ))}
              </select>
            </div>

            {/* TABLE */}
            <table className="timetable">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Date</th>
                  <th>Subject</th>
                </tr>
              </thead>

              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.className}</td>
                      <td>{item.startDate}</td>
                      <td>{item.subject}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: "center" }}>
                      No timetable found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default MyTimetable;
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import days from "../../../../data/days";
import "./ViewTimetable.css";
import { useNavigate } from "react-router-dom";

function ViewTimetable() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [timetableData, setTimetableData] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/classes"
      );

      setClasses(res.data.classes || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAvailableDates = async (className) => {
    try {
      const res = await axios.get(
        `http://localhost:5050/api/timetable/dates/${className}`
      );

      setAvailableDates(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTimetable = async (className, startDate) => {
    try {
      const res = await axios.get(
        `http://localhost:5050/api/timetable/${className}/${startDate}`
      );

      setTimetableData(res.data);
    } catch (err) {
      console.log(err);
      setTimetableData(null);
    }
  };

  const handleClassChange = (e) => {
    const className = e.target.value;

    setSelectedClass(className);
    setSelectedDate("");
    setTimetableData(null);
    setAvailableDates([]);

    if (className) {
      fetchAvailableDates(className);
    }
  };

  const handleDateChange = (e) => {
    const date = e.target.value;

    setSelectedDate(date);

    if (selectedClass && date) {
      fetchTimetable(selectedClass, date);
    }
  };

  const getWeekDates = (startDate) => {
    if (!startDate) return [];

    const base = new Date(startDate);

    return days.map((_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);

      return d.toISOString().split("T")[0];
    });
  };

  const handleDelete = async () => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this timetable?"
  );

  if (!confirmDelete) return;

  try {

    await axios.delete(
      `http://localhost:5050/api/timetable/delete/${timetableData._id}`
    );

    alert("Timetable Deleted Successfully");

    setTimetableData(null);
    setSelectedDate("");

    fetchAvailableDates(selectedClass);

  } catch (err) {
    console.log(err);
    alert("Delete Failed");
  }
};


  return (
    <>
      <Navbar />

      <div className="page-layout">
        <Sidebar />

        <div className="view-timetable-wrapper">
          <h1>View Timetable</h1>

          <div className="selectors">
            <div className="class-selector">
              <label>Select Class</label>

              <select
                value={selectedClass}
                onChange={handleClassChange}
              >
                <option value="">
                  Select Class
                </option>

                {classes.map((cls) => (
                  <option
                    key={cls._id}
                    value={cls.className}
                  >
                    {cls.className}
                  </option>
                ))}
              </select>
            </div>

            {selectedClass && (
              <div className="date-selector">
                <label>Select Week</label>

                <select
                  value={selectedDate}
                  onChange={handleDateChange}
                >
                  <option value="">
                    Select Week
                  </option>

                  {availableDates.map(
                    (item, index) => (
                      <option
                        key={index}
                        value={item.startDate}
                      >
                        {item.startDate}
                      </option>
                    )
                  )}
                </select>
              </div>
            )}
          </div>

          {timetableData && (
            <>
              <div className="timetable-info">
                <div className="info-header">

                  <div>
                    <h3>
                      Class : {timetableData.className}
                    </h3>

                    <p>
                      Week Starting :{" "}
                      {timetableData.startDate}
                    </p>
                  </div>

                 <div className="action-buttons">

  <button
    className="edit-btn"
    onClick={() =>
      navigate(
        `/admin/edit-timetable/${timetableData._id}`
      )
    }
  >
    Edit Timetable
  </button>

  <button
    className="delete-btn"
    onClick={handleDelete}
  >
    Delete Timetable
  </button>

</div>

                </div>
              </div>

              <div className="table-container">
                <table className="timetable-table">
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Date</th>
                      <th>Period 1</th>
                      <th>Period 2</th>
                      <th>Period 3</th>
                      <th>Period 4</th>
                    </tr>
                  </thead>

                  <tbody>
                    {days.map((day, index) => (
                      <tr key={day}>
                        <td className="day-column">
                          {day}
                        </td>

                        <td>
                          {
                            getWeekDates(
                              timetableData.startDate
                            )[index]
                          }
                        </td>

                        <td>
                          {timetableData?.timetable?.[day]?.period1 || (
                            <span className="free-period">
                              Free Period
                            </span>
                          )}
                        </td>

                        <td>
                          {timetableData?.timetable?.[day]?.period2 || (
                            <span className="free-period">
                              Free Period
                            </span>
                          )}
                        </td>

                        <td>
                          {timetableData?.timetable?.[day]?.period3 || (
                            <span className="free-period">
                              Free Period
                            </span>
                          )}
                        </td>

                        <td>
                          {timetableData?.timetable?.[day]?.period4 || (
                            <span className="free-period">
                              Free Period
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {selectedClass &&
            selectedDate &&
            !timetableData && (
              <div className="no-data">
                No timetable found for this week
              </div>
            )}
        </div>
      </div>
    </>
  );
}

export default ViewTimetable;
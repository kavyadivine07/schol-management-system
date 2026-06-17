import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../../../components/Sidebar/Sidebar";
import Navbar from "../../../../components/Navbar/Navbar";
import "../TeacherLeaveRequest/LeaveRequests.css";

function StudentLeaveRequests() {
  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/student-leaves"
      );

      setLeaves(res.data.leaves);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5050/api/student-leaves/${id}`,
        { status }
      );

      fetchLeaves();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="leave-page">
        <h1>Student Leave Requests</h1>

        <table className="leave-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id}>
                <td>{leave.studentName}</td>
                <td>{leave.fromDate}</td>
                <td>{leave.toDate}</td>
                <td>{leave.reason}</td>

                <td>
                  <span className={`status ${leave.status}`}>
                    {leave.status}
                  </span>
                </td>

                <td>
                  <button
                    className="approve-btn"
                    onClick={() =>
                      updateStatus(
                        leave._id,
                        "Approved"
                      )
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      updateStatus(
                        leave._id,
                        "Rejected"
                      )
                    }
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default StudentLeaveRequests;
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./AddStudent.css";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

function AddStudent() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    className: "",
    email: "",
    address: "",
    phone: "",
  });

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/students");
      setStudents(res.data.students || []);
      console.log("STUDENTS :", res.data.students)
    } catch (error) {
      console.log(error);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/classes");
      setClasses(res.data.classes || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      let updated = {
        ...prev,
        [name]: value,
      };

      if (name === "className") {
        const count = students.filter(
          (s) => s.className === value
        ).length;

        updated.rollNumber = count + 1;
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5050/api/students",
        formData
      );

      alert("Student Added Successfully");
      navigate("/admin/students");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="form-container">
        <h1>Add Student</h1>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            name="rollNumber"
            value={formData.rollNumber}
            readOnly
          />

          <select
            name="className"
            value={formData.className}
            onChange={handleChange}
          >
            <option value="">Select Class</option>
            {classes.map((cls) => (
              <option key={cls._id} value={cls.className}>
                {cls.className}
              </option>
            ))}
          </select>

          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <button type="submit">Add Student</button>
        </form>
      </div>
    </>
  );
}

export default AddStudent;
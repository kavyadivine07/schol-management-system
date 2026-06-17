import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import classes from "../../../../data/classes";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import "./EditTeacher.css";
import subjects from "../../../../data/subjects";



function EditTeacher() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    subject: "",
    salary: "",
    address: "",
    status: ""
  });

  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    await fetchAllTeachers();
    await fetchTeacher();
  };

  const fetchAllTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/teachers");
      setTeachers(res.data.teachers);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTeacher = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/teachers");

      console.log("API Response:", res.data);
    console.log("ID:", id);
      const teacher = res.data.teachers.find((t) => t._id === id);
console.log("found Teacher:teacher")
      if (teacher) {
        setFormData(teacher);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5050/api/teachers/${id}`,
        formData
      );

      alert("Teacher Updated");
      navigate("/admin/teachers");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="form-container">

      <Navbar />
      <Sidebar />

      <h1 className="form-title">Edit Teacher</h1>

      <form onSubmit={handleSubmit}>

        <input
          className="form-input"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Teacher Name"
        />

        <input
          className="form-input"
          name="employeeId"
          value={formData.employeeId}
          onChange={handleChange}
          placeholder="Employee ID"
        />

        <select
  className="form-select"
  name="subject"
  value={formData.subject}
  onChange={handleChange}
>
  <option value="">Select Subject</option>

  {subjects.map((sub, index) => (
    <option key={index} value={sub}>
      {sub}
    </option>
  ))}
</select>

        <input
  className="form-input"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Email"
/>

<input
  className="form-input"
  name="password"
  value={formData.password}
  onChange={handleChange}
  placeholder="Password"
/>
        <input
          className="form-input"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          placeholder="Salary"
        />

        <input
          className="form-input"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Address"
        />

        <select
          className="form-select"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button className="form-button" type="submit">
          Update Teacher
        </button>

      </form>
    </div>
  );
}

export default EditTeacher;
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import subjects from "../../../../data/subjects"; // make sure this file exists
import "./AddTeacher.css"
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

function AddTeacher() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    email:"",
    password:"",
    subject: "",
    salary: "",
    address: "",
    status: "active"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5050/api/teachers",
        formData
      );

      if (res.data.success) {
        alert("Teacher Added Successfully");
        navigate("/admin/teachers");
      }

    } catch (error) {
      if (error.response?.status === 400) {
    alert(error.response.data.message);
  } else {
    alert("Something went wrong");
  }
      console.log(error);
    }
  };

  return (
    <div className="form-container">
      <Navbar/>
      <Sidebar/>
      
      <h1>Add Teacher</h1>

      <form onSubmit={handleSubmit}>

        {/* NAME */}
        <input
          type="text"
          name="name"
          placeholder="Teacher Name"
          value={formData.name}
          onChange={handleChange}
        />

        {/* EMPLOYEE ID */}
        <input
          type="text"
          name="employeeId"
          placeholder="Employee ID"
          value={formData.employeeId}
          onChange={handleChange}
        />
        <input
  type="email"
  name="email"
  placeholder="Email"
  value={formData.email}
  onChange={handleChange}
/>


        {/* SUBJECT DROPDOWN */}
        <select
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

        {/* SALARY */}
        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
        />

        {/* ADDRESS */}
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />

        {/* STATUS */}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        {/* SUBMIT */}
        <button type="submit">
          Add Teacher
        </button>

      </form>
    </div>
  );
}

export default AddTeacher;
import axios from "axios";

const BASE_URL = "http://localhost:5050/api/attendance";

export const getAttendance = () => axios.get(BASE_URL);

export const markAttendance = (data) =>
  axios.post(`${BASE_URL}/mark`, data);

export const getStudentAttendance = (id) =>
  axios.get(`${BASE_URL}/${id}`);
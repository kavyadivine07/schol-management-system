import "./Sidebar.css"
import {Link} from "react-router-dom"


function Sidebar(){
    const role= localStorage.getItem("role");

 const adminMenu = [
  {
    name: "Dashboard",
    path: "/dashboard",
  },
  {
   name: "Teachers Management",
    path: "/admin/teachers",
  },
   {
    name: "Students Management",
    path: "/admin/students",
  },
  {
    name: "Manage Classes",
    path: "/admin/classes",
  },
  {
    name: "Timetable",
    path: "/admin/timetable",
  },
  {
    name: "Results",
    path: "/admin/result",
  },
  {
    name: "Leave Requests",
    path: "/admin/leave-request",
  },
  {
  name: "Exams",
  path: "/admin/exams",
},
{
  name:"Attendance",
  path:"/admin/attendance",
}
];

    const teacherMenu = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "My Timetable", path: "/teacher/my-timetable" },
  { name: "Class Timetable", path: "/teacher/class-timetable" },
  { name: "Apply Leave", path: "/teacher/apply-leave" },
  { name: "View Result", path: "/teacher/view-result" },
  { name: "Attendance", path: "/teacher/attendance" }
];

    const studentMenu = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "View Timetable", path: "/student/view-timetable" },
  { name: "Apply Leave", path: "/student/apply-leave" },
  { name: "View Result", path: "/student/view-result" },
  { name:"Attendance",path:"/student/attendance"}
];

    const menu = 
    role==="admin"? adminMenu :role==="teacher"? teacherMenu :studentMenu;

    return(
        <>
        <div>
            <div className="sidebar">
                <h2>Menu</h2>

                <ul className="sidebar-menu">

                    {menu.map((item,index)=>(
                        <li key={index}>
                            <Link to={item.path} className="sidebar-link" >{item.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        </>
    )



}export default Sidebar;

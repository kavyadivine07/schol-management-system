import {BrowserRouter,Routes,Route} from "react-router-dom";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
//import Dashboard from "./pages/Dashboard/Dashboard";
import Dashboard from "./pages/Dashboard/Dashboard";

import Profile from "./pages/Profile/Profile";

import ProtectedRoute from "./routes/ProtectedRoutes";

import Home from "./pages/Home/Home"
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import News from "./pages/News/News";




import Students from "./pages/Admin/StudentManagement/Students";
import AddStudent from "./pages/Admin/StudentManagement/AddStudent/AddStudent";
import EditStudent from "./pages/Admin/StudentManagement/EditStudent/EditStudent";

import Teachers from "./pages/Admin/TeacherManagement/Teachers";
import AddTeacher from "./pages/Admin/TeacherManagement/AddTeacher/AddTeacher";
import EditTeacher from "./pages/Admin/TeacherManagement/EditTeacher/EditTeacher";


import ViewAllLeaveRequests from "./pages/Admin/LeaveRequests/ViewAllLeaveREquest";
import StudentApplyLeave from "./pages/Student/ApplyLeave/ApplyLeave";
import ApplyLeave from "./pages/Teacher/ApplyLeave/ApplyLeave";
import StudentLeaveRequests from "./pages/Admin/LeaveRequests/StudentLeavleRequest/ViewStudentLeaves";
import LeaveRequests from "./pages/Admin/LeaveRequests/TeacherLeaveRequest/LeaveRequests"

import AddResult from "./pages/Admin/Result/AddResult/AddResult";
import Result from "./pages/Admin/Result/Result";
import AdminViewResult from "./pages/Admin/Result/ViewResult/ViewResult";
import EditResult from "./pages/Admin/Result/EditResult/EditResult";

import TimeTable from "./pages/Admin/Timetable/Timetable";
// import AddTimetable from "./pages/Admin/Timetable/AddTimetable";
import ViewTimetable from "./pages/Admin/Timetable/ViewTimetable/ViewTimetable";
import AddTimetable from "./pages/Admin/Timetable/AddTimetable/AddTimetable";
import EditTimetable from "./pages/Admin/Timetable/EditTimetable/EditTimetable"



import Classes from "./pages/Admin/ClassManagement/Classes";
import AddClass from "./pages/Admin/ClassManagement/AddClass/AddClass";
import ViewClass from "./pages/Admin/ClassManagement/ViewClass/ViewClass";
import EditClass from "./pages/Admin/ClassManagement/EditClass/EditClass";


import Exams from "./pages/Admin/Exam/Exam";
import AddExam from "./pages/Admin/Exam/AddExam/AddExam";
import ViewExam from "./pages/Admin/Exam/ViewExam/ViewExam";
import EditExam from "./pages/Admin/Exam/EditExam/EditExam"


//teacher side 

import MyTimetable from "./pages/Teacher/MyTimetable/MyTimetable";
import ClassTimetable from "./pages/Teacher/ClassTimetable/ClassTimetable"
import TeacherViewResult from "./pages/Teacher/ViewResult/ViewResult";

//student side

import StudentTimetable from "./pages/Student/ViewTimetable/ViewTimetable";
import StudentViewResult from "./pages/Student/ViewResult/ViewResult";

//attendance side

import Attendance from "./pages/Attendance/Attendance";
import StudentAttendance from "./pages/Attendance/StudentAttandance/StudentAttendance";
import TeacherAttendance from "./pages/Attendance/TeacherAttendance/TeacherAttendance";
import MarkAttendance from "./pages/Teacher/Attendance/MarkAttendance/MarkAttendance"
import ViewAttendance from "./pages/Teacher/Attendance/ViewAttendance/ViewAttendance"
import TeachAttendance from "./pages/Teacher/Attendance/TeachAttendance"


function App(){

    return(
        <>
        <BrowserRouter>
        <Routes>
        <Route path="/login" element ={<Login/>}/>
             <Route path="/" element ={<Home/>}/>
        <Route path="/register" element={<Register/>}/>

       
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>

      
      <Route
  path="/admin/teachers"
  element={
    <ProtectedRoute>
      <Teachers />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/students"
  element={
    <ProtectedRoute>
      <Students />
    </ProtectedRoute>
  }
/>
<Route
 path="/admin/edit-teacher/:id"
 element={
 <ProtectedRoute><EditTeacher /></ProtectedRoute>}/>

<Route
  path="/admin/add-student"
  element={
    <ProtectedRoute><AddStudent /></ProtectedRoute>
  }
/>
<Route
  path="/admin/edit-student/:id"
  element={
    <ProtectedRoute><EditStudent /></ProtectedRoute>
  }
/>
<Route
  path="/student/apply-leave"
  element={<StudentApplyLeave />}
/>

<Route
  path="/admin/student-leaves"
  element={<StudentLeaveRequests />}
/>
<Route
  path="/admin/leave-request"
  element={<ViewAllLeaveRequests />}
/>

<Route
path="/teacher/apply-leave" element={
  <ProtectedRoute>
    <ApplyLeave/>
  </ProtectedRoute>
}
/>
<Route
  path="/admin/teacher-leaves"
  element={
    <ProtectedRoute>
      <LeaveRequests />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/result"
  element={
    <ProtectedRoute>
      <Result />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/add-result"
  element={
    <ProtectedRoute>
      <AddResult />
    </ProtectedRoute>
  }
/>

<Route path="/admin/add-teacher" element={
  <ProtectedRoute>
    <AddTeacher/>
  </ProtectedRoute>
}
/>
<Route
  path="/admin/view-result"
  element={
    <ProtectedRoute>
      <AdminViewResult />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/edit-result/:id"
  element={
    <ProtectedRoute>
      <EditResult />
    </ProtectedRoute>
  }
/>
<Route path="/admin/timetable" element={
  <ProtectedRoute>
    <TimeTable/>
  </ProtectedRoute>
}
  />

<Route path="/admin/add-timetable" element={
  <ProtectedRoute>
    <AddTimetable/>
  </ProtectedRoute>
 } />

<Route path="/admin/view-timetable" element={
  <ProtectedRoute>
<ViewTimetable />
  </ProtectedRoute> 
 }  
   /> 
   <Route
  path="/admin/edit-timetable/:id"
  element={
    <ProtectedRoute>
      <EditTimetable />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/classes"
  element={
    <ProtectedRoute>
      <Classes />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/add-class"
  element={
    <ProtectedRoute>
      <AddClass />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/view-class"
  element={
    <ProtectedRoute>
      <ViewClass />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/edit-class/:id"
  element={
    <ProtectedRoute>
      <EditClass />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/exams"
  element={<ProtectedRoute><Exams /></ProtectedRoute>}
/>

<Route
  path="/admin/add-exam"
  element={<ProtectedRoute><AddExam /></ProtectedRoute>}
/>

<Route
  path="/admin/view-exam"
  element={ <ProtectedRoute><ViewExam /></ProtectedRoute>}
/>

<Route
  path="/admin/edit-exam/:id"
  element={
  <ProtectedRoute> <EditExam /></ProtectedRoute>
 }
/>
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/news" element={<News/>}/>


{/* teacher side */}

<Route
  path="/teacher/my-timetable"
  element={
    <ProtectedRoute>
      <MyTimetable />
    </ProtectedRoute>
  }
/>

<Route
  path="/teacher/class-timetable"
  element={
    <ProtectedRoute>
      <ClassTimetable />
    </ProtectedRoute>
  }
/>
<Route path="/teacher/view-result" 
element ={
  <ProtectedRoute><TeacherViewResult/></ProtectedRoute>
}
/>

{/* STUDENT SIDE */}

<Route
  path="/student/view-timetable"
  element={
  <ProtectedRoute><StudentTimetable /></ProtectedRoute>}
/>
<Route
path="/student/view-result"
element={
  <ProtectedRoute>
    <StudentViewResult/>
  </ProtectedRoute>
}
/>
<Route
  path="/student/apply-leave"
  element={ <ProtectedRoute><StudentApplyLeave /></ProtectedRoute>}
/>



<Route
  path="/admin/attendance"
  element={<ProtectedRoute><Attendance /></ProtectedRoute>}
/>

<Route
  path="/admin/student-attendance"
  element={<ProtectedRoute><StudentAttendance /></ProtectedRoute>}
/>

<Route
  path="/admin/teacher-attendance"
  element={<ProtectedRoute><TeacherAttendance /></ProtectedRoute>}
/>


<Route
  path="/teacher/attendance"
  element={
    <ProtectedRoute>
      <TeachAttendance />
    </ProtectedRoute>
  }
/>
<Route
  path="/teacher/attendance/view"
  element={
    <ProtectedRoute>
      <ViewAttendance/>
    </ProtectedRoute>
  }
/>
<Route path= "/teacher/attendance/mark"
element={
  <ProtectedRoute>
    <MarkAttendance/>
  </ProtectedRoute>
}
/>


        </Routes>
        
        </BrowserRouter>
        
        
        </>


    );


}

export default App;

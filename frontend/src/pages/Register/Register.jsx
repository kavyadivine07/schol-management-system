
import { useState } from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import "../Login/Login.css"
import { Link } from "react-router-dom";

function Register(){
    const [email, setEmail]= useState("");
    const [password, setPassword]= useState("");
    const [rePassword, setRePassword]= useState("")
    const [error, setError]= useState("")
    const [role,setRole]= useState("")
    const [ name , setName ]= useState("")

    const navigate= useNavigate();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError("")
        console.log("Register button clicked");

        if(password!== rePassword){
            setError("Password do not match!!!");
            return;

        }

        try{
            const res= await axios.post("http://localhost:5050/api/auth/register",
                {
                    name,
                    email,
                    password,
                    role,
                }
            ); 
            console.log(res.data)
            alert("Registration Successfull");
            navigate("/login")

           


        }catch(error){
            setError(error.response?.data?.message || "register failed")
        }
    }


    return(
        <>
        <div className="login-container">
            <div className="login-card">
                <h1>School Management</h1>
           
        <form className="login-form" action="" onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} />
            <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
            <input type="password" placeholder="Re enter Password" onChange={(e)=>setRePassword(e.target.value)} />

            <select value={role} onChange={(e)=>setRole(e.target.value)}>
  <option value="">Select Role</option>
  <option value="student">Student</option>
  <option value="teacher">Teacher</option>
</select>
            
            {error && (
                <p className="error-message">{error}</p>
            )}
            <button className="login-btn" type="submit">Register</button>
            <Link to="/login">Already have an account? Login</Link>
            
        </form>
        </div>
         </div>
        </>
    )
}

export default Register
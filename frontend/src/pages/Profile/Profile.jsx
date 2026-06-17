import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import "./Profile.css";

function Profile() {

  const [user, setUser] = useState({});
  const [profile, setProfile] = useState({});
  const [editMode, setEditMode] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5050/api/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data.user);
      setProfile(res.data.profile || {});

    } catch (err) {
      console.log(err);
    }
  };

  const updateProfile = async () => {
    try {

      await axios.put(
        "http://localhost:5050/api/profile",
        {
          name: user.name,
          email: user.email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile Updated");

      setEditMode(false);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="profile-container">

        <div className="profile-card">

          <h1>My Profile</h1>

          <div className="profile-field">

            <label>Name</label>

            {editMode ? (
              <input
                value={user.name || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    name: e.target.value,
                  })
                }
              />
            ) : (
              <p>{user.name}</p>
            )}
          </div>

          <div className="profile-field">

            <label>Email</label>

            {editMode ? (
              <input
                value={user.email || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    email: e.target.value,
                  })
                }
              />
            ) : (
              <p>{user.email}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Role</label>
            <p>{user.role}</p>
          </div>

          {user.role === "teacher" && (
            <>
              <div className="profile-field">
                <label>Employee ID</label>
                <p>{profile.employeeId}</p>
              </div>

              <div className="profile-field">
                <label>Subject</label>
                <p>{profile.subject}</p>
              </div>
            </>
          )}

          {user.role === "student" && (
            <>
              <div className="profile-field">
                <label>Roll Number</label>
                <p>{profile.rollNumber}</p>
              </div>

              <div className="profile-field">
                <label>Class</label>
                <p>{profile.className}</p>
              </div>
            </>
          )}

          {editMode ? (
            <button
              className="save-btn"
              onClick={updateProfile}
            >
              Save
            </button>
          ) : (
            <button
              className="edit-btn"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          )}

        </div>
      </div>
    </>
  );
}

export default Profile;
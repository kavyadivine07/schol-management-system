
import "./About.css";
import Navbar from "../../components/Navbar/Navbar";


function About() {
  return (
    <div className="about-page">
      <Navbar />
    

      <div className="about-main">
        <div className="about-hero">
          <h1>About Our School</h1>
          <p>
            Welcome to our School Management System — a complete digital platform
            built to manage academic and administrative activities efficiently.
          </p>
        </div>

        <div className="about-section">
          <h2>🏫 About the School</h2>
          <p>
            Our school is committed to providing quality education with a strong
            focus on academic excellence, discipline, and overall student development.
            We aim to create a learning environment where students can grow intellectually,
            emotionally, and socially.
          </p>
        </div>

        <div className="about-section">
          <h2>🎯 Our Vision</h2>
          <p>
            To become a leading educational institution that nurtures young minds
            with knowledge, values, and skills required for the future.
          </p>
        </div>

        <div className="about-section">
          <h2>📌 Our Mission</h2>
          <p>
            To provide a safe, supportive, and innovative learning environment that
            encourages students to achieve their full potential and become responsible
            global citizens.
          </p>
        </div>

        <div className="about-section">
          <h2>📚 What We Offer</h2>
          <ul>
            <li>High-quality academic education</li>
            <li>Experienced and qualified teachers</li>
            <li>Smart classroom facilities</li>
            <li>Sports and extracurricular activities</li>
            <li>Digital learning and modern teaching methods</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>💡 School Management System</h2>
          <p>
            This platform helps our school manage students, teachers, exams,
            attendance, and timetable in a simple and efficient way. It reduces
            manual work and improves communication between staff and administration.
          </p>
        </div>

        <div className="about-footer">
          <p>© {new Date().getFullYear()} Our School. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";


function Home() {
  return (
    <div className="home">
        <Navbar/>


      {/* HERO SECTION */}
      <div className="hero">
        <h1>Bright Future Academy</h1>
        <p>
          Empowering students with knowledge, discipline and innovation
        </p>
        <button>Explore More</button>
      </div>

      {/* ABOUT SECTION */}
      <div className="section">
        <h2>About Our School</h2>
        <p>
          Bright Future Academy is committed to providing high-quality
          education with modern learning techniques, experienced teachers,
          and a safe environment for students to grow.
        </p>
      </div>

      {/* IMAGE SECTION */}
      <div className="image-grid">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
          alt="school"
        />
        <img
          src="https://images.unsplash.com/photo-1588072432836-e10032774350"
          alt="classroom"
        />
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
          alt="students"
        />
      </div>

      {/* MISSION & VISION */}
      <div className="mv-container">

        <div className="card">
          <h3>🎯 Our Mission</h3>
          <p>
            To provide quality education that builds confidence,
            creativity and responsibility in every student.
          </p>
        </div>

        <div className="card">
          <h3>🌟 Our Vision</h3>
          <p>
            To become a leading institution that shapes future leaders
            through excellence in education and values.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Home;
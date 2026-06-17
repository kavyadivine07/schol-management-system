
import "./News.css";
import Navbar from "../../components/Navbar/Navbar";



function News() {
  return (
    <div className="news-page">
      <Navbar />
      

      <div className="news-main">
        <div className="news-hero">
          <h1>School News & Announcements</h1>
          <p>
            Stay updated with the latest news, events, and important announcements
            from our school.
          </p>
        </div>

        <div className="news-container">

          <div className="news-card">
            <h2>📢 Annual Day Celebration</h2>
            <p>
              Our school Annual Day will be held on 25th July. All students
              and parents are invited to participate in the celebration.
            </p>
            <span>Posted on: 16 June 2026</span>
          </div>

          <div className="news-card">
            <h2>📝 Mid-Term Exams</h2>
            <p>
              Mid-term examinations will start from 10th July. Students are
              requested to prepare well and follow the timetable.
            </p>
            <span>Posted on: 15 June 2026</span>
          </div>

          <div className="news-card">
            <h2>🏆 Sports Day Results</h2>
            <p>
              Congratulations to all winners of Sports Day 2026. Certificates
              will be distributed next week.
            </p>
            <span>Posted on: 12 June 2026</span>
          </div>

          <div className="news-card">
            <h2>📚 New Library Books</h2>
            <p>
              New collection of academic and story books have been added to
              the school library for students.
            </p>
            <span>Posted on: 10 June 2026</span>
          </div>

        </div>

        <div className="news-footer">
          <p>© {new Date().getFullYear()} Our School News Portal</p>
        </div>
      </div>
    </div>
  );
}

export default News;
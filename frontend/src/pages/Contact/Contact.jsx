
import "./Contact.css";
import Navbar from "../../components/Navbar/Navbar";

function Contact() {
  return (
    <div className="contact-page">
      <Navbar />
      

      <div className="contact-main">
        <div className="contact-hero">
          <h1>Contact Our School</h1>
          <p>
            We are here to help parents, students, and staff. Feel free to reach out
            for any academic or administrative queries.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h2>🏫 School Address</h2>
            <p>Our School Name</p>
            <p>MG Road, Kochi, Kerala, India</p>

            <h2>📞 Phone</h2>
            <p>+91 98765 43210</p>

            <h2>📧 Email</h2>
            <p>info@ourschool.com</p>

            <h2>🕒 Working Hours</h2>
            <p>Monday - Friday: 9:00 AM - 4:00 PM</p>
          </div>

          <div className="contact-form">
            <h2>Send a Message</h2>

            <form>
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Subject" />
              <textarea placeholder="Your Message"></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>

        <div className="contact-footer">
          <p>© {new Date().getFullYear()} Our School. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
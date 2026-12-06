
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const courses = [
  {
    id: 1,
    title: "Complete Java Development",
    category: "Programming",
    level: "Beginner to Advanced",
    price: "₹999",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700"
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    category: "Web Development",
    level: "Beginner",
    price: "₹1,299",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
  },
  {
    id: 3,
    title: "Python Programming Masterclass",
    category: "Programming",
    level: "All Levels",
    price: "₹899",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=700"
  },
  {
    id: 4,
    title: "React JS Complete Course",
    category: "Frontend",
    level: "Intermediate",
    price: "₹1,099",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=700"
  }
];

function Home() {
  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="navbar">

        <Link to="/" className="brand">
          <span className="brand-logo">O</span>
          Online<span>Learn</span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">
            Login
          </Link>

          <Link to="/register" className="nav-register">
            Sign Up Free
          </Link>
        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            ✨ YOUR LEARNING JOURNEY STARTS HERE
          </span>

          <h1>
            Learn New Skills.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Discover expert-led courses, develop in-demand skills
            and take the next step towards your dream career.
            Your future starts with learning!
          </p>

          <div className="hero-actions">
            <Link to="/register" className="hero-primary">
              Start Learning Now <span>→</span>
            </Link>

            <a href="#courses" className="hero-secondary">
              Explore Courses
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-group">
              <span>👨</span>
              <span>👩</span>
              <span>🧑</span>
              <span>👨‍💻</span>
            </div>

            <div>
              <strong>Join our learning community</strong>
              <small>Learn. Practice. Grow.</small>
            </div>
          </div>

        </div>

        <div className="hero-visual">

          <img
            className="hero-main-image"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
            alt="Students learning together"
          />

          <div className="floating-box floating-top">
            <span>🎓</span>
            <div>
              <strong>Learn Anywhere</strong>
              <small>At your own pace</small>
            </div>
          </div>

          <div className="floating-box floating-bottom">
            <span>🚀</span>
            <div>
              <strong>Build Your Career</strong>
              <small>One skill at a time</small>
            </div>
          </div>

        </div>

      </section>

      {/* STATISTICS */}
      <section className="stats-section">

        <div className="stat-item">
          <h2>100+</h2>
          <p>Online Courses</p>
        </div>

        <div className="stat-item">
          <h2>5K+</h2>
          <p>Happy Learners</p>
        </div>

        <div className="stat-item">
          <h2>50+</h2>
          <p>Expert Instructors</p>
        </div>

        <div className="stat-item">
          <h2>24/7</h2>
          <p>Learning Access</p>
        </div>

      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">

        <div className="section-heading">
          <span>WHY CHOOSE US</span>
          <h2>Learn Smarter, Not Harder</h2>
          <p>Everything you need to achieve your learning goals.</p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon blue">🎯</div>
            <h3>Expert Instructors</h3>
            <p>Learn practical skills from experienced professionals.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon purple">💻</div>
            <h3>Learn Anywhere</h3>
            <p>Access your courses anytime and from any device.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon orange">🏆</div>
            <h3>Career Growth</h3>
            <p>Build knowledge and prepare yourself for your dream job.</p>
          </div>

        </div>

      </section>

      {/* COURSES */}
      <section className="courses-section" id="courses">

        <div className="courses-heading">
          <div className="section-heading">
            <span>POPULAR COURSES</span>
            <h2>Explore Our Top Courses</h2>
            <p>Find the right course and start building your future.</p>
          </div>

          <Link to="/login" className="view-all">
            View All Courses →
          </Link>
        </div>

        <div className="course-grid">

          {courses.map((course) => (
            <div className="course-card" key={course.id}>

              <div className="course-image">
                <img src={course.image} alt={course.title} />
                <span>{course.category}</span>
              </div>

              <div className="course-info">

                <div className="course-rating">
                  <span>⭐ {course.rating}</span>
                  <small>{course.level}</small>
                </div>

                <h3>{course.title}</h3>

                <div className="course-bottom">
                  <strong>{course.price}</strong>

                  <Link to="/login">
                    Enroll Now →
                  </Link>
                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">

        <div>
          <span>START YOUR JOURNEY TODAY</span>
          <h2>Ready to Upgrade Your Skills?</h2>
          <p>
            Join OnlineLearn and take the first step towards
            a brighter future.
          </p>
        </div>

        <Link to="/register" className="cta-button">
          Create Free Account →
        </Link>

      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
            alt="Team learning"
          />
        </div>

        <div className="about-content">

          <span>ABOUT ONLINELEARN</span>

          <h2>
            Education Is The
            <br />
            Key To <span>Success</span>
          </h2>

          <p>
            OnlineLearn is a learning platform designed to help
            students develop technical knowledge and practical
            skills. Our goal is to make quality education
            accessible to everyone.
          </p>

          <Link to="/register" className="about-button">
            Join Our Community →
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-grid">

          <div className="footer-brand">
            <h2>Online<span>Learn</span></h2>
            <p>
              Empowering learners through knowledge,
              skills and quality education.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#courses">Courses</a>
            <a href="#about">About Us</a>
          </div>

          <div>
            <h3>Learning</h3>
            <a href="#courses">Java Development</a>
            <a href="#courses">Web Development</a>
            <a href="#courses">Python Programming</a>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>support@onlinelearn.com</p>
            <p>India</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 OnlineLearn. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;

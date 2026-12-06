
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const students = [
    { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", course: "Java Development", progress: 85, status: "Active" },
    { id: 2, name: "Priya Patil", email: "priya@gmail.com", course: "React JS", progress: 65, status: "Active" },
    { id: 3, name: "Amit Kumar", email: "amit@gmail.com", course: "Python Programming", progress: 40, status: "Active" },
    { id: 4, name: "Sneha Joshi", email: "sneha@gmail.com", course: "Web Development", progress: 92, status: "Active" }
  ];

  const courses = [
    { id: 1, title: "Complete Java Development", category: "Programming", students: 85, price: "₹999" },
    { id: 2, title: "Full Stack Web Development", category: "Web Development", students: 64, price: "₹1,299" },
    { id: 3, title: "Python Programming", category: "Programming", students: 48, price: "₹899" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className={`admin-sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <Link to="/" className="admin-brand">
          <span className="admin-brand-icon">O</span>
          Online<span>Learn</span>
        </Link>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <h4>Administrator</h4>
            <p>Super Admin</p>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="admin-nav">
          <a href="#dashboard" className="active" onClick={() => setMenuOpen(false)}>
            <span>▦</span> Dashboard
          </a>

          <a href="#students" onClick={() => setMenuOpen(false)}>
            <span>♙</span> Students
          </a>

          <a href="#courses" onClick={() => setMenuOpen(false)}>
            <span>▤</span> Manage Courses
          </a>

          <a href="#progress" onClick={() => setMenuOpen(false)}>
            <span>▥</span> Student Progress
          </a>

          <a href="#enrollments" onClick={() => setMenuOpen(false)}>
            <span>☷</span> Enrollments
          </a>
        </nav>

        <p className="sidebar-label">ACCOUNT</p>

        <nav className="admin-nav">
          <a href="#admin-profile" onClick={() => setMenuOpen(false)}>
            <span>♙</span> My Profile
          </a>

          <button onClick={handleLogout} className="logout-link">
            <span>↪</span> Logout
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">?</div>
          <strong>Need Help?</strong>
          <p>Contact our support team for assistance.</p>
          <a href="mailto:support@onlinelearn.com">Get Support →</a>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main" id="dashboard">

        {/* TOPBAR */}
        <header className="admin-topbar">

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <div className="topbar-title">
            <h2>Admin Dashboard</h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="topbar-right">
            <div className="admin-notification">♧</div>
            <div className="topbar-user">
              <div className="small-avatar">A</div>
              <div>
                <strong>Admin</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>

        </header>

        {/* DASHBOARD CONTENT */}
        <div className="admin-content">

          {/* WELCOME BANNER */}
          <section className="welcome-banner">
            <div>
              <span>ONLINELEARN ADMINISTRATION</span>
              <h1>Welcome to your Dashboard!</h1>
              <p>Manage students, courses and track learning performance.</p>
            </div>
            <div className="welcome-illustration">🎓</div>
          </section>

          {/* STATISTICS */}
          <section className="admin-stats">

            <div className="admin-stat-card">
              <div className="stat-icon student-icon">♙</div>
              <div>
                <p>Total Students</p>
                <h2>1,250</h2>
                <small>Registered learners</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="stat-icon course-icon">▤</div>
              <div>
                <p>Total Courses</p>
                <h2>48</h2>
                <small>Available courses</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="stat-icon enrollment-icon">☷</div>
              <div>
                <p>Enrollments</p>
                <h2>860</h2>
                <small>Total enrollments</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="stat-icon progress-icon">▥</div>
              <div>
                <p>Avg. Progress</p>
                <h2>72%</h2>
                <small>Student performance</small>
              </div>
            </div>

          </section>

          {/* QUICK ACTIONS */}
          <section className="quick-actions">
            <div className="admin-section-title">
              <div>
                <h2>Quick Actions</h2>
                <p>Manage your learning platform</p>
              </div>
            </div>

            <div className="quick-action-grid">
              <a href="#courses" className="quick-action-card">
                <span>＋</span>
                <div>
                  <strong>Add New Course</strong>
                  <small>Create a course</small>
                </div>
              </a>

              <a href="#students" className="quick-action-card">
                <span>♙</span>
                <div>
                  <strong>View Students</strong>
                  <small>Manage learners</small>
                </div>
              </a>

              <a href="#progress" className="quick-action-card">
                <span>▥</span>
                <div>
                  <strong>View Progress</strong>
                  <small>Track performance</small>
                </div>
              </a>
            </div>
          </section>

          {/* STUDENTS TABLE */}
          <section className="admin-panel" id="students">

            <div className="admin-section-title">
              <div>
                <h2>Recent Students</h2>
                <p>Latest registered students</p>
              </div>
              <button className="admin-outline-button">View All</button>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Progress</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-name">
                          <div className="table-avatar">
                            {student.name.charAt(0)}
                          </div>
                          <strong>{student.name}</strong>
                        </div>
                      </td>
                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>
                        <div className="table-progress">
                          <div className="progress-track">
                            <div style={{ width: `${student.progress}%` }}></div>
                          </div>
                          <span>{student.progress}%</span>
                        </div>
                      </td>
                      <td><span className="status-active">{student.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </section>

          {/* COURSES TABLE */}
          <section className="admin-panel" id="courses">

            <div className="admin-section-title">
              <div>
                <h2>Course Management</h2>
                <p>Recently added courses</p>
              </div>
              <button className="admin-primary-button">+ Add Course</button>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Course Name</th>
                    <th>Category</th>
                    <th>Students</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {courses.map((course) => (
                    <tr key={course.id}>
                      <td><strong>{course.title}</strong></td>
                      <td>{course.category}</td>
                      <td>{course.students}</td>
                      <td>{course.price}</td>
                      <td>
                        <button className="table-action">Edit</button>
                        <button className="table-delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </section>

          {/* PROGRESS */}
          <section className="admin-panel" id="progress">

            <div className="admin-section-title">
              <div>
                <h2>Student Learning Progress</h2>
                <p>Monitor course completion</p>
              </div>
            </div>

            <div className="progress-list">
              {students.map((student) => (
                <div className="progress-item" key={student.id}>
                  <div className="progress-student">
                    <div className="table-avatar">{student.name.charAt(0)}</div>
                    <div>
                      <strong>{student.name}</strong>
                      <small>{student.course}</small>
                    </div>
                  </div>

                  <div className="progress-large-track">
                    <div style={{ width: `${student.progress}%` }}></div>
                  </div>

                  <strong className="progress-percent">{student.progress}%</strong>
                </div>
              ))}
            </div>

          </section>

          {/* FOOTER */}
          <footer className="admin-footer">
            © 2026 OnlineLearn Admin Panel. All Rights Reserved.
          </footer>

        </div>
      </main>

    </div>
  );
}

export default AdminDashboard;

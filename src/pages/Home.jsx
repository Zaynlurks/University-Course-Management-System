import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';

export default function Home() {
  const { students, courses, enrollments } = useContext(CourseContext);

  // Stats
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const totalEnrollments = enrollments.length;

  // Department counts
  const departmentCounts = students.reduce((acc, student) => {
    const dept = student.department || 'Other';
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const departments = Object.keys(departmentCounts).map(dept => ({
    name: dept,
    count: departmentCounts[dept],
    percentage: totalStudents > 0 ? Math.round((departmentCounts[dept] / totalStudents) * 100) : 0
  })).sort((a, b) => b.count - a.count);

  // Recent 4 enrollments
  const recentEnrollments = enrollments.slice(0, 4).map(e => {
    const student = students.find(s => s.id === e.studentId) || { name: 'Unknown Student' };
    const course = courses.find(c => c.id === e.courseId) || { name: 'Unknown Course', code: 'N/A' };
    return {
      id: e.id,
      studentName: student.name,
      studentId: student.id,
      courseName: course.name,
      courseCode: course.code,
      date: e.date
    };
  });

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <h1 className="section-title">University Management Dashboard</h1>
        <p className="section-desc">Quick statistics and management controls for curriculum systems.</p>
      </div>

      {/* Basic Metrics Grid */}
      <div className="metrics-grid">
        <div className="glass-panel metric-card">
          <h3>Total Students</h3>
          <span className="metric-val">{totalStudents}</span>
          <p>Registered students</p>
        </div>

        <div className="glass-panel metric-card">
          <h3>Total Courses</h3>
          <span className="metric-val">{totalCourses}</span>
          <p>Offered subjects</p>
        </div>

        <div className="glass-panel metric-card">
          <h3>Total Enrollments</h3>
          <span className="metric-val">{totalEnrollments}</span>
          <p>Active allocations</p>
        </div>
      </div>

      {/* Department Allocations stats (Full width) */}
      <div className="glass-panel stat-section">
        <h3>Department Allocations</h3>
        <p className="stat-desc">Student distribution count by wing.</p>

        <table className="dept-stat-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Students</th>
              <th>Ratio</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center' }}>No student details active.</td>
              </tr>
            ) : (
              departments.map(dept => (
                <tr key={dept.name}>
                  <td><strong>{dept.name}</strong></td>
                  <td>{dept.count} Students</td>
                  <td>{dept.percentage}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Shortcut Portal Actions */}
      <div className="glass-panel quick-links-panel">
        <h3>Quick Action Shortcuts</h3>
        <div className="shortcuts-grid">
          <Link to="/students" className="btn btn-secondary shortcut-btn">
            Register Students
          </Link>

          <Link to="/courses" className="btn btn-secondary shortcut-btn">
            Curate Courses
          </Link>

          <Link to="/enroll" className="btn btn-primary shortcut-btn">
            Open Enrollment Portal
          </Link>
        </div>
      </div>

      <style>{`
        .dashboard-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .metric-card {
          text-align: center;
          background-color: #ffffff;
          border: 1px solid #dee2e6;
        }

        .metric-card h3 {
          font-size: 1rem;
          color: #6c757d;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .metric-val {
          font-size: 2.25rem;
          font-weight: bold;
          color: #004085;
          display: block;
        }

        .metric-card p {
          font-size: 0.8rem;
          color: #6c757d;
        }

        /* Split container */
        .dashboard-split-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        @media (max-width: 768px) {
          .dashboard-split-layout {
            grid-template-columns: 1fr;
          }
        }

        .stat-section {
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .stat-desc {
          font-size: 0.85rem;
          color: #6c757d;
          margin-bottom: 0.75rem;
        }

        .dept-stat-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
        }

        .dept-stat-table th, .dept-stat-table td {
          padding: 0.5rem;
          border: 1px solid #dee2e6;
        }

        .dept-stat-table th {
          background-color: #f8f9fa;
          text-align: left;
        }

        /* Logs list */
        .recent-activity-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .activity-card {
          padding: 0.5rem;
          border-left: 3px solid #007bff;
          background-color: #f8f9fa;
          font-size: 0.85rem;
        }

        .activity-link {
          color: #0056b3;
          text-decoration: none;
          font-weight: bold;
        }

        .activity-link:hover {
          text-decoration: underline;
        }

        .activity-date {
          font-size: 0.75rem;
          color: #888888;
        }

        .empty-text {
          font-size: 0.85rem;
          color: #888888;
          font-style: italic;
        }

        /* Shortcuts */
        .quick-links-panel {
          background-color: #ffffff;
        }

        .shortcuts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .shortcut-btn {
          padding: 0.75rem;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}

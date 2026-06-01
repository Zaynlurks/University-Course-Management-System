import React, { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, courses, enrollments, removeEnrollment } = useContext(CourseContext);

  const student = students.find(s => s.id === id);

  if (!student) {
    return (
      <div className="student-detail-not-found">
        <div className="glass-panel error-panel">
          <h2>Student Record Missing</h2>
          <p>The student with ID "{id}" could not be located in the university database files.</p>
          <Link to="/students" className="btn btn-primary btn-sm">
            Back to Registry
          </Link>
        </div>
        <style>{`
          .student-detail-not-found {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 50vh;
          }
          .error-panel {
            max-width: 400px;
            text-align: center;
            padding: 2rem;
            border: 1px solid #f5c6cb;
            background-color: #f8d7da;
            color: #721c24;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
          }
        `}</style>
      </div>
    );
  }

  // Enrolled courses list
  const studentEnrollments = enrollments.filter(e => e.studentId === student.id);
  
  const enrolledCourses = studentEnrollments.map(e => {
    const course = courses.find(c => c.id === e.courseId) || { name: 'Unknown Course', code: 'N/A', credits: 0, instructor: 'N/A' };
    return {
      enrollmentId: e.id,
      enrollmentDate: e.date,
      ...course
    };
  });

  const totalCredits = enrolledCourses.reduce((sum, c) => sum + (c.credits || 0), 0);
  const courseCount = enrolledCourses.length;

  const handleUnenroll = (enrollmentId, courseName) => {
    if (window.confirm(`Are you sure you want to unenroll ${student.name} from "${courseName}"?`)) {
      removeEnrollment(enrollmentId);
    }
  };

  return (
    <div className="student-detail-wrapper">
      <div className="detail-action-header">
        <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm">
          Back
        </button>
        <span className="profile-badge-meta">Student Academic Profile</span>
      </div>

      <div className="detail-split-layout">
        {/* Left Column: Demographics card */}
        <div className="glass-panel profile-demographics-card">
          <h2>{student.name}</h2>
          <span className="badge badge-violet dept-badge">{student.department}</span>

          <div className="profile-fields-list">
            <p><strong>Roll Number:</strong> {student.rollNumber}</p>
            <p><strong>Email Address:</strong> {student.email}</p>
            <p><strong>Academic Load:</strong> {courseCount} Courses ({totalCredits} Credits)</p>
          </div>
        </div>

        {/* Right Column: Allocated Courses list */}
        <div className="glass-panel profile-courses-panel">
          <h3>Allocated Course Modules</h3>

          {enrolledCourses.length === 0 ? (
            <div className="empty-courses-state">
              <p>This student is currently not active in any curriculum modules.</p>
              <Link to="/enroll" className="btn btn-primary btn-sm" style={{ marginTop: '0.5rem' }}>
                Allocate Courses
              </Link>
            </div>
          ) : (
            <div className="enrolled-courses-timeline">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="timeline-node-card">
                  <div className="node-card-header">
                    <div>
                      <h4>{course.name}</h4>
                      <span className="node-course-code">{course.code} ({course.credits} Credits)</span>
                    </div>
                  </div>

                  <p>Instructor: {course.instructor}</p>
                  
                  <div className="node-card-footer">
                    <span className="node-date">Enrolled: {course.enrollmentDate}</span>
                    <button 
                      onClick={() => handleUnenroll(course.enrollmentId, course.name)} 
                      className="btn btn-danger btn-sm"
                    >
                      Unenroll
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .student-detail-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .detail-action-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .profile-badge-meta {
          font-size: 0.85rem;
          color: #6c757d;
        }

        .detail-split-layout {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 1.25rem;
        }

        @media (max-width: 768px) {
          .detail-split-layout {
            grid-template-columns: 1fr;
          }
        }

        .profile-demographics-card {
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          height: fit-content;
        }

        .profile-demographics-card h2 {
          font-size: 1.5rem;
          color: #212529;
        }

        .dept-badge {
          width: fit-content;
        }

        .profile-fields-list {
          border-top: 1px solid #dee2e6;
          padding-top: 1rem;
          font-size: 0.9rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          color: #495057;
        }

        .profile-courses-panel {
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .profile-courses-panel h3 {
          font-size: 1.25rem;
          color: #212529;
          border-bottom: 1px solid #dee2e6;
          padding-bottom: 0.5rem;
        }

        .empty-courses-state {
          text-align: center;
          padding: 2rem;
          color: #888888;
          border: 1px dashed #dee2e6;
          font-size: 0.9rem;
        }

        .enrolled-courses-timeline {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .timeline-node-card {
          border: 1px solid #dee2e6;
          background-color: #f8f9fa;
          padding: 0.75rem;
          border-radius: 4px;
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .timeline-node-card h4 {
          font-size: 1rem;
          margin-bottom: 0.1rem;
          color: #212529;
        }

        .node-course-code {
          color: #0056b3;
          font-weight: 600;
          font-size: 0.8rem;
        }

        .node-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #dee2e6;
          padding-top: 0.5rem;
          margin-top: 0.25rem;
        }

        .node-date {
          color: #888888;
          font-size: 0.75rem;
        }
      `}</style>
    </div>
  );
}

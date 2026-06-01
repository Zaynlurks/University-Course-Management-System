import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';

export default function StudentCard({ student }) {
  const { deleteStudent, enrollments } = useContext(CourseContext);

  // Calculate enrolled courses count
  const studentEnrollments = enrollments.filter(e => e.studentId === student.id);
  const courseCount = studentEnrollments.length;

  const getDeptBadgeClass = (dept) => {
    const d = dept?.toLowerCase() || '';
    if (d.includes('computer') || d.includes('cs')) return 'badge-violet';
    if (d.includes('electr') || d.includes('ee')) return 'badge-teal';
    if (d.includes('mechan') || d.includes('me')) return 'badge-pink';
    if (d.includes('data') || d.includes('ds') || d.includes('sci')) return 'badge-cyan';
    return 'badge-violet';
  };

  const handleDelete = (e) => {
    e.preventDefault();
    if (window.confirm(`Are you sure you want to delete ${student.name}? This will also delete all their enrollments.`)) {
      deleteStudent(student.id);
    }
  };

  return (
    <div className="glass-panel student-card">
      <div className="student-card-header">
        <h3 className="student-name">{student.name}</h3>
        <span className={`badge ${getDeptBadgeClass(student.department)}`}>
          {student.department}
        </span>
      </div>

      <div className="student-card-body">
        <p><strong>Roll No:</strong> {student.rollNumber}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Courses:</strong> {courseCount} Enrolled</p>
      </div>

      <div className="student-card-footer">
        <Link to={`/student/${student.id}`} className="btn btn-secondary btn-sm flex-grow">
          View Profile
        </Link>
        <button onClick={handleDelete} className="btn btn-danger btn-sm" aria-label="Delete Student">
          Delete
        </button>
      </div>

      <style>{`
        .student-card {
          border: 1px solid #ced4da;
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-radius: 4px;
        }

        .student-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #e9ecef;
          padding-bottom: 0.5rem;
        }

        .student-name {
          font-size: 1.1rem;
          color: #212529;
          font-weight: 600;
        }

        .student-card-body {
          font-size: 0.9rem;
          color: #495057;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .student-card-footer {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
          border-top: 1px solid #e9ecef;
          padding-top: 0.75rem;
        }

        .btn-sm {
          padding: 0.25rem 0.5rem;
          font-size: 0.8rem;
        }

        .flex-grow {
          flex: 1;
        }
      `}</style>
    </div>
  );
}

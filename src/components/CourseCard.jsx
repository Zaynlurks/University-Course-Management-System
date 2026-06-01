import React, { useContext } from 'react';
import { CourseContext } from '../context/CourseContext';

export default function CourseCard({ course }) {
  const { deleteCourse, enrollments } = useContext(CourseContext);

  // Calculate enrolled students count
  const courseEnrollments = enrollments.filter(e => e.courseId === course.id);
  const studentCount = courseEnrollments.length;

  const handleDelete = (e) => {
    e.preventDefault();
    if (window.confirm(`Are you sure you want to delete ${course.name} (${course.code})? This will also remove all student enrollments.`)) {
      deleteCourse(course.id);
    }
  };

  return (
    <div className="glass-panel course-card">
      <div className="course-card-header">
        <h3 className="course-title">{course.name}</h3>
        <span className="badge badge-teal">{course.code}</span>
      </div>

      <div className="course-card-body">
        <p className="course-desc">{course.description}</p>
        <div className="course-meta">
          <p><strong>Instructor:</strong> {course.instructor}</p>
          <p><strong>Credits:</strong> {course.credits} Cr</p>
          <p><strong>Enrolled:</strong> {studentCount} Students</p>
        </div>
      </div>

      <div className="course-card-footer">
        <button onClick={handleDelete} className="btn btn-danger btn-sm w-100">
          Delete Course
        </button>
      </div>

      <style>{`
        .course-card {
          border: 1px solid #ced4da;
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-radius: 4px;
        }

        .course-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid #e9ecef;
          padding-bottom: 0.5rem;
          gap: 0.5rem;
        }

        .course-title {
          font-size: 1.1rem;
          color: #212529;
          font-weight: 600;
        }

        .course-desc {
          font-size: 0.85rem;
          color: #6c757d;
          margin-bottom: 0.5rem;
          line-height: 1.4;
        }

        .course-meta {
          font-size: 0.85rem;
          color: #495057;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .course-card-footer {
          margin-top: auto;
          border-top: 1px solid #e9ecef;
          padding-top: 0.75rem;
        }

        .w-100 {
          width: 100%;
        }
      `}</style>
    </div>
  );
}

import React, { useContext } from 'react';
import EnrollmentTable from '../components/EnrollmentTable';
import { CourseContext } from '../context/CourseContext';

export default function Enrollments() {
  const { enrollments, courses, students } = useContext(CourseContext);

  const totalEnrollments = enrollments.length;
  const uniqueCoursesEnrolled = new Set(enrollments.map(e => e.courseId)).size;
  const uniqueStudentsEnrolled = new Set(enrollments.map(e => e.studentId)).size;

  return (
    <div className="enrollments-page-container">
      <div className="page-header-row">
        <div>
          <h1 className="section-title">Academic Registry Directory</h1>
          <p className="section-desc">View class registrations, allocate modules, or remove student enrollments.</p>
        </div>
      </div>

      {/* Simple Registry stats indicators */}
      <div className="registry-stats-panel glass-panel">
        <div className="reg-stat-item">
          <strong>Total Enrollments:</strong> <span>{totalEnrollments} Registries</span>
        </div>
        <div className="reg-stat-divider"></div>
        <div className="reg-stat-item">
          <strong>Active Students:</strong> <span>{uniqueStudentsEnrolled} Students</span>
        </div>
        <div className="reg-stat-divider"></div>
        <div className="reg-stat-item">
          <strong>Active Courses:</strong> <span>{uniqueCoursesEnrolled} Courses</span>
        </div>
      </div>

      <EnrollmentTable />

      <style>{`
        .enrollments-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .registry-stats-panel {
          background-color: #ffffff;
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 1rem;
          border: 1px solid #dee2e6;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.9rem;
        }

        .reg-stat-item {
          display: flex;
          gap: 0.5rem;
        }

        .reg-stat-item strong {
          color: #495057;
        }

        .reg-stat-divider {
          width: 1px;
          height: 20px;
          background-color: #dee2e6;
        }

        @media (max-width: 576px) {
          .registry-stats-panel {
            flex-direction: column;
            align-items: flex-start;
          }
          .reg-stat-divider {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

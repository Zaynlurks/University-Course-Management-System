import React, { useContext, useState } from 'react';
import { CourseContext } from '../context/CourseContext';
import { Link } from 'react-router-dom';

export default function EnrollmentTable() {
  const { enrollments, students, courses, removeEnrollment } = useContext(CourseContext);
  const [searchQuery, setSearchQuery] = useState('');

  // Assemble database items
  const enrichedEnrollments = enrollments.map(enrollment => {
    const student = students.find(s => s.id === enrollment.studentId) || { name: 'Unknown Student', rollNumber: 'N/A', id: '' };
    const course = courses.find(c => c.id === enrollment.courseId) || { name: 'Unknown Course', code: 'N/A', credits: 0, id: '' };
    return {
      ...enrollment,
      studentName: student.name,
      studentRoll: student.rollNumber,
      studentId: student.id,
      courseName: course.name,
      courseCode: course.code,
      courseCredits: course.credits
    };
  });

  // Fuzzy filter
  const filteredEnrollments = enrichedEnrollments.filter(e => 
    e.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.studentRoll.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.courseCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUnenroll = (id, studentName, courseName) => {
    if (window.confirm(`Are you sure you want to remove enrollment for ${studentName} in "${courseName}"?`)) {
      removeEnrollment(id);
    }
  };

  return (
    <div className="glass-panel enrollment-table-panel">
      <div className="table-header-row">
        <h2>Active Course Enrollments</h2>
        <div className="search-input-wrapper">
          <input 
            type="text" 
            placeholder="Search enrollments..." 
            className="form-input" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredEnrollments.length === 0 ? (
        <div className="empty-state">
          <p>{searchQuery ? 'No match found.' : 'No active enrollments stored.'}</p>
        </div>
      ) : (
        <div className="table-responsive-container">
          <table className="custom-data-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Course Name</th>
                <th>Course Code</th>
                <th>Credits</th>
                <th>Enrollment Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEnrollments.map((e) => (
                <tr key={e.id}>
                  <td>
                    {e.studentId ? (
                      <Link to={`/student/${e.studentId}`} className="table-link">
                        {e.studentName}
                      </Link>
                    ) : (
                      e.studentName
                    )}
                  </td>
                  <td>{e.studentRoll}</td>
                  <td>{e.courseName}</td>
                  <td><span className="badge badge-teal">{e.courseCode}</span></td>
                  <td>{e.courseCredits} Cr</td>
                  <td>{e.date}</td>
                  <td>
                    <button 
                      onClick={() => handleUnenroll(e.id, e.studentName, e.courseName)} 
                      className="btn btn-danger btn-sm"
                    >
                      Unenroll
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <style>{`
        .enrollment-table-panel {
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .table-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          border-bottom: 1px solid #dee2e6;
          padding-bottom: 0.75rem;
        }

        .table-responsive-container {
          overflow-x: auto;
          width: 100%;
        }

        .custom-data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.9rem;
        }

        .custom-data-table th {
          background-color: #f8f9fa;
          border: 1px solid #dee2e6;
          padding: 0.75rem;
          color: #495057;
          font-weight: 600;
        }

        .custom-data-table td {
          border: 1px solid #dee2e6;
          padding: 0.75rem;
          vertical-align: middle;
        }

        .table-link {
          color: #0056b3;
          text-decoration: none;
          font-weight: bold;
        }

        .table-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}

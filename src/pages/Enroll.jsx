import React, { useContext, useState } from 'react';
import { CourseContext } from '../context/CourseContext';

export default function Enroll() {
  const { students, courses, enrollments, enrollStudent } = useContext(CourseContext);

  // States
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');

  // Searches
  const [studentSearch, setStudentSearch] = useState('');
  const [courseSearch, setCourseSearch] = useState('');

  // Feedback notifications
  const [feedback, setFeedback] = useState(null);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.department.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(courseSearch.toLowerCase()) ||
    c.code.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const checkIsAlreadyEnrolled = () => {
    if (!selectedStudentId || !selectedCourseId) return false;
    return enrollments.some(
      e => e.studentId === selectedStudentId && e.courseId === selectedCourseId
    );
  };

  const isAlreadyEnrolled = checkIsAlreadyEnrolled();

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudentId || !selectedCourseId) {
      setFeedback({
        type: 'error',
        message: 'Please choose a student and a course first.'
      });
      return;
    }

    const res = enrollStudent(selectedStudentId, selectedCourseId);
    if (res.success) {
      const student = students.find(s => s.id === selectedStudentId);
      const course = courses.find(c => c.id === selectedCourseId);
      setFeedback({
        type: 'success',
        message: `Registered ${student?.name} in "${course?.name}" course.`
      });
      setSelectedStudentId('');
      setSelectedCourseId('');
      setStudentSearch('');
      setCourseSearch('');
    } else {
      setFeedback({
        type: 'error',
        message: res.error || 'Registration failed.'
      });
    }

    setTimeout(() => {
      setFeedback(null);
    }, 4000);
  };

  return (
    <div className="enroll-page-container">
      <div className="page-header-row">
        <div>
          <h1 className="section-title">Course Registration Desk</h1>
          <p className="section-desc">Associate registered students to active curriculum modules.</p>
        </div>
      </div>

      {feedback && (
        <div className={`feedback-alert ${feedback.type === 'success' ? 'alert-success-glow' : 'alert-danger-glow'}`}>
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="enrollment-form-container">
        {/* Form Selection Card */}
        <form onSubmit={handleEnrollSubmit} className="glass-panel enrollment-form-panel">
          <h2>Registration Portal</h2>

          {/* STEP 1 */}
          <div className="form-group">
            <label className="form-label">Step 1: Search & Choose Student</label>
            <input 
              type="text" 
              placeholder="Search student by name..." 
              className="form-input"
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              style={{ marginBottom: '0.25rem' }}
            />
            <select 
              size="4" 
              value={selectedStudentId}
              onChange={(e) => {
                setSelectedStudentId(e.target.value);
                setFeedback(null);
              }}
              className="form-select scrollable-selection-box"
            >
              {filteredStudents.length === 0 ? (
                <option disabled>No students matched</option>
              ) : (
                filteredStudents.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.rollNumber}) — {s.department}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* STEP 2 */}
          <div className="form-group">
            <label className="form-label">Step 2: Search & Choose Course</label>
            <input 
              type="text" 
              placeholder="Search course by code/title..." 
              className="form-input"
              value={courseSearch}
              onChange={(e) => setCourseSearch(e.target.value)}
              style={{ marginBottom: '0.25rem' }}
            />
            <select 
              size="4" 
              value={selectedCourseId}
              onChange={(e) => {
                setSelectedCourseId(e.target.value);
                setFeedback(null);
              }}
              className="form-select scrollable-selection-box"
            >
              {filteredCourses.length === 0 ? (
                <option disabled>No courses matched</option>
              ) : (
                filteredCourses.map(c => (
                  <option key={c.id} value={c.id}>
                    [{c.code}] {c.name} ({c.credits} Credits)
                  </option>
                ))
              )}
            </select>
          </div>

          {/* CONFLICT DETECTOR ALERT */}
          {isAlreadyEnrolled && (
            <div className="duplicate-warning-banner">
              <strong>Error: Student is already registered in this course!</strong>
            </div>
          )}

          <div className="form-action-row">
            <button 
              type="submit" 
              disabled={!selectedStudentId || !selectedCourseId || isAlreadyEnrolled}
              className="btn btn-primary w-100"
            >
              Enroll Student
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .enroll-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .enrollment-form-container {
          max-width: 600px;
          width: 100%;
          margin: 0 auto;
        }

        .enrollment-form-panel {
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .enrollment-form-panel h2 {
          font-size: 1.25rem;
          color: #212529;
          border-bottom: 1px solid #dee2e6;
          padding-bottom: 0.5rem;
        }

        .scrollable-selection-box {
          height: 110px !important;
          padding: 0.25rem !important;
          overflow-y: auto;
        }

        .scrollable-selection-box option {
          padding: 0.25rem;
          font-size: 0.85rem;
        }

        .duplicate-warning-banner {
          background-color: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
          padding: 0.75rem;
          border-radius: 4px;
          font-size: 0.85rem;
        }

        .w-100 {
          width: 100%;
        }

        .btn:disabled {
          background-color: #e9ecef !important;
          border-color: #dee2e6 !important;
          color: #adb5bd !important;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

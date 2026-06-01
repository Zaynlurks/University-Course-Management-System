import React, { useContext, useState } from 'react';
import { CourseContext } from '../context/CourseContext';
import StudentCard from '../components/StudentCard';

export default function Students() {
  const { students, addStudent, isDuplicateRollNumber } = useContext(CourseContext);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Toggle form visibility
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Input fields state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    department: 'Computer Science'
  });
  
  // Validation errors
  const [errors, setErrors] = useState({});

  const departmentsList = [
    'Computer Science',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Data Science',
    'Civil Engineering',
    'Business Administration'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      tempErrors.email = 'Invalid email syntax.';
    }

    if (!formData.rollNumber.trim()) {
      tempErrors.rollNumber = 'Roll number is required.';
    } else if (isDuplicateRollNumber(formData.rollNumber)) {
      tempErrors.rollNumber = 'Roll number must be unique.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      addStudent(formData);
      // Reset form
      setFormData({
        name: '',
        email: '',
        rollNumber: '',
        department: 'Computer Science'
      });
      setIsFormOpen(false);
    }
  };

  // Filter list
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="students-page-container">
      <div className="page-header-row">
        <div>
          <h1 className="section-title">Undergraduate Student Registry</h1>
          <p className="section-desc">Manage profiles, add new entries, or perform search queries.</p>
        </div>
        
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)} 
          className="btn btn-primary"
        >
          {isFormOpen ? 'Hide Student Form' : 'Register New Student'}
        </button>
      </div>

      {/* Inline Form (No sliding drawer!) */}
      {isFormOpen && (
        <div className="glass-panel form-card fade-in">
          <h2>Registration Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                className="form-input"
                placeholder="e.g. Alice Vance" 
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="text" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                className="form-input"
                placeholder="name@university.edu" 
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Roll Number</label>
              <input 
                type="text" 
                name="rollNumber" 
                value={formData.rollNumber} 
                onChange={handleInputChange} 
                className="form-input"
                placeholder="e.g. CS-2024-001" 
              />
              {errors.rollNumber && <span className="form-error">{errors.rollNumber}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <select 
                name="department" 
                value={formData.department} 
                onChange={handleInputChange} 
                className="form-select"
              >
                {departmentsList.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                style={{ marginRight: '0.5rem' }}
              >
                Submit Form
              </button>
              <button 
                type="button" 
                onClick={() => setIsFormOpen(false)} 
                className="btn btn-secondary"
              >
                Close
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search Filter Panel */}
      <div className="search-header-container glass-panel">
        <div className="search-input-wrapper">
          <input 
            type="text" 
            placeholder="Search students..." 
            className="form-input search-input-field" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="student-count-chip">
          <span>Found {filteredStudents.length} of {students.length} students</span>
        </div>
      </div>

      {/* Grid */}
      {filteredStudents.length === 0 ? (
        <div className="glass-panel empty-state">
          <p>No student results match your search parameters.</p>
        </div>
      ) : (
        <div className="students-cards-grid">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}

      <style>{`
        .students-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .page-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          border-bottom: 1px solid #dee2e6;
          padding-bottom: 1rem;
        }

        .form-card {
          background-color: #ffffff;
          border: 1px solid #ced4da;
          max-width: 600px;
          width: 100%;
          margin: 0 auto;
        }

        .form-card h2 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          border-bottom: 1px solid #dee2e6;
          padding-bottom: 0.5rem;
          color: #212529;
        }

        .form-actions {
          margin-top: 1rem;
        }

        .student-count-chip {
          font-size: 0.85rem;
          color: #6c757d;
        }

        .students-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }
      `}</style>
    </div>
  );
}

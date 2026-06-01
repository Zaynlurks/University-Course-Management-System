import React, { useContext, useState } from 'react';
import { CourseContext } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';

export default function Courses() {
  const { courses, addCourse, isDuplicateCourseCode } = useContext(CourseContext);

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  
  // Toggle form
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Input states
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    instructor: '',
    credits: '3',
    description: ''
  });

  // Validation errors
  const [errors, setErrors] = useState({});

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

    if (!formData.name.trim()) {
      tempErrors.name = 'Course name is required.';
    }

    if (!formData.code.trim()) {
      tempErrors.code = 'Course code is required.';
    } else if (isDuplicateCourseCode(formData.code)) {
      tempErrors.code = 'Course code must be unique.';
    }

    if (!formData.instructor.trim()) {
      tempErrors.instructor = 'Instructor name is required.';
    }

    const creditsNum = parseInt(formData.credits, 10);
    if (isNaN(creditsNum) || creditsNum < 1 || creditsNum > 6) {
      tempErrors.credits = 'Credits must be between 1 and 6.';
    }

    if (!formData.description.trim()) {
      tempErrors.description = 'Description is required.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      addCourse(formData);
      // Reset form
      setFormData({
        name: '',
        code: '',
        instructor: '',
        credits: '3',
        description: ''
      });
      setIsFormOpen(false);
    }
  };

  // Fuzzy filter
  const filteredCourses = courses.filter(course => 
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="courses-page-container">
      <div className="page-header-row">
        <div>
          <h1 className="section-title">Academic Courses Catalog</h1>
          <p className="section-desc">Launch academic syllabus files, adjust credit counts, or view classes.</p>
        </div>
        
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)} 
          className="btn btn-primary"
        >
          {isFormOpen ? 'Hide Course Form' : 'Add Offered Course'}
        </button>
      </div>

      {/* Collapsible Inline form */}
      {isFormOpen && (
        <div className="glass-panel form-card fade-in">
          <h2>Add Course Offer</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Course Title</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                className="form-input"
                placeholder="e.g. Intro to Databases" 
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group-split">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Course Code</label>
                <input 
                  type="text" 
                  name="code" 
                  value={formData.code} 
                  onChange={handleInputChange} 
                  className="form-input"
                  placeholder="e.g. CS-102" 
                />
                {errors.code && <span className="form-error">{errors.code}</span>}
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Credits (1-6)</label>
                <input 
                  type="number" 
                  name="credits" 
                  min="1" 
                  max="6" 
                  value={formData.credits} 
                  onChange={handleInputChange} 
                  className="form-input"
                />
                {errors.credits && <span className="form-error">{errors.credits}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Instructor Name</label>
              <input 
                type="text" 
                name="instructor" 
                value={formData.instructor} 
                onChange={handleInputChange} 
                className="form-input"
                placeholder="e.g. Prof. Alan Turing" 
              />
              {errors.instructor && <span className="form-error">{errors.instructor}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Course Description</label>
              <textarea 
                name="description" 
                rows="3" 
                value={formData.description} 
                onChange={handleInputChange} 
                className="form-textarea"
                placeholder="Course outline and syllabus details..."
              ></textarea>
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                style={{ marginRight: '0.5rem' }}
              >
                Submit Course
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

      {/* Search Options */}
      <div className="search-header-container glass-panel">
        <div className="search-input-wrapper">
          <input 
            type="text" 
            placeholder="Search courses..." 
            className="form-input search-input-field" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="student-count-chip">
          <span>Found {filteredCourses.length} of {courses.length} courses</span>
        </div>
      </div>

      {/* Grid */}
      {filteredCourses.length === 0 ? (
        <div className="glass-panel empty-state">
          <p>No active courses match your search criteria.</p>
        </div>
      ) : (
        <div className="courses-cards-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      <style>{`
        .courses-page-container {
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

        .form-group-split {
          display: flex;
          gap: 1rem;
        }

        .form-actions {
          margin-top: 1rem;
        }

        .student-count-chip {
          font-size: 0.85rem;
          color: #6c757d;
        }

        .courses-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }
      `}</style>
    </div>
  );
}

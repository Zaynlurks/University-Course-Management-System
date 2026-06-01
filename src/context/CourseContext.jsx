import React, { createContext, useState, useEffect } from 'react';

// Create Context
export const CourseContext = createContext();

// Mock Initial Data for elegant first-load experience
const initialStudents = [
  { id: 'st-1', name: 'Ali Raza', email: 'ali.raza@university.edu', rollNumber: 'CS-2024-001', department: 'Computer Science' },
  { id: 'st-2', name: 'Abdullah Khan', email: 'abdullah.khan@university.edu', rollNumber: 'EE-2024-032', department: 'Electrical Engineering' },
  { id: 'st-3', name: 'Shahmir Hassan', email: 'shahmir.hassan@university.edu', rollNumber: 'ME-2024-015', department: 'Mechanical Engineering' },
  { id: 'st-4', name: 'Saad Ahmed', email: 'saad.ahmed@university.edu', rollNumber: 'DS-2024-088', department: 'Data Science' }
];

const initialCourses = [
  { id: 'co-1', name: 'Introduction to Computer Science', code: 'CS-101', instructor: 'Dr. Hussain Malik', credits: 4, description: 'Learn the foundational concepts of programming, algorithms, and computational thinking.' },
  { id: 'co-2', name: 'Advanced Calculus', code: 'MATH-201', instructor: 'Prof. Zain Ul Abideen', credits: 3, description: 'Explore limits, derivatives, integrals, infinite series, and vector calculus.' },
  { id: 'co-3', name: 'Machine Learning Systems', code: 'DS-302', instructor: 'Dr. Asma Khan', credits: 4, description: 'Introduction to supervised and unsupervised learning algorithms and practical neural network tuning.' },
  { id: 'co-4', name: 'Basics of Circuit Design', code: 'EE-110', instructor: 'Prof. Tariq Ahmed', credits: 3, description: 'An introduction to analog electrical circuits, diodes, operational amplifiers, and digital logic gates.' }
];

const initialEnrollments = [
  { id: 'en-1', studentId: 'st-1', courseId: 'co-1', date: '2026-05-15' },
  { id: 'en-2', studentId: 'st-1', courseId: 'co-3', date: '2026-05-16' },
  { id: 'en-3', studentId: 'st-2', courseId: 'co-4', date: '2026-05-15' },
  { id: 'en-4', studentId: 'st-2', courseId: 'co-1', date: '2026-05-18' },
  { id: 'en-5', studentId: 'st-4', courseId: 'co-3', date: '2026-05-20' }
];

export const CourseProvider = ({ children }) => {
  // Load initial states from LocalStorage or seed data (v2 keys to force update)
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('ucms_students_v2');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('ucms_courses_v2');
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [enrollments, setEnrollments] = useState(() => {
    const saved = localStorage.getItem('ucms_enrollments_v2');
    return saved ? JSON.parse(saved) : initialEnrollments;
  });

  // Sync to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('ucms_students_v2', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('ucms_courses_v2', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('ucms_enrollments_v2', JSON.stringify(enrollments));
  }, [enrollments]);

  // --- CRUD Student Operations ---
  const addStudent = (student) => {
    // Generate unique ID
    const newStudent = {
      ...student,
      id: `st-${Date.now()}`
    };
    setStudents((prev) => [newStudent, ...prev]);
    return { success: true };
  };

  const deleteStudent = (id) => {
    // Cascade delete enrollments
    setEnrollments((prev) => prev.filter(e => e.studentId !== id));
    // Delete student
    setStudents((prev) => prev.filter(s => s.id !== id));
  };

  const getStudentById = (id) => {
    return students.find(s => s.id === id);
  };

  // --- CRUD Course Operations ---
  const addCourse = (course) => {
    const newCourse = {
      ...course,
      id: `co-${Date.now()}`,
      credits: parseInt(course.credits, 10)
    };
    setCourses((prev) => [newCourse, ...prev]);
    return { success: true };
  };

  const deleteCourse = (id) => {
    // Cascade delete enrollments
    setEnrollments((prev) => prev.filter(e => e.courseId !== id));
    // Delete course
    setCourses((prev) => prev.filter(c => c.id !== id));
  };

  // --- Enrollment Operations ---
  const enrollStudent = (studentId, courseId) => {
    // Prevent duplicate enrollment check
    const isEnrolled = enrollments.some(
      (e) => e.studentId === studentId && e.courseId === courseId
    );

    if (isEnrolled) {
      return { success: false, error: 'Student is already enrolled in this course.' };
    }

    const newEnrollment = {
      id: `en-${Date.now()}`,
      studentId,
      courseId,
      date: new Date().toISOString().split('T')[0]
    };

    setEnrollments((prev) => [newEnrollment, ...prev]);
    return { success: true };
  };

  const removeEnrollment = (enrollmentId) => {
    setEnrollments((prev) => prev.filter(e => e.id !== enrollmentId));
  };

  // Check if roll number is duplicate
  const isDuplicateRollNumber = (rollNumber, excludeId = null) => {
    return students.some(s => s.rollNumber.toLowerCase() === rollNumber.trim().toLowerCase() && s.id !== excludeId);
  };

  // Check if course code is duplicate
  const isDuplicateCourseCode = (code, excludeId = null) => {
    return courses.some(c => c.code.toLowerCase() === code.trim().toLowerCase() && c.id !== excludeId);
  };

  return (
    <CourseContext.Provider value={{
      students,
      courses,
      enrollments,
      addStudent,
      deleteStudent,
      getStudentById,
      addCourse,
      deleteCourse,
      enrollStudent,
      removeEnrollment,
      isDuplicateRollNumber,
      isDuplicateCourseCode
    }}>
      {children}
    </CourseContext.Provider>
  );
};

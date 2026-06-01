import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Enroll from './pages/Enroll';
import Enrollments from './pages/Enrollments';
import StudentDetail from './pages/StudentDetail';

export default function App() {
  return (
    <div className="app-container">
      {/* Sticky navigation sidebar */}
      <Navbar />

      {/* Main responsive grid dashboard panel */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/student/:id" element={<StudentDetail />} />
        </Routes>
      </main>
    </div>
  );
}

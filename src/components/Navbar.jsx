import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  GraduationCap, 
  Menu, 
  X 
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { path: '/', name: 'Dashboard' },
    { path: '/students', name: 'Students' },
    { path: '/courses', name: 'Courses' },
    { path: '/enroll', name: 'Enroll Student' },
    { path: '/enrollments', name: 'All Enrollments' },
  ];

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand/Logo */}
        <NavLink to="/" className="navbar-brand">
          <GraduationCap size={24} />
          <span>EduSphere Course Management</span>
        </NavLink>

        {/* Hamburger menu for mobile */}
        <button className="navbar-hamburger" onClick={toggleNavbar} aria-label="Toggle Navigation">
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Navigation links */}
        <nav className={`navbar-nav ${isOpen ? 'show' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => 
                `navbar-link ${isActive ? 'active-link' : ''}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <style>{`
        .navbar-header {
          background-color: #004085; /* Deep academic blue */
          color: #ffffff;
          padding: 0.75rem 1.5rem;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #ffffff;
          text-decoration: none;
          font-weight: bold;
          font-size: 1.15rem;
        }

        .navbar-hamburger {
          background: none;
          border: none;
          color: #ffffff;
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
        }

        .navbar-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .navbar-link {
          color: #d1ecf1;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          transition: all var(--transition-speed);
        }

        .navbar-link:hover {
          color: #ffffff;
          background-color: rgba(255, 255, 255, 0.1);
        }

        .active-link {
          color: #ffffff !important;
          background-color: rgba(255, 255, 255, 0.2);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .navbar-hamburger {
            display: flex;
          }

          .navbar-nav {
            display: none;
            position: absolute;
            top: 100%;
            left: -1.5rem;
            right: -1.5rem;
            background-color: #004085;
            flex-direction: column;
            align-items: stretch;
            padding: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            z-index: 100;
            box-shadow: 0 4px 6px rgba(0,0,0,0.15);
          }

          .navbar-nav.show {
            display: flex;
          }

          .navbar-link {
            padding: 0.75rem 1rem;
          }
        }
      `}</style>
    </header>
  );
}

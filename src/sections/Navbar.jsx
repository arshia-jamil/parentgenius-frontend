import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', padding: '10px 20px', background: '#fff', borderBottom: '1px solid #eee' }}>
      {/* Navigation Links */}
      <div className="nav-links" style={{ display: 'flex', gap: '20px' }}>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/therapy">Therapy</Link>
        <Link to="/community">Community</Link>
        <Link to="/challenges">Challenges</Link>
      </div>

      {/* Profile Trigger & Dropdown */}
      <div className="profile-container" style={{ position: 'relative' }}>
        <div 
          onClick={() => setShowDropdown(!showDropdown)}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <span style={{ background: '#4CAF50', color: '#fff', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</span>
          <span>Alice ▾</span>
        </div>

        {showDropdown && (
          <div className="profile-dropdown" style={{
            position: 'absolute',
            right: 0,
            top: 'calc(100% + 10px)',
            background: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            width: '200px',
            padding: '10px',
            zIndex: 99999,
            border: '1px solid #eee'
          }}>
            <Link 
              to="/profile" 
              onClick={() => setShowDropdown(false)}
              style={{ display: 'block', padding: '10px', textDecoration: 'none', color: '#333', borderBottom: '1px solid #f0f0f0' }}
            >
              Edit Profile ›
            </Link>
            <Link 
              to="/profile" 
              onClick={() => setShowDropdown(false)}
              style={{ display: 'block', padding: '10px', textDecoration: 'none', color: '#333' }}
            >
              Subscription ›
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
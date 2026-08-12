import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header'; // Adjust path depending on where MainLayout is placed

export default function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      {/* Header appears automatically on EVERY page nested inside this layout */}
      <Header />

      {/* The current page (Challenges, Courses, etc.) will render here */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </div>

      {/* Global Footer (Optional) */}
      <footer style={{ backgroundColor: '#3B71F7', color: '#FFFFFF', padding: '32px 20px', textAlign: 'center', width: '100%', boxSizing: 'border-box', marginTop: 'auto' }}>
        <p style={{ fontSize: '10px', opacity: 0.75, margin: 0 }}>© 2025 ParentGenius</p>
      </footer>
    </div>
  );
}
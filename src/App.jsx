import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Outlet } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Header from './sections/Header';
import './global-responsive.css';
// Top-level Sections
import LandingPage from './sections/LandingPage';
import HomePage from './sections/HomePage';
import Auth from './sections/Auth';
import Courses from './sections/Courses';
import Therapy from './sections/Therapy';
import Community from './sections/Community';
import Challenges from './sections/Challenges/Challenges';
import ChallengeDetail from './sections/Challenges/ChallengeDetail';
import ChallengeSuccess from './sections/Challenges/ChallengeSuccess';
import ProfileSettings from './sections/ProfileSettings';
import EditProfile from './sections/EditProfile';
import LevelsPage from './sections/LevelsPage';
import BookmarksPage from './sections/BookmarksPage';
import RemindersPage from './sections/RemindersPage';
import ChangePasswordPage from './sections/ChangePasswordPage';
import PrivacyPolicyPage from './sections/PrivacyPolicyPage';
import TermsConditionsPage from './sections/TermsConditionsPage';
import SubscriptionPage from './sections/SubscriptionPage';
import ParentingGoalsFlow from './sections/ParentingGoalsFlow'; // Imported ParentingGoalsFlow

// Courses Sub-Components
import CourseDetails from './sections/Courses/CourseDetails';
import TopicCourses from './sections/Courses/TopicCourses';
import MiniCourses from './sections/Courses/MiniCourses';

// Resources Sub-Components
import ResourcesCatalog from './sections/Resources/ResourcesCatalog';
import ResourceDetails from './sections/Resources/ResourceDetails';

// Global Layout with Header and Detailed Footer for all authenticated pages
function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      <Header />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </div>

      {/* Full Detailed Global Footer */}
      <footer style={{ backgroundColor: '#3B71F7', color: '#FFFFFF', padding: '48px 20px 24px 20px', textAlign: 'center', width: '100%', boxSizing: 'border-box', marginTop: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span style={{ fontWeight: '800', fontSize: '16px' }}>ParentGenius</span>
          <span style={{ height: '14px', width: '1px', backgroundColor: 'rgba(255,255,255,0.4)' }}></span>
          <span style={{ fontSize: '11px', opacity: 0.9 }}>Virtual Class for Zoom</span>
        </div>

        <h4 style={{ fontSize: '14px', fontWeight: '700', margin: '14px 0 0 0' }}>
          Subscribe to get our Newsletter
        </h4>

        <form style={{ display: 'flex', justifyContent: 'center', gap: '10px', maxWidth: '380px', margin: '16px auto 28px auto' }} onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Your Email"
            style={{ flex: 1, padding: '10px 18px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.4)', outline: 'none', fontSize: '11px', backgroundColor: 'transparent', color: '#FFFFFF' }}
          />
          <button type="submit" style={{ backgroundColor: '#52C41A', color: '#FFFFFF', padding: '10px 22px', borderRadius: '20px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
            Subscribe
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '11px', opacity: 0.9, marginBottom: '8px' }}>
          <span>Careers</span>
          <span>|</span>
          <span>Privacy Policy</span>
          <span>|</span>
          <span>Terms & Conditions</span>
        </div>
        <p style={{ fontSize: '10px', opacity: 0.75, margin: 0 }}>© 2026 ParentGenius</p>
      </footer>
    </div>
  );
}

function AppContent() {
  const { user } = useApp();
  const navigate = useNavigate();

  const handleNavigate = (pathKey) => {
    if (pathKey === 'home') navigate('/');
    else navigate(`/${pathKey}`);
  };

  return (
    <Routes>
      <Route 
        path="/" 
        element={user ? <HomePage onNavigate={handleNavigate} /> : <LandingPage />} 
      />

      {/* Redirect authentication actions to the ParentingGoalsFlow component */}
      <Route 
        path="/login" 
        element={user ? <Navigate to="/parenting-goals" replace /> : <Auth mode="login" />} 
      />
      <Route 
        path="/register" 
        element={user ? <Navigate to="/parenting-goals" replace /> : <Auth mode="signup" />} 
      />

      {/* Standalone Parenting Goals Flow Route */}
      <Route 
        path="/parenting-goals" 
        element={<ParentingGoalsFlow onFinish={() => navigate('/')} onNavigateHome={() => navigate('/')} />} 
      />

      {/* Authenticated Pages Wrapped with Global Layout */}
      <Route element={user ? <MainLayout /> : <Navigate to="/login" replace />}>
        {/* Profile Settings & Sub-pages */}
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/levels" element={<LevelsPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="/reminders" element={<RemindersPage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsConditionsPage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />

        {/* Courses Main Catalog */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/details" element={<CourseDetails />} />
        <Route path="/courses/topic/:topicName" element={<TopicCourses />} />
        <Route path="/courses/mini" element={<MiniCourses />} />

        {/* Resources Main Catalog */}
        <Route path="/resources" element={<ResourcesCatalog />} />
        <Route path="/resources/details" element={<ResourceDetails />} />

        {/* Other Sections */}
        <Route path="/therapy" element={<Therapy />} />
        <Route path="/community" element={<Community />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/challenges/detail" element={<ChallengeDetail />} />
        <Route path="/challenges/success" element={<ChallengeSuccess />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// Project assets
import logo from '../assets/logo.svg';
import course1 from '../assets/Course_1.png';
import course4 from '../assets/Course_4.jpg';
import coursePriceImg from '../assets/Course_price_image.png';

export default function HomePage() {
  const navigate = useNavigate();
  const appContext = useApp() || {};
  const user = appContext.user || { name: 'Lina', email: 'user@gmail.com', avatar: null };
  const logout = appContext.logout || (() => {});

  const [activeTab, setActiveTab] = useState('parent'); // 'parent' | 'child' | 'tutorials'
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    lightBlueBg: '#EBF2FE',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  const getUserInitial = (name) => {
    if (!name || name.trim() === '') return 'L';
    return name.trim().charAt(0).toUpperCase();
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { name: 'Home', key: 'home', path: '/' },
    { name: 'Courses', key: 'courses', path: '/courses' },
    { name: 'Resources', key: 'resources', path: '/resources' },
    { name: 'Therapy', key: 'therapy', path: '/therapy' },
    { name: 'Community', key: 'community', path: '/community' },
    { name: 'Challenges', key: 'challenges', path: '/challenges' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses/${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
      
      {/* 1. SEPARATE WHITE HEADER / NAVBAR */}
      <header style={{ backgroundColor: '#FFFFFF', padding: '14px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F0F0F0', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => navigate('/')}>
          {logo ? (
            <img src={logo} alt="ParentGenius" style={{ height: '28px' }} />
          ) : (
            <span style={{ color: colors.textDark, fontWeight: '800', fontSize: '18px' }}>ParentGenius</span>
          )}
        </div>

        {/* Dynamic Navigation Links with Click Events */}
        <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {navItems.map((item) => (
            <span 
              key={item.key} 
              onClick={() => navigate(item.path)}
              style={{ 
                color: item.key === 'home' ? colors.primaryBlue : '#1E2330', 
                fontWeight: item.key === 'home' ? '700' : '400', 
                fontSize: '13px', 
                cursor: 'pointer' 
              }}
            >
              {item.name}
            </span>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Green Hat Icon */}
          <div style={{ backgroundColor: '#52C41A', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
            </svg>
          </div>

          {/* Profile Dropdown Container */}
          <div style={{ position: 'relative' }} ref={profileMenuRef}>
            <div 
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '2px 4px', borderRadius: '20px' }}
            >
              {/* User Avatar / Fallback Initial */}
              {user?.avatar ? (
                <img src={user.avatar} alt="User" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#E2E8F0', color: colors.textDark, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '13px' }}>
                  {getUserInitial(user?.name)}
                </div>
              )}

              {/* Name & Dropdown Arrow */}
              <span style={{ fontSize: '13px', fontWeight: '400', color: colors.textDark, display: 'flex', alignItems: 'center', gap: '4px' }}>
                {user?.name || 'Lina'} <span style={{ fontSize: '8px' }}>▼</span>
              </span>
            </div>

            {/* Profile Dropdown Menu Modal */}
            {isProfileMenuOpen && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '260px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                border: `1px solid ${colors.borderLight}`,
                zIndex: 1000,
                overflow: 'hidden',
                padding: '6px 0'
              }}>
                {/* User Info Header */}
                <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: `1px solid ${colors.borderLight}` }}>
                  {user?.avatar ? (
                    <img src={user.avatar} alt="User" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#E2E8F0', color: colors.textDark, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '14px', flexShrink: 0 }}>
                      {getUserInitial(user?.name)}
                    </div>
                  )}
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: '14px', fontWeight: '800', color: colors.textDark, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {user?.name || 'Lina'}
                    </div>
                    <div style={{ fontSize: '11px', color: colors.textMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {user?.email || 'user@gmail.com'}
                    </div>
                  </div>
                </div>

                {/* Menu Options */}
                <div style={{ padding: '6px 0' }}>
                  <div 
                    onClick={() => { setIsProfileMenuOpen(false); navigate('/profile'); }}
                    style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: '13px', fontWeight: '700', color: colors.textDark, transition: 'background 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <span>Edit Profile</span>
                    </div>
                    <span style={{ color: colors.textMuted, fontSize: '12px' }}>›</span>
                  </div>

                  <div 
                    onClick={() => { setIsProfileMenuOpen(false); navigate('/subscription'); }}
                    style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: '13px', fontWeight: '700', color: colors.textDark, transition: 'background 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      <span>Subscription</span>
                    </div>
                    <span style={{ color: colors.textMuted, fontSize: '12px' }}>›</span>
                  </div>
                </div>

                {/* Logout Option */}
                <div style={{ borderTop: `1px solid ${colors.borderLight}`, padding: '6px 0' }}>
                  <div 
                    onClick={() => { setIsProfileMenuOpen(false); logout(); }}
                    style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', fontSize: '13px', fontWeight: '700', color: '#EF4444', transition: 'background 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                    <span>Logout</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. TOP HERO BLUE SECTION */}
      <div style={{ background: 'linear-gradient(110deg, #3b71f7 0%, #2558e0 100%)', padding: '40px 48px 48px 48px', boxSizing: 'border-box' }}>
        
        {/* Hero Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: '30px', maxWidth: '1180px', margin: '0 auto', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#FFFFFF', lineHeight: '1.2', margin: '0 0 24px 0' }}>
              Even a 10-minute play break can brighten your child's day.
            </h1>

            <form onSubmit={handleSearchSubmit} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '14px 18px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
              <p style={{ fontSize: '10px', color: colors.textDark, margin: '0 0 4px 0', fontWeight: '600' }}>What do you want to fix today?</p>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Type here..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '12px', color: colors.textDark }}
                />
                <button type="submit" style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', padding: '8px 22px', borderRadius: '15px', fontWeight: '700', fontSize: '11px', cursor: 'pointer' }}>
                  Submit
                </button>
              </div>
            </form>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '24px', boxShadow: '0 12px 30px rgba(0,0,0,0.12)', maxWidth: '320px', marginLeft: 'auto', width: '100%', boxSizing: 'border-box' }}>
            <p style={{ fontSize: '10px', color: colors.textMuted, margin: '0 0 6px 0', fontWeight: '600' }}>3 APRIL, 2025</p>
            <h3 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 20px 0', color: colors.textDark }}>30-Day Challenges</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button onClick={() => navigate('/challenges')} style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', padding: '10px 18px', borderRadius: '20px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                Continue Challenge
              </button>
              
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: `5px solid ${colors.accentGreen}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '800' }}>65 %</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CATEGORY PILL NAVIGATION */}
      <div style={{ padding: '32px 0', width: '100%', backgroundColor: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          
          <button
            onClick={() => setActiveTab('parent')}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 24px 6px 8px', borderRadius: '30px', border: 'none',
              backgroundColor: activeTab === 'parent' ? colors.accentGreen : '#FFFFFF',
              color: activeTab === 'parent' ? '#FFFFFF' : colors.textDark,
              fontWeight: '700', fontSize: '13px', cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
            }}
          >
            <img src={course1} alt="Parent" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
            <span>Parent Training</span>
          </button>

          <button
            onClick={() => setActiveTab('child')}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 24px 6px 8px', borderRadius: '30px', border: 'none',
              backgroundColor: activeTab === 'child' ? colors.accentGreen : '#FFFFFF',
              color: activeTab === 'child' ? '#FFFFFF' : colors.textDark,
              fontWeight: '700', fontSize: '13px', cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
            }}
          >
            <img src={coursePriceImg} alt="Child" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
            <span>Child Training</span>
          </button>

          <button
            onClick={() => setActiveTab('tutorials')}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 24px 6px 8px', borderRadius: '30px', border: 'none',
              backgroundColor: activeTab === 'tutorials' ? colors.accentGreen : '#FFFFFF',
              color: activeTab === 'tutorials' ? '#FFFFFF' : colors.textDark,
              fontWeight: '700', fontSize: '13px', cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
            }}
          >
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#0A0080', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontSize: '12px' }}>
              ▶
            </div>
            <span>Tutorials Guidance</span>
          </button>
        </div>
      </div>

      {/* 4. TAB CONTENT VIEWS */}
      <main style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 20px 60px 20px' }}>
        {activeTab === 'parent' && (
          <div>
            {/* Resources Row */}
            <div style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '800', margin: 0 }}>Resources</h3>
                <span onClick={() => navigate('/resources')} style={{ fontSize: '11px', color: colors.primaryBlue, fontWeight: '700', cursor: 'pointer' }}>See all</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '12px', border: '1px solid #E2E8F0', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ width: '65px', height: '85px', backgroundColor: '#1E2330', borderRadius: '4px', color: '#FFF', padding: '6px', fontSize: '7px', fontWeight: 'bold', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexShrink: '0' }}>
                      <span>THE TIME HAS COME</span>
                      <span style={{ fontSize: '6px', opacity: 0.8 }}>WILL LEITCH</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '85px' }}>
                      <div>
                        <p style={{ fontSize: '11px', fontWeight: '700', margin: '0 0 2px 0', color: colors.textDark }}>The Time Has Come</p>
                        <p style={{ fontSize: '8px', color: colors.textMuted, margin: '0 0 4px 0', lineHeight: '1.2' }}>Lindbergh's Pharmacy is an Athens, Georgia institution...</p>
                        <p style={{ fontSize: '9px', fontWeight: '700', margin: 0 }}>
                          $ 27.89 <span style={{ textDecoration: 'line-through', color: colors.textMuted, fontWeight: 'normal', marginLeft: '4px' }}>$ 30.99</span>
                        </p>
                      </div>

                      <button onClick={() => navigate('/resources')} style={{ backgroundColor: colors.accentGreen, color: '#FFF', border: 'none', borderRadius: '12px', padding: '4px 10px', fontSize: '9px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}>
                        🛒 Add to basket
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Spotlight Section */}
            <div style={{ backgroundColor: colors.lightBlueBg, padding: '24px 20px', borderRadius: '16px', marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '800', margin: 0 }}>Course Spotlight</h3>
                <span onClick={() => navigate('/courses')} style={{ fontSize: '11px', color: colors.primaryBlue, fontWeight: '700', cursor: 'pointer' }}>See all</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                    <img src={i % 2 === 0 ? course1 : course4} alt="Course" style={{ width: '100%', height: '110px', borderRadius: '10px', objectFit: 'cover' }} />
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '8px', color: colors.textMuted, margin: '8px 0 4px 0' }}>
                      <span>⊞ Parenting Guidance</span>
                      <span>🕒 3 Month</span>
                    </div>

                    <h4 style={{ fontSize: '11px', fontWeight: '800', margin: '0 0 6px 0', lineHeight: '1.3' }}>
                      Step-by-Step Parenting and Children Guidance
                    </h4>

                    <p style={{ fontSize: '9px', color: colors.textMuted, margin: '0 0 14px 0', lineHeight: '1.3' }}>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                    </p>

                    <div style={{ textAlign: 'center' }}>
                      <button onClick={() => navigate('/courses/details')} style={{ backgroundColor: colors.accentGreen, color: '#FFF', border: 'none', borderRadius: '14px', padding: '6px 20px', fontSize: '10px', fontWeight: '700', cursor: 'pointer' }}>
                        View Detail
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Software Solutions Section */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '800', margin: 0 }}>Software Solutions</h3>
                <span onClick={() => navigate('/courses')} style={{ fontSize: '11px', color: colors.primaryBlue, fontWeight: '700', cursor: 'pointer' }}>See all</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '12px', border: '1px solid #E2E8F0', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ width: '65px', height: '85px', backgroundColor: '#1E2330', borderRadius: '4px', color: '#FFF', padding: '6px', fontSize: '7px', fontWeight: 'bold', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexShrink: '0' }}>
                      <span>THE TIME HAS COME</span>
                      <span style={{ fontSize: '6px', opacity: 0.8 }}>WILL LEITCH</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '85px' }}>
                      <div>
                        <p style={{ fontSize: '11px', fontWeight: '700', margin: '0 0 2px 0', color: colors.textDark }}>The Time Has Come</p>
                        <p style={{ fontSize: '8px', color: colors.textMuted, margin: '0 0 4px 0', lineHeight: '1.2' }}>Lindbergh's Pharmacy is an Athens, Georgia institution...</p>
                        <p style={{ fontSize: '9px', fontWeight: '700', margin: 0 }}>
                          $ 27.89 <span style={{ textDecoration: 'line-through', color: colors.textMuted, fontWeight: 'normal', marginLeft: '4px' }}>$ 30.99</span>
                        </p>
                      </div>

                      <button onClick={() => navigate('/resources')} style={{ backgroundColor: colors.accentGreen, color: '#FFF', border: 'none', borderRadius: '12px', padding: '4px 10px', fontSize: '9px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}>
                        🛒 Add to basket
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: CHILD TRAINING */}
        {activeTab === 'child' && (
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '18px' }}>Child Training</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
              {[...Array(9)].map((_, i) => (
                <div key={i} onClick={() => navigate('/courses/details')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '14px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
                  <img src={i % 2 === 0 ? course1 : coursePriceImg} alt="Activity" style={{ width: '100%', height: '140px', borderRadius: '12px', objectFit: 'cover' }} />
                  
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginTop: '12px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: colors.primaryBlue, marginTop: '3px', flexShrink: 0 }}></span>
                    <div>
                      <h4 style={{ fontSize: '11px', fontWeight: '800', margin: '0 0 4px 0', color: colors.textDark, lineHeight: '1.3' }}>
                        Age-appropriate character building activities
                      </h4>
                      <p style={{ fontSize: '9px', color: colors.textMuted, margin: 0 }}>
                        Age-appropriate character building activities
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', fontSize: '9px' }}>
                    <span style={{ textDecoration: 'underline', color: colors.textMuted, cursor: 'pointer', fontWeight: '500' }}>Read more</span>
                    <span style={{ color: colors.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      👁 251,232
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: TUTORIALS GUIDANCE */}
        {activeTab === 'tutorials' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '28px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '18px' }}>Tutorials Guidance</h3>
                <div style={{ background: 'linear-gradient(135deg, #2A5BD7 0%, #1E46B3 100%)', borderRadius: '16px', padding: '44px 20px', color: '#FFF', textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto', fontSize: '18px', cursor: 'pointer' }}>
                    ▶
                  </div>
                  <h4 style={{ fontSize: '16px', fontWeight: '800', margin: '0 0 6px 0' }}>Getting Started with Your Parenting Journey</h4>
                  <p style={{ fontSize: '11px', opacity: 0.85, margin: 0 }}>Watch this 5- minute overview to understand our proven approach</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { title: 'Start a Daily Parenting Plan', desc: 'Begin your journey by selecting one of our structured daily plans designed to create lasting positive changes in your family dynamics.' },
                    { title: 'Focus on One Challenge', desc: 'Choose just one specific parenting challenge to work on. Success comes from focused effort rather than trying to fix everything at once.' },
                    { title: 'Complete the 7-Day Training', desc: 'Follow our proven 7-day intensive training program specifically designed for your chosen challenge. Consistency is key to building new habits.' },
                    { title: 'Explore Community Solutions', desc: 'If you need additional support, browse our community-tested solutions and learn from other parents who have faced similar challenges.' },
                    { title: 'Consider Expert Courses', desc: 'For deeper transformation, explore our expert-led courses that provide comprehensive strategies and personalized guidance.' },
                    { title: 'Seek Professional Support', desc: 'For more complex family dynamics, consider connecting with professional therapists who can provide personalized, one-on-one guidance.' }
                  ].map((step, idx) => (
                    <div key={idx} style={{ backgroundColor: '#F3F6FC', borderRadius: '12px', padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <span style={{ backgroundColor: colors.primaryBlue, color: '#FFF', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '700', flexShrink: 0, marginTop: '2px' }}>
                        {idx + 1}
                      </span>
                      <div>
                        <h5 style={{ fontSize: '11px', fontWeight: '700', margin: '0 0 2px 0', color: colors.textDark }}>{step.title}</h5>
                        <p style={{ fontSize: '9px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '18px' }}>Recommended</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[...Array(3)].map((_, i) => (
                    <div key={i} onClick={() => navigate('/courses/details')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '14px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
                      <img src={coursePriceImg} alt="Activity" style={{ width: '100%', height: '140px', borderRadius: '12px', objectFit: 'cover' }} />
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginTop: '12px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: colors.primaryBlue, marginTop: '3px', flexShrink: 0 }}></span>
                        <div>
                          <h4 style={{ fontSize: '11px', fontWeight: '800', margin: '0 0 4px 0', color: colors.textDark, lineHeight: '1.3' }}>
                            Age-appropriate character building activities
                          </h4>
                          <p style={{ fontSize: '9px', color: colors.textMuted, margin: 0 }}>
                            Age-appropriate character building activities
                          </p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', fontSize: '9px' }}>
                        <span style={{ textDecoration: 'underline', color: colors.textMuted, cursor: 'pointer', fontWeight: '500' }}>Read more</span>
                        <span style={{ color: colors.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          👁 251,232
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* 5. FOOTER */}
      <footer style={{ backgroundColor: colors.primaryBlue, color: '#FFFFFF', padding: '48px 20px 24px 20px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '8px', cursor: 'pointer' }} onClick={() => navigate('/')}>
          {logo ? (
            <img src={logo} alt="ParentGenius" style={{ height: '24px', filter: 'brightness(0) invert(1)' }} />
          ) : (
            <span style={{ fontWeight: '800', fontSize: '16px' }}>ParentGenius</span>
          )}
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
          <button type="submit" style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', padding: '10px 22px', borderRadius: '20px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
            Subscribe
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '11px', opacity: 0.9, marginBottom: '8px', cursor: 'pointer' }}>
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
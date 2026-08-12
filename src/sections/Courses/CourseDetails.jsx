import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logo from '../../assets/logo.svg';

export default function CourseDetails() {
  const navigate = useNavigate();
  const appContext = useApp() || {};
  const user = appContext.user;

  // Dynamic user display name from logged-in session
  const displayName = 
    user?.name || 
    user?.displayName || 
    user?.username || 
    (user?.email ? user.email.split('@')[0] : 'User');

  const userInitial = displayName.charAt(0).toUpperCase();

  const [isBookmarked, setIsBookmarked] = useState(false);

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    lightGreenBg: '#E6F7ED',
    lightBlueBg: '#EBF3FF',
    textDark: '#111827',
    textMuted: '#6B7280',
    cardBg: '#F9FAFB',
    borderLight: '#F3F4F6',
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Resources', path: '/resources' },
    { name: 'Therapy', path: '/therapy' },
    { name: 'Community', path: '/community' },
    { name: 'Challenges', path: '/challenges' },
  ];

  const chapters = [
    { id: '01', title: 'Introducion', subtitle: 'Subscribe to unlock all 2 key ideas from book.\nSubscribe to unlock all 2 key ideas from book' },
    { id: '02', title: 'Introducion', subtitle: 'Subscribe to unlock all 2 key ideas from book.\nSubscribe to unlock all 2 key ideas from book' },
    { id: '03', title: 'Introducion', subtitle: 'Subscribe to unlock all 2 key ideas from book.\nSubscribe to unlock all 2 key ideas from book' },
    { id: '04', title: 'Introducion', subtitle: 'Subscribe to unlock all 2 key ideas from book.\nSubscribe to unlock all 2 key ideas from book' },
    { id: '05', title: 'Introducion', subtitle: 'Subscribe to unlock all 2 key ideas from book.\nSubscribe to unlock all 2 key ideas from book' },
  ];

  const recommendedCourses = [
    { id: 1, title: 'Step-by-Step Parenting and Children Guidance' },
    { id: 2, title: 'Step-by-Step Parenting and Children Guidance' },
    { id: 3, title: 'Step-by-Step Parenting and Children Guidance' },
    { id: 4, title: 'Step-by-Step Parenting and Children Guidance' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%' }}>
      
      {/* HERO VIDEO PLAYER BANNER */}
      <div 
        style={{
          width: '100%',
          height: '420px',
          position: 'relative',
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.45)), url("https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1600&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ position: 'absolute', top: '28px', left: '60px' }}>
          <h2 style={{ color: '#FFFFFF', fontSize: '22px', fontWeight: '700', margin: 0 }}>
            Topic Name <span style={{ fontWeight: '400', fontSize: '18px' }}>(Time and Territory Management)</span>
          </h2>
        </div>

        {/* ABSOLUTE POSITIONING WRAPPER */}
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 10
          }}
        >
          {/* VISUAL CIRCLE (PURE FLEX CONTAINER) */}
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxSizing: 'border-box'
            }}
          >
            {/* PLAY SVG WITH OPTICAL CENTER OFFSET */}
            <svg 
              width="28" 
              height="28" 
              viewBox="0 0 24 24" 
              fill="#FFFFFF" 
              style={{ display: 'block', transform: 'translateX(3px)' }}
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Bottom Timeline Bar */}
        <div 
          style={{ 
            position: 'absolute',
            bottom: '24px',
            left: '60px',
            right: '60px',
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px', 
            color: '#FFFFFF', 
            fontSize: '13px', 
            fontWeight: '600' 
          }}
        >
          <span>04:34</span>
          <span style={{ fontSize: '10px', cursor: 'pointer' }}>▶</span>
          
          <div style={{ flex: 1, height: '4px', backgroundColor: 'rgba(255, 255, 255, 0.4)', borderRadius: '2px', position: 'relative' }}>
            <div style={{ width: '30%', height: '100%', backgroundColor: colors.primaryBlue, borderRadius: '2px' }} />
          </div>

          <span>36:34</span>
          
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
          </svg>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '40px 24px', boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px', alignItems: 'start' }}>
          
          {/* LEFT COLUMN */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '800', color: colors.textDark, lineHeight: '1.25', margin: 0, maxWidth: '600px' }}>
                Project Management for the Unofficial Project Manager
              </h1>
              <button 
                onClick={() => setIsBookmarked(!isBookmarked)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill={isBookmarked ? colors.primaryBlue : "none"} stroke={colors.primaryBlue} strokeWidth="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=120&auto=format&fit=crop" 
                alt="James wood" 
                style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700', color: colors.textDark }}>James wood</h4>
                <p style={{ margin: 0, fontSize: '12px', color: colors.textMuted }}>A FranklinCovey Title</p>
              </div>
            </div>

            <div style={{ backgroundColor: colors.lightBlueBg, padding: '24px', borderRadius: '12px', marginBottom: '36px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: colors.textDark, margin: '0 0 12px 0' }}>About this Topic</h3>
              <p style={{ fontSize: '13px', color: colors.textDark, lineHeight: '1.6', margin: '0 0 10px 0' }}>
                Getting Along (2022) describes the importance of workplace interactions and their effects on productivity and creativity.
              </p>
              <p style={{ fontSize: '13px', color: colors.textDark, lineHeight: '1.6', margin: '0 0 10px 0' }}>
                Getting Along (2022) describes the importance of workplace interactions and their effects on productivity and creativity.
              </p>
              <p style={{ fontSize: '13px', color: colors.textDark, lineHeight: '1.6', margin: 0 }}>
                Getting Along (2022) describes the importance of workplace interactions and their effects on productivity and creativity.
              </p>
            </div>

            {/* CHAPTERS SECTION */}
            <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#000000', marginBottom: '20px' }}>56 Chapters</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {chapters.map((ch) => (
                <div 
                  key={ch.id}
                  style={{
                    backgroundColor: '#F9FAFB',
                    borderRadius: '16px',
                    padding: '24px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '20px',
                    border: 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
                    <span style={{ fontSize: '28px', fontWeight: '800', color: colors.primaryBlue }}>{ch.id}</span>
                    <div>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '17px', fontWeight: '800', color: colors.primaryBlue }}>{ch.title}</h4>
                      <p style={{ margin: 0, fontSize: '13px', color: '#374151', lineHeight: '1.45', fontWeight: '500', whiteSpace: 'pre-line' }}>
                        {ch.subtitle}
                      </p>
                    </div>
                  </div>

                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', backgroundColor: colors.primaryBlue, borderRadius: '8px', padding: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#FFFFFF', padding: '10px', fontSize: '13px', fontWeight: '700' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                18 min
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#FFFFFF', padding: '10px', fontSize: '13px', fontWeight: '700' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
                6 key ideas
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {Array.from({ length: 10 }).map((_, idx) => (
                <div 
                  key={idx} 
                  style={{
                    backgroundColor: colors.lightGreenBg,
                    color: colors.accentGreen,
                    fontSize: '13px',
                    fontWeight: '700',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}
                >
                  Child Growth
                </div>
              ))}
            </div>

            {/* THIS COURSE INCLUDES */}
            <div style={{ borderTop: `1px solid ${colors.borderLight}`, paddingTop: '20px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: '800', color: '#000000', margin: '0 0 16px 0' }}>This Course included</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', color: '#4B5563' }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: colors.accentGreen, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* TRAINING SECTION */}
            <div style={{ borderTop: `1px solid ${colors.borderLight}`, paddingTop: '20px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: '800', color: '#000000', margin: '0 0 8px 0' }}>Training 5 or more people</h4>
              <p style={{ fontSize: '13px', color: '#9CA3AF', lineHeight: '1.45', margin: 0 }}>
                Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
              </p>
            </div>

            {/* SHARE SECTION */}
            <div style={{ borderTop: `1px solid ${colors.borderLight}`, paddingTop: '20px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: '800', color: '#000000', margin: '0 0 16px 0' }}>Share this course</h4>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {/* Twitter / X Icon */}
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#60A5FA', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </div>
                {/* Facebook Icon */}
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#4B5563', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
                </div>
                {/* YouTube Icon */}
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </div>
                {/* Instagram Icon */}
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
              </div>
            </div>

          </aside>
        </div>

        {/* CLASSROOM FEATURE CALLOUT */}
        <section style={{ margin: '80px 0 60px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '26px', fontWeight: '800', color: colors.textDark, lineHeight: '1.3', margin: '0 0 16px 0' }}>
              Everything you can do in a physical classroom, <span style={{ color: colors.primaryBlue }}>you can do with ParentGenius</span>
            </h2>
            <p style={{ fontSize: '13px', color: colors.textMuted, lineHeight: '1.6', margin: '0 0 20px 0' }}>
              TOTC’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.
            </p>
            <span style={{ fontSize: '13px', fontWeight: '700', color: colors.textMuted, textDecoration: 'underline', cursor: 'pointer' }}>Learn more</span>
          </div>

          <div style={{ position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop" 
              alt="Classroom" 
              style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '16px', display: 'block' }} 
            />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', cursor: 'pointer' }}>
              <div style={{ width: 0, height: '0', borderTop: '7.5px solid transparent', borderBottom: '7.5px solid transparent', borderLeft: '12px solid #52C41A', marginLeft: '3px' }} />
            </div>
          </div>
        </section>

        {/* RECOMMENDED FOR YOU */}
        <section style={{ margin: '40px 0' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: colors.textDark, marginBottom: '24px' }}>Recommended for you</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {recommendedCourses.map((item) => (
              <div key={item.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: `1px solid ${colors.borderLight}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <img 
                  src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=400&auto=format&fit=crop" 
                  alt="Course" 
                  style={{ width: '100%', height: '140px', objectFit: 'cover' }} 
                />
                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: colors.textMuted, marginBottom: '8px' }}>
                    <span>Parenting Guidance</span>
                    <span>3 Month</span>
                  </div>
                  <h4 style={{ fontSize: '13px', fontWeight: '700', color: colors.textDark, margin: '0 0 8px 0', lineHeight: '1.4' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '11px', color: colors.textMuted, margin: '0 0 16px 0', lineHeight: '1.4' }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                  </p>
                  <button style={{ marginTop: 'auto', backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '8px 0', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                    View Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

    </div>
  );
}
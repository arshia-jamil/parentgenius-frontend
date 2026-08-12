import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logo from '../../assets/logo.svg';

export default function TopicCourses() {
  const navigate = useNavigate();
  const { topicName } = useParams();
  const appContext = useApp() || {};
  const user = appContext.user;

  const displayName = 
    user?.name || 
    user?.displayName || 
    user?.username || 
    (user?.email ? user.email.split('@')[0] : 'User');

  const userInitial = displayName.charAt(0).toUpperCase();

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    lightGreenBg: '#E6F7ED',
    textDark: '#1E2330',
    textMuted: '#64748B',
    borderLight: '#F0F0F0',
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Resources', path: '/resources' },
    { name: 'Therapy', path: '/therapy' },
    { name: 'Community', path: '/community' },
    { name: 'Challenges', path: '/challenges' },
  ];

  const courses = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    title: 'Fun Chores for Kids',
    category: topicName || 'Chores',
    rating: '4.2',
    description: 'Teaching kids to do chores builds responsibility, confidence,...',
  }));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%' }}>
      
      {/* 2. HERO BANNER */}
      <div 
        style={{
          width: '100%',
          height: '320px',
          position: 'relative',
          backgroundImage: 'linear-gradient(rgba(59, 113, 247, 0.85), rgba(59, 113, 247, 0.9)), url("https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1600&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          textAlign: 'center',
          padding: '0 24px',
          boxSizing: 'border-box'
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: '600', opacity: 0.9, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Topic</span>
        <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 24px 0', textTransform: 'capitalize' }}>
          {topicName || 'Chores'}
        </h1>

        <div 
          style={{
            backgroundColor: colors.accentGreen,
            borderRadius: '12px',
            padding: '16px 24px',
            maxWidth: '640px',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ flexShrink: 0 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#FACC15"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7zM9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1z"/></svg>
          </div>
          <p style={{ fontSize: '13px', lineHeight: '1.5', margin: 0, textAlign: 'left', fontWeight: '500' }}>
            Start with the first solution. If it doesn't work, just move down the list. Each step offers deeper support—simple and effective!<br />
            <span style={{ fontStyle: 'italic', opacity: 0.95 }}>Turn chores into a game—set a timer and race to beat the clock!</span>
          </p>
        </div>
      </div>

      {/* 3. COURSES BY TOPIC GRID */}
      <main style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '50px 24px', boxSizing: 'border-box', flex: 1 }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: colors.textDark, marginBottom: '24px' }}>Courses by Topic</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {courses.map((course) => (
            <div 
              key={course.id}
              onClick={() => navigate('/courses/details')}
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                height: '220px',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '20px',
                cursor: 'pointer',
                boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: colors.primaryBlue, padding: '4px 10px', borderRadius: '12px', color: '#FFFFFF', fontSize: '11px', fontWeight: '700' }}>
                  <span>{course.category}</span>
                  <span style={{ color: '#FACC15' }}>★ {course.rating}</span>
                </div>
                <div style={{ color: '#FFFFFF', opacity: 0.8 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                </div>
              </div>

              <div>
                <h3 style={{ color: '#FFFFFF', fontSize: '16px', fontWeight: '700', margin: '0 0 6px 0' }}>{course.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '11px', margin: '0 0 14px 0', lineHeight: '1.4' }}>{course.description}</p>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); navigate('/courses/details'); }}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.7)',
                    color: '#FFFFFF',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Upgrade to Unlock
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

    </div>
  );
}
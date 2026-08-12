import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

import course1 from '../assets/Course_1.png';
import challengesBg from '../assets/Challenges_background.jpg';

export default function ProfileSettings() {
  const navigate = useNavigate();
  const appContext = useApp() || {};
  const user = appContext.user || { name: 'Melissa Smith', email: 'user@gmail.com', avatar: null, points: 1000, challengeDay: 2, tier: 4 };

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
      
      {/* PROFILE HERO BANNER WITH BACKGROUND IMAGE */}
      <div style={{ 
        position: 'relative', 
        padding: '50px 20px 60px 20px', 
        textAlign: 'center', 
        color: '#FFFFFF', 
        overflow: 'hidden' 
      }}>
        {/* Background Image Layer with Green Tint */}
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: `url(${challengesBg})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          zIndex: 1 
        }}></div>
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundColor: '#4CAF50', 
          opacity: 0.85, 
          zIndex: 2 
        }}></div>

        {/* Content Layer */}
        <div style={{ position: 'relative', zIndex: 3 }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 24px 0' }}>Account</h2>
          
          <div style={{ width: '90px', height: '90px', borderRadius: '50%', backgroundColor: '#FFF', margin: '0 auto 12px auto', overflow: 'hidden', border: '3px solid #FFF', boxShadow: '0 4px 15px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {user?.avatar ? (
              <img src={user.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <img src={course1} alt="Profile Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 20px 0' }}>{user?.name || 'Melissa Smith'}</h3>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', maxWidth: '400px', margin: '0 auto' }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800' }}>{user?.points || 1000}</div>
              <div style={{ fontSize: '11px', opacity: 0.85 }}>Points</div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800' }}>Day {user?.challengeDay || 2}</div>
              <div style={{ fontSize: '11px', opacity: 0.85 }}>Challenges</div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800' }}>{user?.tier ? String(user.tier).padStart(2, '0') : '04'}</div>
              <div style={{ fontSize: '11px', opacity: 0.85 }}>Tier</div>
            </div>
          </div>
        </div>
      </div>

      {/* SETTINGS / ACTION CARDS GRID (9 CARDS) */}
      <main style={{ maxWidth: '1180px', margin: '40px auto', padding: '0 20px 60px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
          
          {/* Card 1: Edit Profile */}
          <div onClick={() => navigate('/profile/edit')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Edit Profile</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 2: Level */}
          <div onClick={() => navigate('/levels')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H7"/><path d="M14 14.66V17c0 .55.45 1 1 1h2"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Level</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 3: Subscription */}
          <div onClick={() => navigate('/subscription')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Subscription</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 4: Bookmarks */}
          <div onClick={() => navigate('/bookmarks')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Bookmarks</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 5: Notifications Toggle */}
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ color: colors.primaryBlue }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                </div>
                <div 
                  onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                  style={{ width: '40px', height: '22px', backgroundColor: notificationsEnabled ? colors.primaryBlue : '#CBD5E1', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.2s' }}
                >
                  <div style={{ width: '18px', height: '18px', backgroundColor: '#FFF', borderRadius: '50%', position: 'absolute', top: '2px', left: notificationsEnabled ? '20px' : '2px', transition: 'left 0.2s' }}></div>
                </div>
              </div>
              <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Notifications</h4>
              <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
            </div>
          </div>

          {/* Card 6: Reminders */}
          <div onClick={() => navigate('/reminders')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><polygon points="12 2 13.09 4.26 16 5.27 13.5 7.14 14.18 10.02 12 8.77 9.82 10.02 10.5 7.14 8 5.27 10.91 4.26 12 2"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Reminders</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 7: Change Password */}
          <div onClick={() => navigate('/change-password')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Change Password</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 8: Privacy Policy */}
          <div onClick={() => navigate('/privacy')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Privacy Policy</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

          {/* Card 9: Terms & Conditions */}
          <div onClick={() => navigate('/terms')} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            <div style={{ color: colors.primaryBlue, marginBottom: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 6px 0', color: colors.textDark }}>Terms & Conditions</h4>
            <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>Provide personal details and how we can reach you</p>
          </div>

        </div>
      </main>

    </div>
  );
}
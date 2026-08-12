import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import challengesBg from '../assets/Challenges_background.jpg';

export default function ChangePasswordPage() {
  const appContext = useApp() || {};
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage('New passwords do not match!');
      return;
    }
    setMessage('Password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      
      {/* HERO BANNER WITH BACKGROUND IMAGE */}
      <div style={{ 
        position: 'relative', 
        padding: '50px 20px 60px 20px', 
        textAlign: 'center', 
        color: '#FFFFFF', 
        overflow: 'hidden',
        flex: 1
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
          opacity: 0.88, 
          zIndex: 2 
        }}></div>

        {/* Content Layer */}
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '520px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 10px 0' }}>Change Password</h2>
          
          <p style={{ fontSize: '12px', opacity: 0.9, lineHeight: '1.4', margin: '0 auto 16px auto', maxWidth: '440px' }}>
            You will be logged out of all sessions except this one to protect your account if anyone is trying to gain access.
          </p>
          <p style={{ fontSize: '11px', opacity: 0.85, lineHeight: '1.4', margin: '0 auto 24px auto', maxWidth: '440px' }}>
            Your password must be at least 6 characters and should include a combination of numbers, letters and special characters.
          </p>

          {message && (
            <div style={{ padding: '10px', backgroundColor: message.includes('success') ? 'rgba(82, 196, 26, 0.2)' : 'rgba(239, 68, 68, 0.2)', borderRadius: '8px', marginBottom: '16px', fontSize: '12px', fontWeight: '700' }}>
              {message}
            </div>
          )}

          {/* FORM CARD */}
          <form onSubmit={handleSave} style={{ 
            backgroundColor: '#FFFFFF', 
            borderRadius: '16px', 
            padding: '24px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
            textAlign: 'left',
            color: colors.textDark
          }}>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>Current password</label>
              <input 
                type="password" 
                value={currentPassword} 
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••••" 
                style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>New password</label>
              <input 
                type="password" 
                value={newPassword} 
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••••" 
                style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>Confirm new password</label>
              <input 
                type="password" 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••" 
                style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>

            <button type="submit" style={{ width: '100%', backgroundColor: '#4CAF50', color: '#FFFFFF', padding: '12px', borderRadius: '10px', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 10px rgba(76, 175, 80, 0.3)' }}>
              Save
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}
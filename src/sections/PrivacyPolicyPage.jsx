import React from 'react';
import { useApp } from '../context/AppContext';
import challengesBg from '../assets/Challenges_background.jpg';

export default function PrivacyPolicyPage() {
  const appContext = useApp() || {};

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      
      {/* HERO BANNER WITH BACKGROUND IMAGE */}
      <div style={{ 
        position: 'relative', 
        padding: '50px 20px 40px 20px', 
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
          opacity: 0.88, 
          zIndex: 2 
        }}></div>

        {/* Content Layer */}
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '850px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>Privacy Policy</h2>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px', textAlign: 'left', flex: 1, color: colors.textDark }}>
        <h3 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 8px 0', color: colors.textDark }}>Condition & Attending</h3>
        <p style={{ fontSize: '12px', color: colors.textMuted, margin: '0 0 24px 0' }}>Effective Date: July 30, 2025</p>

        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          At ParentGenius, your privacy is our priority. This Privacy Policy explains how we collect, use, protect, and share your personal information when you use our website, app, and related services ("Services").
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 8px 0', color: colors.textDark }}>1. Information We Collect</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.5', color: colors.textDark, margin: '0 0 10px 0' }}>We may collect the following types of information:</p>

        <div style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, paddingLeft: '10px' }}>
          <p style={{ margin: '0 0 6px 0' }}><strong>a.</strong></p>
          <p style={{ margin: '0 0 4px 0', fontWeight: '700' }}>Account Information</p>
          <p style={{ margin: '0 0 10px 0', color: colors.textMuted }}>Name, email address, and password<br/>Child age ranges and parenting goals (to personalize content)</p>

          <p style={{ margin: '0 0 6px 0' }}><strong>b.</strong></p>
          <p style={{ margin: '0 0 4px 0', fontWeight: '700' }}>Usage Data</p>
          <p style={{ margin: '0 0 10px 0', color: colors.textMuted }}>Course and content activity<br/>Progress tracking and earned rewards<br/>Interactions in the community or forums<br/>Device information and app usage statistics</p>

          <p style={{ margin: '0 0 6px 0' }}><strong>c.</strong></p>
        </div>
      </div>

    </div>
  );
}
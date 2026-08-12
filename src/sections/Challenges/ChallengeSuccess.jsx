import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logo from '../../assets/logo.svg';

export default function ChallengeSuccess() {
  const navigate = useNavigate();
  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#64748B',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F9FA', width: '100%', fontFamily: "'Inter', sans-serif", padding: '20px', boxSizing: 'border-box' }}>
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', width: '100%', maxWidth: '420px', padding: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', position: 'relative' }}>
        
        <div style={{ backgroundColor: colors.primaryBlue, color: '#FFFFFF', padding: '10px', borderRadius: '12px', fontSize: '13px', fontWeight: '800', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <img src={logo} alt="ParentGenius" style={{ height: '18px', filter: 'brightness(0) invert(1)' }} />
          ParentGenius
        </div>

        <div style={{ fontSize: '56px', marginBottom: '16px' }}>🦖🎉</div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '20px', fontWeight: '900', color: '#1E2330', marginBottom: '12px' }}>
          <span>✨</span> <span>10 points received</span>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: '800', color: colors.textDark, margin: '0 0 12px 0' }}>
          You learned 12 days in a row!
        </h3>

        <p style={{ fontSize: '12px', lineHeight: '1.5', color: colors.textMuted, margin: '0 0 24px 0' }}>
          Come back tomorrow again to learn more and to protect your streak
        </p>

        <button
          onClick={() => navigate('/challenges')}
          style={{
            backgroundColor: colors.primaryBlue, color: '#FFFFFF', border: 'none', borderRadius: '20px',
            padding: '12px', width: '100%', fontSize: '14px', fontWeight: '700', cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(59,113,247,0.3)'
          }}
        >
          Continue
        </button>

      </div>
    </div>
  );
}
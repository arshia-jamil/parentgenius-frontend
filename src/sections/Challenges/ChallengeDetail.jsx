import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logo from '../../assets/logo.svg';
import challengesBg from '../../assets/background_pic.png';
import challengesFront from '../../assets/Course_1.png';
export default function ChallengeDetail() {
  const navigate = useNavigate();
  const appContext = useApp() || {};
  const user = appContext.user;

  const [journalText, setJournalText] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const displayName = user?.name || user?.displayName || user?.username || (user?.email ? user.email.split('@')[0] : 'User');
  const userInitial = displayName.charAt(0).toUpperCase();

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#64748B',
    bgLight: '#F8F9FA',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif", position: 'relative' }}>
      
      {/* SUCCESS MODAL POPUP */}
      {showSuccessModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '28px', width: '100%', maxWidth: '440px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', overflow: 'hidden', textAlign: 'center', position: 'relative' }}>
            
            {/* Modal Header Bar */}
            <div style={{ backgroundColor: colors.primaryBlue, padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <img src={logo} alt="ParentGenius" style={{ height: '24px', width: 'auto', display: 'block', filter: 'brightness(0) invert(1)' }} />
            </div>

            {/* Modal Content */}
            <div style={{ padding: '36px 32px 32px 32px' }}>
              
              {/* Dino & Party Popper Illustration */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ position: 'relative', width: '140px', height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '72px', lineHeight: '1' }}>🦖</span>
                  <span style={{ fontSize: '42px', position: 'absolute', right: '4px', top: '10px' }}>🎉</span>
                  <span style={{ fontSize: '20px', position: 'absolute', left: '10px', top: '0px' }}>✨</span>
                  <span style={{ fontSize: '16px', position: 'absolute', right: '45px', bottom: '5px' }}>✨</span>
                </div>
              </div>

              {/* Points Received Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ color: '#FBBF24', fontSize: '26px', fontWeight: 'bold' }}>✨</span>
                <h3 style={{ fontSize: '22px', fontWeight: '900', color: colors.textDark, margin: 0 }}>10 points received</h3>
              </div>

              {/* Streak Description */}
              <h4 style={{ fontSize: '20px', fontWeight: '800', color: colors.textDark, margin: '0 0 12px 0' }}>
                You learned 12 days in a row!
              </h4>

              {/* Subtext */}
              <p style={{ fontSize: '13px', color: colors.textMuted, lineHeight: '1.5', margin: '0 auto 32px auto', maxWidth: '320px', fontWeight: '500' }}>
                Come back tomorrow again to lean more and to protect your streak
              </p>

              {/* Continue Button */}
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  navigate('/challenges');
                }}
                style={{ backgroundColor: colors.primaryBlue, color: '#FFFFFF', border: 'none', borderRadius: '28px', padding: '14px 36px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', width: '100%', boxShadow: '0 6px 16px rgba(59,113,247,0.3)', transition: 'transform 0.1s ease' }}
              >
                Continue
              </button>
            </div>

          </div>
        </div>
      )}

      {/* HERO BANNER WITH BACKGROUND IMAGE & OVERLAY */}
      <section style={{ position: 'relative', width: '100%', height: '340px', backgroundColor: colors.primaryBlue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', boxSizing: 'border-box', overflow: 'hidden' }}>
        
        {/* Background Image & Blue Tint Overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${challengesBg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.35 }}></div>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: colors.primaryBlue, opacity: 0.65 }}></div>

        <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '960px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px', opacity: 0.9 }}>Day 2</span>
          <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#FFFFFF', margin: '0 0 32px 0' }}>
            Calm is Contagious
          </h1>
          
          {/* Green Info Banner Box matching exact design */}
          <div style={{ width: '100%', background: colors.accentGreen, borderRadius: '16px', padding: '22px 28px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 8px 20px rgba(0,0,0,0.15)', boxSizing: 'border-box' }}>
            <div style={{ backgroundColor: '#FBBF24', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
              <span style={{ fontSize: '24px' }}>💡</span>
            </div>
            <div style={{ textAlign: 'left', color: '#FFFFFF', flex: 1 }}>
              <p style={{ fontSize: '13px', fontWeight: '600', margin: '0 0 4px 0', lineHeight: '1.4' }}>
                Start with the first solution. If it doesn't work, just move down the list. Each step offers deeper support—simple and effective!
              </p>
              <p style={{ fontSize: '13px', fontWeight: '800', margin: 0, fontStyle: 'italic' }}>
                Turn chores into a game—set a timer and race to beat the clock!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT CARDS CONTAINER */}
      <main style={{ maxWidth: '720px', width: '100%', margin: '40px auto', padding: '0 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
        
        {/* WHY IT MATTERS CARD */}
        <div style={{ backgroundColor: '#EBF8EE', borderRadius: '20px', padding: '32px', border: '1px solid #C6F6D5', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#2F855A', margin: '0 0 16px 0' }}>Why It Matters</h3>
          <p style={{ fontSize: '14px', color: '#2D3748', lineHeight: '1.7', margin: 0 }}>
            Kai was amazing with our cats!! This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats.
          </p>
        </div>

        {/* QUICK STRATEGY CARD */}
        <div style={{ backgroundColor: '#EDF2F7', borderRadius: '20px', padding: '22px 28px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ backgroundColor: '#FFFFFF', width: '52px', height: '52px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0', boxShadow: '0 4px 10px rgba(0,0,0,0.06)' }}>
            <span style={{ fontSize: '26px' }}>🎯</span>
          </div>
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: colors.primaryBlue, margin: '0 0 4px 0' }}>Quick Strategy</h4>
            <p style={{ fontSize: '14px', fontWeight: '700', color: colors.primaryBlue, fontStyle: 'italic', margin: 0 }}>
              Try whispering when you feel like yelling.
            </p>
          </div>
        </div>

        {/* YOUR JOURNAL CARD */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '28px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ backgroundColor: '#EFF6FF', width: '52px', height: '52px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0' }}>
            <span style={{ fontSize: '26px' }}>📖</span>
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: colors.textDark, margin: '0 0 10px 0' }}>Your Journal</h4>
            <input
              type="text"
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="When did I last model calm?"
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid #CBD5E1', outline: 'none', fontSize: '14px', color: colors.textDark, boxSizing: 'border-box', backgroundColor: '#FAFAFA' }}
            />
          </div>
        </div>

        {/* MARK AS COMPLETE BUTTON */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '12px', marginBottom: '20px' }}>
          <button
            onClick={() => setShowSuccessModal(true)}
            style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '24px', padding: '14px 48px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 16px rgba(82,196,26,0.35)' }}
          >
            Mark as Complete
          </button>
        </div>

      </main>

    </div>
  );
}
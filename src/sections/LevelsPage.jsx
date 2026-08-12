import React from 'react';
import { useApp } from '../context/AppContext';

import course1 from '../assets/Course_1.png';
import challengesBg from '../assets/Challenges_background.jpg';

export default function LevelsPage() {
  const appContext = useApp() || {};
  const user = appContext.user || { name: 'Melissa Smith', points: 199, tier: 1 };

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  // Exact standard graduation hat SVG matching your reference image
  const StandardCapIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>
    </svg>
  );

  // Exact Tier 5 Medal Badge with gold circle, red ribbons, and small cap inside
  const Tier5MedalIcon = () => (
    <div style={{ position: 'relative', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="9" r="8" fill="#FFC107" stroke="#FFF" strokeWidth="1.5"/>
        <path d="M8 15l-3 6 7-3 7 3-3-6" fill="#FF4D4F"/>
      </svg>
      <div style={{ position: 'absolute', transform: 'scale(0.5)', top: '-2px' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>
        </svg>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
      
      {/* LEVELS HERO BANNER WITH BACKGROUND IMAGE */}
      <div style={{ 
        position: 'relative', 
        padding: '40px 20px 50px 20px', 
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
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 16px 0' }}>Levels</h2>
          
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#FFF', margin: '0 auto 10px auto', overflow: 'hidden', border: '3px solid #FFF', boxShadow: '0 4px 15px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={course1} alt="Profile Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <h3 style={{ fontSize: '16px', fontWeight: '800', margin: '0 0 4px 0' }}>{user?.name || 'Melissa Smith'}</h3>
          <div style={{ fontSize: '11px', fontWeight: '700', opacity: 0.9, marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            NEW <span style={{ display: 'inline-flex' }}><StandardCapIcon /></span>
          </div>

          <div style={{ display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.3)', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', marginBottom: '30px' }}>
            {user?.points || 199} Points
          </div>

          {/* PROGRESS TRACKER BAR EXACTLY MATCHING YOUR REFERENCE IMAGE */}
          <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            
            {/* Broad Background Track Bar */}
            <div style={{ position: 'absolute', top: '50%', left: '30px', right: '30px', height: '14px', backgroundColor: '#FFFFFF', borderRadius: '7px', transform: 'translateY(-50%)', zIndex: 1, boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}></div>
            
            {/* Broad Active Dark Filled Progress Bar (up to Tier 2) */}
            <div style={{ position: 'absolute', top: '50%', left: '30px', width: '25%', height: '14px', backgroundColor: '#1E2330', borderRadius: '7px 0 0 7px', transform: 'translateY(-50%)', zIndex: 2 }}></div>

            {/* Tier 1 Node */}
            <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#4CAF50', border: '3px solid #FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', margin: '0 auto 6px auto', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                <StandardCapIcon />
              </div>
              <div style={{ fontSize: '11px', fontWeight: '700' }}>Tier 1</div>
            </div>

            {/* Tier 2 Node (Active with Points Speech Bubble Tag) */}
            <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
              <div style={{ position: 'absolute', top: '-46px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#4CAF50', color: '#FFF', fontSize: '11px', fontWeight: '700', padding: '6px 14px', borderRadius: '16px', whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                199 Points
                <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%) rotate(45deg)', width: '8px', height: '8px', backgroundColor: '#4CAF50' }}></div>
              </div>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#7B61FF', border: '3px solid #FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', margin: '0 auto 6px auto', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                <StandardCapIcon />
              </div>
              <div style={{ fontSize: '11px', fontWeight: '700' }}>Tier 2</div>
            </div>

            {/* Tier 3 Node */}
            <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#FFC107', border: '3px solid #FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', margin: '0 auto 6px auto', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                <StandardCapIcon />
              </div>
              <div style={{ fontSize: '11px', fontWeight: '700' }}>Tier 3</div>
            </div>

            {/* Tier 4 Node */}
            <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#1E2330', border: '3px solid #FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', margin: '0 auto 6px auto', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                <StandardCapIcon />
              </div>
              <div style={{ fontSize: '11px', fontWeight: '700' }}>Tier 4</div>
            </div>

            {/* Tier 5 Node */}
            <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#1E2330', border: '3px solid #FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', margin: '0 auto 6px auto', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                <Tier5MedalIcon />
              </div>
              <div style={{ fontSize: '11px', fontWeight: '700' }}>Tier 5</div>
            </div>
          </div>

        </div>
      </div>

      {/* PARENT PROGRESS TIERS LIST */}
      <main style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px 60px 20px' }}>
        <h3 style={{ textAlign: 'center', fontSize: '16px', fontWeight: '800', marginBottom: '24px', color: colors.textDark }}>
          Parent Progress
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Tier 1 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '16px 20px', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#52C41A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <StandardCapIcon />
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 4px 0' }}>Tier 1: NEW USER</h4>
                <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0 }}>Let's get to work!</p>
              </div>
            </div>
            <div style={{ fontSize: '11px', color: colors.textMuted, fontWeight: '600' }}>(0–199 points)</div>
          </div>

          {/* Tier 2 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '16px 20px', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#7B61FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <StandardCapIcon />
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 4px 0' }}>Tier 2: INTERMEDIATE</h4>
                <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0 }}>You've shown great commitment. Keep it up!</p>
              </div>
            </div>
            <div style={{ fontSize: '11px', color: colors.textMuted, fontWeight: '600' }}>(200–499 points)</div>
          </div>

          {/* Tier 3 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '16px 20px', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FAAD14', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <StandardCapIcon />
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 4px 0' }}>Tier 3: ADVANCED</h4>
                <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0 }}>Extremely active, growing, and helpful!</p>
              </div>
            </div>
            <div style={{ fontSize: '11px', color: colors.textMuted, fontWeight: '600' }}>(500–999 points)</div>
          </div>

          {/* Tier 4 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '16px 20px', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#1E2330', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <StandardCapIcon />
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 4px 0' }}>Tier 4: EXPERT PARENT</h4>
                <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0 }}>Massive commitment and change, incredible engagement. Welldone!</p>
              </div>
            </div>
            <div style={{ fontSize: '11px', color: colors.textMuted, fontWeight: '600' }}>(1,000–1,999 points)</div>
          </div>

          {/* Tier 5 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '16px 20px', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#1E2330', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <Tier5MedalIcon />
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 4px 0' }}>Tier 5: PARENT GENIUS</h4>
                <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0 }}>Top contributor, incredible mentor & excelled in every area. You've done it!</p>
              </div>
            </div>
            <div style={{ fontSize: '11px', color: colors.textMuted, fontWeight: '600' }}>(2,000+ points)</div>
          </div>

        </div>
      </main>

    </div>
  );
}
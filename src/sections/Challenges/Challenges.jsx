import React from 'react';
import { useNavigate } from 'react-router-dom';
import challengesBg from '../../assets/Challenges_background.jpg';
import challengesFront from '../../assets/Challenges_front.jpg';
import challengeImg from '../../assets/Course_1.png';

export default function Challenges() {
  const navigate = useNavigate();

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#64748B',
    bgLight: '#F8F9FA',
  };

  const challengeList = [
    { id: 1, day: 'Day 1:', title: 'Calm is Contagious' },
    { id: 2, day: 'Day 1:', title: 'Calm is Contagious' },
    { id: 3, day: 'Day 1:', title: 'Calm is Contagious' },
    { id: 4, day: 'Day 1:', title: 'Calm is Contagious' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>

      {/* HERO BANNER WITH BACKGROUND IMAGE */}
      <section style={{ position: 'relative', width: '100%', height: '300px', backgroundColor: colors.primaryBlue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', boxSizing: 'border-box', overflow: 'hidden' }}>
        
        {/* Background Image & Blue Tint Overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${challengesBg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.35 }}></div>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: colors.primaryBlue, opacity: 0.65 }}></div>

        <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1100px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            Challenges
          </h1>
          
          {/* GREEN BANNER WITH FRONT IMAGE OVERLAY */}
          <div style={{ position: 'relative', background: colors.accentGreen, borderRadius: '24px', padding: '24px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.15)', overflow: 'hidden' }}>
            
            {/* Front Image inside Green Banner */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${challengesFront})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.25, zIndex: 0 }}></div>

            <div style={{ textAlign: 'left', flex: 1, position: 'relative', zIndex: 1 }}>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', margin: '0 0 8px 0' }}>30-Day Parenting Challenge</h3>
              <div style={{ width: '360px', backgroundColor: 'rgba(255,255,255,0.4)', height: '10px', borderRadius: '5px', overflow: 'hidden', marginBottom: '8px' }}>
                <div style={{ width: '35%', height: '100%', backgroundColor: '#FFFFFF', borderRadius: '5px' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '360px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#FFFFFF' }}>Day 0 of 30</span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#FFFFFF' }}>0 % Complete</span>
              </div>
            </div>

            <div style={{ position: 'relative', zIndex: 1, backgroundColor: '#2563EB', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
              <span style={{ fontSize: '16px' }}>🏆</span>
              <div style={{ textAlign: 'left', color: '#FFFFFF' }}>
                <div style={{ fontSize: '9px', fontWeight: '800', letterSpacing: '0.5px' }}>NEW</div>
                <div style={{ fontSize: '11px', fontWeight: '700' }}>YOUR BADGE</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <main style={{ maxWidth: '1100px', width: '100%', margin: '40px auto', padding: '0 24px', boxSizing: 'border-box', display: 'flex', gap: '40px', flex: 1 }}>
        
        {/* LEFT COLUMN */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ backgroundColor: colors.bgLight, borderRadius: '16px', padding: '16px 20px', border: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
              {[
                { day: 'Mo', date: 22, active: true },
                { day: 'Tu', date: 23, active: true },
                { day: 'We', date: 24, active: true },
                { day: 'Th', date: 25, active: true, today: true },
                { day: 'Fr', date: 26, active: false },
                { day: 'Sa', date: 27, active: false },
                { day: 'Su', date: 28, active: false },
              ].map((item) => (
                <div key={item.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: colors.textMuted }}>{item.day}</span>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    backgroundColor: item.active && !item.today ? colors.accentGreen : 'transparent',
                    color: item.today ? colors.textDark : (item.active ? '#FFFFFF' : colors.textMuted),
                    fontSize: '12px', fontWeight: '700',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: item.today ? '2px solid #52C41A' : (item.active ? 'none' : '1px solid #E5E7EB'),
                    position: 'relative'
                  }}>
                    {item.date}
                  </div>
                  {item.today && <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: colors.accentGreen }}></div>}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: colors.primaryBlue, fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
              <span>May</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {challengeList.map((item) => (
              <div key={item.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '16px 20px', border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img src={challengeImg} alt="Challenge" style={{ width: '60px', height: '45px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: colors.accentGreen }}>{item.day}</span>
                      <span style={{ backgroundColor: '#FEF3C7', color: '#D97706', fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '3px' }}>✨ 100 Points</span>
                    </div>
                    <h4 style={{ fontSize: '14px', fontWeight: '800', color: colors.textDark, margin: '2px 0 0 0' }}>{item.title}</h4>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/challenges/detail')}
                  style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '8px 20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 10px rgba(82,196,26,0.3)' }}
                >
                  Start Challenge
                </button>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div style={{ width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ backgroundColor: colors.bgLight, borderRadius: '20px', padding: '24px', border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h2 style={{ fontSize: '36px', fontWeight: '900', color: colors.primaryBlue, margin: 0, lineHeight: '1' }}>05</h2>
                <span style={{ fontSize: '13px', fontWeight: '800', color: colors.textDark }}>Streak Days !</span>
                <p style={{ fontSize: '11px', color: colors.textMuted, margin: '4px 0 0 0' }}>This is the longest Streak you've ever had</p>
              </div>
              <span style={{ fontSize: '32px' }}>🔥</span>
            </div>

            <div style={{ position: 'relative', marginTop: '20px' }}>
              <div style={{ backgroundColor: '#E5E7EB', height: '6px', borderRadius: '3px', width: '100%', overflow: 'hidden' }}>
                <div style={{ width: '40%', height: '100%', backgroundColor: '#FBBF24' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '11px', fontWeight: '700', color: colors.textMuted }}>
                <span>🔥 7</span>
                <span>🔥 14</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', marginBottom: '12px' }}>
              <span style={{ cursor: 'pointer', color: colors.textMuted, fontSize: '14px' }}>&lt;</span>
              <div style={{ display: 'flex', gap: '12px', fontSize: '11px', fontWeight: '700', color: colors.textMuted }}>
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
              <span style={{ cursor: 'pointer', color: colors.textMuted, fontSize: '14px' }}>&gt;</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                [true, true, true, true, true, false, false],
                [false, false, false, false, false, false, false],
                [false, false, false, false, false, false, false],
                [false, false, false, false, false, false, false],
              ].map((row, rIdx) => (
                <div key={rIdx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  {row.map((active, cIdx) => (
                    <div key={cIdx} style={{
                      width: '24px', height: '24px', borderRadius: '50%',
                      backgroundColor: active ? '#FEF3C7' : '#E5E7EB',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px'
                    }}>
                      {active ? '🔥' : ''}
                    </div>
                  ))}
                </div>
              ))}
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}
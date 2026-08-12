import React from 'react';
import { useNavigate } from 'react-router-dom';
import course4 from '../../assets/Course_4.jpg';

export default function ResourceDetails() {
  const navigate = useNavigate();

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#64748B',
    borderLight: '#F0F0F0',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      
      {/* MAIN CONTENT CONTAINER */}
      <main style={{ maxWidth: '1200px', width: '100%', margin: '40px auto', padding: '0 24px', boxSizing: 'border-box', flex: 1, display: 'flex', flexDirection: 'column', gap: '40px' }}>
        
        {/* TOP SECTION: TITLE, OVERVIEW & COVER IMAGE - ALIGNED STRETCH */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'stretch' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: '800', color: colors.textDark, margin: '0 0 8px 0' }}>
                I want to become a Better Parent
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '13px', fontWeight: '700', color: colors.textDark }}>Andrew Boyd</span>
                <span style={{ backgroundColor: '#FEF3C7', color: '#D97706', fontSize: '11px', fontWeight: '700', padding: '3px 8px', borderRadius: '6px' }}>
                  ★ 4.8 <span style={{ fontWeight: '400', fontSize: '10px' }}>(70+ Reviews)</span>
                </span>
              </div>
              <p style={{ fontSize: '12px', color: colors.textMuted, margin: '0 0 24px 0', fontStyle: 'italic' }}>
                The story follows a woman named Nora Seed
              </p>

              <h3 style={{ fontSize: '18px', fontWeight: '800', color: colors.textDark, margin: '0 0 12px 0' }}>Overview</h3>
              <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#4B5563', margin: '0 0 16px 0' }}>
                He searches out eight leading climate thinkers from collapse-psychologist Jamey Hecht to grassroots strategist adrienne maree brown, eco-philosopher Joanna Macy, and Indigenous botanist Robin Wall Kimmerer — asking them: "Is it really the end of the world? And if so, now what?"
              </p>
              <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#4B5563', margin: 0 }}>
                With gallows humor and a broken heart, Boyd steers readers through their climate angst as he walks his own. From storm-battered coastlines to pipeline blockades and "hopelessness workshops," he maps our existential options, and tackles some familiar dilemmas:
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
            <img src={course4} alt="Parents Magazine Cover" style={{ width: '100%', maxWidth: '380px', height: '480px', borderRadius: '16px', objectFit: 'cover', boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }} />
            
            <div style={{ display: 'flex', gap: '14px', width: '100%', maxWidth: '380px', marginTop: '20px' }}>
              <button 
                onClick={() => alert('Redirecting to order...')}
                style={{ flex: 1, backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                🛒 Order Now
              </button>
              <button 
                onClick={() => alert('Starting free trial...')}
                style={{ flex: 1, backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                🛒 Free Trail
              </button>
            </div>
          </div>

        </div>

        {/* SECTION 1 */}
        <div style={{ borderTop: `1px solid ${colors.borderLight}`, paddingTop: '32px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '800', color: colors.textDark, margin: '0 0 16px 0' }}>Section 1</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13px', lineHeight: '1.6', color: '#4B5563' }}>
            <p style={{ margin: 0 }}>
              He searches out eight leading climate thinkers from collapse-psychologist Jamey Hecht to grassroots strategist adrienne maree brown, eco-philosopher Joanna Macy, and Indigenous botanist Robin Wall Kimmerer — asking them: "Is it really the end of the world? And if so, now what?"<br />
              With gallows humor and a broken heart, Boyd steers readers through their climate angst as he walks his own. From storm-battered coastlines to pipeline blockades and "hopelessness workshops," he maps our existential options, and tackles some familiar dilemmas:
            </p>
            <p style={{ margin: 0 }}>
              He searches out eight leading climate thinkers from collapse-psychologist Jamey Hecht to grassroots strategist adrienne maree brown, eco-philosopher Joanna Macy, and Indigenous botanist Robin Wall Kimmerer — asking them: "Is it really the end of the world? And if so, now what?"<br />
              With gallows humor and a broken heart, Boyd steers readers through their climate angst as he walks his own. From storm-battered coastlines to pipeline blockades and "hopelessness workshops," he maps our existential options, and tackles some familiar dilemmas:
            </p>
            <p style={{ margin: 0 }}>
              He searches out eight leading climate thinkers from collapse-psychologist Jamey Hecht to grassroots strategist adrienne maree brown, eco-philosopher Joanna Macy, and Indigenous botanist Robin Wall Kimmerer — asking them: "Is it really the end of the world? And if so, now what?"<br />
              With gallows humor and a broken heart, Boyd steers readers through their climate angst as he walks his own. From storm-battered coastlines to pipeline blockades and "hopelessness workshops," he maps our existential options, and tackles some familiar dilemmas:
            </p>
          </div>
        </div>

      </main>

    </div>
  );
}
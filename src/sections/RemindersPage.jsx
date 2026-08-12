import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import challengesBg from '../assets/Challenges_background.jpg';

export default function RemindersPage() {
  const appContext = useApp() || {};

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  const [reminders, setReminders] = useState([
    { id: 1, title: 'Challenges', desc: 'Remind yourself to complete your daily challenges to earn more points', active: false },
    { id: 2, title: 'Challenges', desc: 'Remind yourself to complete your daily challenges to earn more points', active: false },
    { id: 3, title: 'Challenges', desc: 'Remind yourself to complete your daily challenges to earn more points', active: false },
    { id: 4, title: 'Challenges', desc: 'Remind yourself to complete your daily challenges to earn more points', active: true },
    { id: 5, title: 'Challenges', desc: 'Remind yourself to complete your daily challenges to earn more points', active: true },
    { id: 6, title: 'Challenges', desc: 'Remind yourself to complete your daily challenges to earn more points', active: true },
  ]);

  const toggleReminder = (id) => {
    setReminders(prev => prev.map(item => item.id === id ? { ...item, active: !item.active } : item));
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      
      {/* REMINDERS HERO BANNER WITH BACKGROUND IMAGE */}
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
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '850px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 30px 0' }}>Reminders</h2>

          {/* TWO COLUMN GRID FOR REMINDER CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', textAlign: 'left' }}>
            {reminders.map((item) => (
              <div key={item.id} style={{ 
                backgroundColor: '#FFFFFF', 
                borderRadius: '16px', 
                padding: '20px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                color: colors.textDark
              }}>
                <div style={{ paddingRight: '12px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 4px 0', color: colors.primaryBlue }}>{item.title}</h4>
                  <p style={{ fontSize: '11px', color: colors.textMuted, margin: 0, lineHeight: '1.3' }}>{item.desc}</p>
                </div>

                {/* Toggle Switch */}
                <div 
                  onClick={() => toggleReminder(item.id)}
                  style={{ 
                    width: '44px', 
                    height: '24px', 
                    backgroundColor: item.active ? colors.primaryBlue : '#CBD5E1', 
                    borderRadius: '14px', 
                    position: 'relative', 
                    cursor: 'pointer', 
                    transition: 'background 0.2s',
                    flexShrink: 0
                  }}
                >
                  <div style={{ 
                    width: '20px', 
                    height: '20px', 
                    backgroundColor: '#FFF', 
                    borderRadius: '50%', 
                    position: 'absolute', 
                    top: '2px', 
                    left: item.active ? '22px' : '2px', 
                    transition: 'left 0.2s',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)' 
                  }}></div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}
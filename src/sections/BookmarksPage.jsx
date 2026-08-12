import React from 'react';
import { useApp } from '../context/AppContext';

import bookmarksImg from '../assets/BookmarksPage.png';
import challengesBg from '../assets/Challenges_background.jpg';

export default function BookmarksPage() {
  const appContext = useApp() || {};

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
    tagGreen: '#4CAF50',
  };

  const bookmarks = [
    { id: 1, category: 'Chores', title: 'Fun Chores for Kids', desc: 'Teaching kids to do chores builds responsibility, confidence....', rating: '4.2', image: bookmarksImg },
    { id: 2, category: 'Chores', title: 'Fun Chores for Kids', desc: 'Teaching kids to do chores builds responsibility, confidence....', rating: '4.2', image: bookmarksImg },
    { id: 3, category: 'Chores', title: 'Fun Chores for Kids', desc: 'Teaching kids to do chores builds responsibility, confidence....', rating: '4.2', image: bookmarksImg },
    { id: 4, category: 'Chores', title: 'Fun Chores for Kids', desc: 'Teaching kids to do chores builds responsibility, confidence....', rating: '4.2', image: bookmarksImg },
    { id: 5, category: 'Chores', title: 'Fun Chores for Kids', desc: 'Teaching kids to do chores builds responsibility, confidence....', rating: '4.2', image: bookmarksImg },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
      
      {/* BOOKMARKS HERO BANNER WITH BACKGROUND IMAGE */}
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
          opacity: 0.88, 
          zIndex: 2 
        }}></div>

        {/* Content Layer */}
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 30px 0' }}>Bookmarks</h2>

          {/* BOOKMARKS LIST CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {bookmarks.map((item, index) => (
              <div key={index} style={{ 
                backgroundColor: '#FFFFFF', 
                borderRadius: '16px', 
                padding: '16px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                textAlign: 'left',
                color: colors.textDark,
                position: 'relative'
              }}>
                {/* Left Thumbnail & Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '80px', height: '60px', borderRadius: '10px', overflow: 'hidden', flexShrink: '0', backgroundColor: '#F1F5F9' }}>
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: colors.tagGreen, marginBottom: '2px' }}>{item.category}</div>
                    <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '0 0 4px 0', color: colors.textDark }}>{item.title}</h4>
                    <p style={{ fontSize: '11px', color: colors.textMuted, margin: '0 0 6px 0', lineHeight: '1.2' }}>{item.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '700', color: '#1E2330' }}>
                      <span style={{ color: '#FFC107' }}>★</span> {item.rating}
                    </div>
                  </div>
                </div>

                {/* Bookmark Ribbon Icon on Right */}
                <div style={{ color: colors.primaryBlue, paddingRight: '8px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}
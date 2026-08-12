import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import therapy1 from '../assets/therapy_1.jpg';
import therapy2 from '../assets/therapy_2.jpg';
import therapy3 from '../assets/therapy_3.jpg';

export default function Therapy() {
  const navigate = useNavigate();

  const [selectedType, setSelectedType] = useState(null);
  const [hoveredType, setHoveredType] = useState(null);

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#64748B',
    borderLight: '#F0F0F0',
  };

  const therapyCards = [
    { title: 'Individual', image: therapy1 },
    { title: 'Couples', image: therapy2 },
    { title: 'Family', image: therapy3 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      
      {/* HERO SECTION */}
      <section style={{ position: 'relative', width: '100%', height: '280px', backgroundColor: colors.primaryBlue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', boxSizing: 'border-box', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'radial-gradient(circle, #FFFFFF 10%, transparent 10%)', backgroundSize: '20px 20px' }}></div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '750px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', margin: '0 0 16px 0' }}>
            Professional Support
          </h1>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#FFFFFF', margin: 0, fontStyle: 'italic', opacity: 0.95 }}>
            Some challenges need more than tips. Whether you need marriage or family support, Parent Genius connects you with licensed therapists online—affordable, private, and convenient. Get the support you need from a qualified expert for more personalized solutions.
          </p>
        </div>
      </section>

      {/* SELECT THERAPY TYPE SECTION */}
      <main style={{ maxWidth: '1100px', width: '100%', margin: '50px auto', padding: '0 24px', boxSizing: 'border-box', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
        
        <h2 style={{ fontSize: '20px', fontWeight: '800', color: colors.textDark, margin: 0, textAlign: 'center' }}>
          Select Therapy Type
        </h2>

        {/* THERAPY CARDS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', width: '100%' }}>
          {therapyCards.map((card) => {
            const isSelected = selectedType === card.title;
            const isHovered = hoveredType === card.title;

            return (
              <div
                key={card.title}
                onClick={() => setSelectedType(card.title)}
                onMouseEnter={() => setHoveredType(card.title)}
                onMouseLeave={() => setHoveredType(null)}
                style={{
                  position: 'relative',
                  height: '340px',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: (isSelected || isHovered) ? '0 12px 30px rgba(59, 113, 247, 0.25)' : '0 8px 24px rgba(0,0,0,0.08)',
                  border: (isSelected || isHovered) ? `3px solid ${colors.primaryBlue}` : '3px solid transparent',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#E2E8F0',
                }}
              >
                <img src={card.image} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                
                {/* Dark Gradient Overlay for Text Readability */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%)' }}></div>

                <div style={{ position: 'absolute', bottom: '24px', left: 0, right: 0, textAlign: 'center' }}>
                  <span style={{ fontSize: '22px', fontWeight: '800', color: '#FFFFFF', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                    {card.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* FREE CONSULTATION BUTTON */}
        <button
          onClick={() => alert(`Booking consultation for ${selectedType || 'Individual'} therapy...`)}
          style={{
            backgroundColor: colors.accentGreen,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '24px',
            padding: '14px 48px',
            fontSize: '14px',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(82, 196, 26, 0.3)',
            transition: 'transform 0.1s ease',
            marginTop: '10px'
          }}
        >
          Free Consultation
        </button>

      </main>

    </div>
  );
}
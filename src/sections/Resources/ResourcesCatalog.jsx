import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import course1 from '../../assets/Course_1.png';
import course4 from '../../assets/Course_4.jpg';
import coursePriceImg from '../../assets/Course_price_image.png';

export default function ResourcesCatalog() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#64748B',
    borderLight: '#E2E8F0',
    cardBg: '#FFFFFF',
  };

  const amazonBooks = [
    { id: 1, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course1 },
    { id: 2, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course4 },
    { id: 3, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: coursePriceImg },
    { id: 4, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course1 },
    { id: 5, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course4 },
    { id: 6, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: coursePriceImg },
  ];

  const affiliateBooks = [
    { id: 7, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course1 },
    { id: 8, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course4 },
    { id: 9, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: coursePriceImg },
    { id: 10, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course1 },
    { id: 11, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course4 },
    { id: 12, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: coursePriceImg },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      
      {/* HERO BANNER */}
      <div style={{ width: '100%', height: '300px', backgroundImage: 'linear-gradient(rgba(59, 113, 247, 0.85), rgba(59, 113, 247, 0.9)), url("https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1600&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', textAlign: 'center', padding: '0 24px', boxSizing: 'border-box' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 10px 0' }}>Resources</h1>
        <p style={{ fontSize: '13px', maxWidth: '640px', lineHeight: '1.5', margin: 0, opacity: 0.95 }}>
          A collection of carefully selected resources, including books and guides, to support parents in effective parenting and help children in their learning and development journey.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div style={{ maxWidth: '580px', width: '100%', margin: '32px auto 40px auto', padding: '0 20px', boxSizing: 'border-box' }}>
        <div style={{ position: 'relative', width: '100%' }}>
          <span style={{ position: 'absolute', left: '22px', top: '50%', transform: 'translateY(-50%)', color: colors.primaryBlue, fontSize: '15px' }}>🔍</span>
          <input
            type="text"
            placeholder="Search in Resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '16px 20px 16px 52px', 
              borderRadius: '35px', 
              border: `1px solid ${colors.borderLight}`, 
              backgroundColor: '#FFFFFF', 
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)', 
              outline: 'none', 
              fontSize: '13px', 
              color: colors.textDark, 
              boxSizing: 'border-box' 
            }}
          />
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <main style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '0 24px 60px 24px', boxSizing: 'border-box', flex: 1, display: 'flex', flexDirection: 'column', gap: '48px' }}>
        
        {/* BOOKS (ORDER FROM AMAZON) */}
        <section>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: colors.textDark, marginBottom: '20px' }}>Books (Order from Amazon)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {amazonBooks.map((book) => (
              <div 
                key={book.id} 
                onClick={() => navigate('/resources/details')}
                style={{ backgroundColor: colors.cardBg, borderRadius: '16px', border: `1px solid ${colors.borderLight}`, padding: '16px', display: 'flex', gap: '16px', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', cursor: 'pointer' }}
              >
                <img src={book.image} alt={book.title} style={{ width: '80px', height: '110px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '800', color: colors.textDark, margin: '0 0 4px 0' }}>{book.title}</h4>
                  <p style={{ fontSize: '10px', color: colors.textMuted, margin: '0 0 10px 0', lineHeight: '1.4' }}>Lindbergh's Pharmacy is an Athens, Georgia, institution...</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '800', color: colors.textDark }}>{book.price}</span>
                    <span style={{ fontSize: '11px', color: colors.textMuted, textDecoration: 'line-through' }}>{book.oldPrice}</span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); alert('Added to basket!'); }}
                    style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '6px 14px', fontSize: '10px', fontWeight: '700', cursor: 'pointer', alignSelf: 'flex-start' }}
                  >
                    🛒 Add to basket
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOOKS (AFFILIATE LINKS) */}
        <section>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: colors.textDark, marginBottom: '20px' }}>Books (Affiliate links)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {affiliateBooks.map((book) => (
              <div 
                key={book.id} 
                onClick={() => navigate('/resources/details')}
                style={{ backgroundColor: colors.cardBg, borderRadius: '16px', border: `1px solid ${colors.borderLight}`, padding: '16px', display: 'flex', gap: '16px', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', cursor: 'pointer' }}
              >
                <img src={book.image} alt={book.title} style={{ width: '80px', height: '110px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '800', color: colors.textDark, margin: '0 0 4px 0' }}>{book.title}</h4>
                  <p style={{ fontSize: '10px', color: colors.textMuted, margin: '0 0 10px 0', lineHeight: '1.4' }}>Lindbergh's Pharmacy is an Athens, Georgia, institution...</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '800', color: colors.textDark }}>{book.price}</span>
                    <span style={{ fontSize: '11px', color: colors.textMuted, textDecoration: 'line-through' }}>{book.oldPrice}</span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); alert('Added to basket!'); }}
                    style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '6px 14px', fontSize: '10px', fontWeight: '700', cursor: 'pointer', alignSelf: 'flex-start' }}
                  >
                    🛒 Add to basket
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

    </div>
  );
}
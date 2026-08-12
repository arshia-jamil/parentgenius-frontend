import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logo from '../../assets/logo.svg';

// Assets
import course1 from '../../assets/Course_1.png';
import course4 from '../../assets/Course_4.jpg';
import coursePriceImg from '../../assets/Course_price_image.png';

export default function TopicCourses() {
  const navigate = useNavigate();
  const { topicName } = useParams();
  const appContext = useApp() || {};
  const user = appContext.user;

  const displayName = 
    user?.name || 
    user?.displayName || 
    user?.username || 
    (user?.email ? user.email.split('@')[0] : 'User');

  const userInitial = displayName.charAt(0).toUpperCase();

  const [feedback, setFeedback] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(4);
  const [feedbackText, setFeedbackText] = useState('');

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    lightGreenBg: '#E6F7ED',
    lightBlueBg: '#EBF3FF',
    textDark: '#1E2330',
    textMuted: '#64748B',
    borderLight: '#F0F0F0',
    cardBg: '#F8FAFC',
  };

  const communitySolutions = [
    { id: 1, author: 'CatLover92', date: '22 Jul', rating: 5, text: 'KaiB was amazing with our cats!! 👑👑👑 This was our first time using a pet-sitting service, so we were naturally quite anxious.' },
    { id: 2, author: 'CatLover92', date: '22 Jul', rating: 5, text: 'KaiB was amazing with our cats!! 👑👑👑 This was our first time using a pet-sitting service, so we were naturally quite anxious.' },
    { id: 3, author: 'CatLover92', date: '22 Jul', rating: 5, text: 'KaiB was amazing with our cats!! 👑👑👑 This was our first time using a pet-sitting service, so we were naturally quite anxious.' },
  ];

  const expertCourses = [
    { id: 1, title: 'Fun Chores for Kids', rating: '4.2', image: course1 },
    { id: 2, title: 'Fun Chores for Kids', rating: '4.2', image: course4 },
    { id: 3, title: 'Fun Chores for Kids', rating: '4.2', image: coursePriceImg },
  ];

  const resourcesBooks = [
    { id: 1, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course1 },
    { id: 2, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course4 },
    { id: 3, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: coursePriceImg },
    { id: 4, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course1 },
    { id: 5, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: course4 },
    { id: 6, title: 'The Time Has Come', price: '$ 27.89', oldPrice: '$ 30.99', image: coursePriceImg },
  ];

  const handleFeedbackClick = (value) => {
    setFeedback(value);
    setIsModalOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      
      {/* 2. HERO BANNER */}
      <div 
        style={{
          width: '100%',
          height: '320px',
          position: 'relative',
          backgroundImage: 'linear-gradient(rgba(59, 113, 247, 0.85), rgba(59, 113, 247, 0.9)), url("https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1600&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          textAlign: 'center',
          padding: '0 24px',
          boxSizing: 'border-box'
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '600', opacity: 0.9, marginBottom: '4px', textTransform: 'capitalize' }}>
          {topicName || 'Chores'}
        </span>
        <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 20px 0' }}>
          Mini Courses
        </h1>

        <div 
          style={{
            backgroundColor: colors.accentGreen,
            borderRadius: '12px',
            padding: '16px 24px',
            maxWidth: '640px',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ flexShrink: 0 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#FACC15"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7zM9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1z"/></svg>
          </div>
          <p style={{ fontSize: '13px', lineHeight: '1.5', margin: 0, textAlign: 'left', fontWeight: '500', color: '#FFFFFF' }}>
            Start with the first solution. If it doesn't work, just move down the list. Each step offers deeper support—simple and effective!<br />
            <span style={{ fontStyle: 'italic', opacity: 0.95 }}>Turn chores into a game—set a timer and race to beat the clock!</span>
          </p>
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <main style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '50px 24px', boxSizing: 'border-box', flex: 1, display: 'flex', flexDirection: 'column', gap: '50px' }}>
        
        {/* SECTION A: Community Solutions */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: colors.textDark, margin: 0 }}>Community Solutions</h2>
            <button onClick={() => navigate('/courses/details')} style={{ backgroundColor: colors.primaryBlue, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '8px 20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
              Upgrade to Unlock
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {communitySolutions.map((item) => (
              <div key={item.id} style={{ backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '20px', border: '2px solid #E0E7FF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>👤</div>
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: '700', margin: 0, color: colors.textDark }}>{item.author}</h4>
                      <span style={{ fontSize: '10px', color: colors.textMuted }}>{item.date}</span>
                    </div>
                  </div>
                  <div style={{ color: '#FACC15', fontSize: '12px', marginBottom: '8px' }}>★★★★★ <span style={{ color: colors.textMuted, fontSize: '10px' }}>(30)</span></div>
                  <p style={{ fontSize: '12px', color: '#4B5563', lineHeight: '1.5', margin: '0 0 12px 0' }}>{item.text}</p>
                </div>
                <span style={{ fontSize: '11px', fontWeight: '700', color: colors.primaryBlue, cursor: 'pointer', alignSelf: 'flex-start' }}>Read More</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION B: Expert Courses */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: colors.textDark, margin: 0 }}>Expert Courses</h2>
            <button onClick={() => navigate('/courses/details')} style={{ backgroundColor: colors.primaryBlue, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '8px 20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
              Upgrade to Unlock
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {expertCourses.map((course) => (
              <div 
                key={course.id}
                onClick={() => navigate('/courses/details')}
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  position: 'relative',
                  height: '240px',
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url("${course.image}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '20px',
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: colors.primaryBlue, padding: '4px 10px', borderRadius: '12px', color: '#FFFFFF', fontSize: '11px', fontWeight: '700' }}>
                    <span>{topicName || 'Chores'}</span>
                    <span style={{ color: '#FACC15' }}>★ {course.rating}</span>
                  </div>
                  <div style={{ color: '#FFFFFF', opacity: 0.9 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                  </div>
                </div>

                <div>
                  <h3 style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: '800', margin: '0 0 6px 0' }}>{course.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '11px', margin: '0 0 16px 0', lineHeight: '1.4' }}>Teaching kids to do chores builds responsibility, confidence,...</p>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); navigate('/courses/details'); }}
                    style={{
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(255,255,255,0.8)',
                      color: '#FFFFFF',
                      padding: '8px 20px',
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Upgrade to Unlock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION C: Resources Books */}
        <section>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: colors.textDark, marginBottom: '20px' }}>Resources</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {resourcesBooks.map((book) => (
              <div key={book.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', border: `1px solid ${colors.borderLight}`, padding: '16px', display: 'flex', gap: '16px', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                <img src={book.image} alt={book.title} style={{ width: '80px', height: '110px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '800', color: colors.textDark, margin: '0 0 4px 0' }}>{book.title}</h4>
                  <p style={{ fontSize: '10px', color: colors.textMuted, margin: '0 0 10px 0', lineHeight: '1.4' }}>Lindbergh's Pharmacy is an Athens, Georgia, institution...</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '800', color: colors.textDark }}>{book.price}</span>
                    <span style={{ fontSize: '11px', color: colors.textMuted, textDecoration: 'line-through' }}>{book.oldPrice}</span>
                  </div>
                  <button style={{ backgroundColor: colors.accentGreen, color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '6px 14px', fontSize: '10px', fontWeight: '700', cursor: 'pointer', alignSelf: 'flex-start' }}>
                    🛒 Add to basket
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D: 1-on-1 Help for Your Family & Feedback */}
        <section style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: '20px', padding: '32px', border: `1px solid ${colors.borderLight}` }}>
          
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', height: '220px', backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '24px' }}>
            <h3 style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: '800', margin: '0 0 12px 0', lineHeight: '1.4', maxWidth: '360px' }}>
              Turning everyday tasks into powerful moments of growth and self-worth.
            </h3>
            <button style={{ backgroundColor: colors.primaryBlue, color: '#FFFFFF', border: 'none', borderRadius: '20px', padding: '8px 16px', fontSize: '11px', fontWeight: '700', cursor: 'pointer', width: 'fit-content' }}>
              Learn More
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: colors.textDark, margin: 0, textAlign: 'center' }}>Did this solution help?</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button 
                onClick={() => handleFeedbackClick('yes')}
                style={{
                  backgroundColor: feedback === 'yes' ? colors.accentGreen : '#FFFFFF',
                  color: feedback === 'yes' ? '#FFFFFF' : colors.textDark,
                  border: `1px solid ${feedback === 'yes' ? colors.accentGreen : colors.borderLight}`,
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textAlign: 'left',
                  paddingLeft: '20px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}
              >
                Yes
              </button>
              <button 
                onClick={() => handleFeedbackClick('no')}
                style={{
                  backgroundColor: feedback === 'no' ? '#EF4444' : '#FFFFFF',
                  color: feedback === 'no' ? '#FFFFFF' : colors.textDark,
                  border: `1px solid ${feedback === 'no' ? '#EF4444' : colors.borderLight}`,
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textAlign: 'left',
                  paddingLeft: '20px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}
              >
                No
              </button>
            </div>
          </div>

        </section>

      </main>

      {/* FEEDBACK MODAL POPUP */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            width: '400px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
            overflow: 'hidden',
            border: `1px solid ${colors.borderLight}`
          }}>
            {/* Modal Header */}
            <div style={{ backgroundColor: colors.primaryBlue, padding: '16px', textAlign: 'center', color: '#FFF', fontSize: '13px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span>🎓</span> ParentGenius
            </div>

            {/* Modal Content */}
            <div style={{ padding: '24px 24px 20px 24px' }}>
              <p style={{ fontSize: '12px', fontWeight: '800', textAlign: 'center', color: colors.textDark, margin: '0 0 12px 0' }}>
                Did this solution help?
              </p>

              {/* Yes / No Selection Buttons inside Modal */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <button 
                  onClick={() => setFeedback('yes')}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: feedback === 'yes' ? colors.accentGreen : colors.borderLight,
                    backgroundColor: feedback === 'yes' ? '#E8F5E9' : '#FFFFFF',
                    color: colors.textDark,
                    fontSize: '11px',
                    fontWeight: feedback === 'yes' ? '700' : '500',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  Yes
                </button>
                <button 
                  onClick={() => setFeedback('no')}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: feedback === 'no' ? '#EF4444' : colors.borderLight,
                    backgroundColor: feedback === 'no' ? '#FEF2F2' : '#FFFFFF',
                    color: colors.textDark,
                    fontSize: '11px',
                    fontWeight: feedback === 'no' ? '700' : '500',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  No
                </button>
              </div>

              <p style={{ fontSize: '10px', color: colors.textMuted, textAlign: 'center', marginBottom: '16px', lineHeight: '1.4' }}>
                If no, browse our community solutions or mini-courses, or additional resources.
              </p>

              <p style={{ fontSize: '11px', fontWeight: '800', textAlign: 'center', color: colors.textDark, marginBottom: '10px' }}>
                Provide you feedback
              </p>

              {/* Star Rating Row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px', fontSize: '20px', cursor: 'pointer' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star} 
                    onClick={() => setRating(star)}
                    style={{ color: star <= rating ? '#FACC15' : '#D1D5DB' }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Text Area */}
              <div style={{ position: 'relative', marginBottom: '16px' }}>
                <textarea
                  placeholder="Type here..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  style={{
                    width: '100%',
                    height: '80px',
                    borderRadius: '8px',
                    border: `1px solid ${colors.borderLight}`,
                    padding: '10px',
                    fontSize: '11px',
                    outline: 'none',
                    resize: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                <span style={{ position: 'absolute', bottom: '8px', right: '10px', fontSize: '8px', color: colors.textMuted }}>
                  *250 Characters Remaining
                </span>
              </div>

              {/* Submit Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                style={{
                  width: '100%',
                  backgroundColor: colors.primaryBlue,
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '10px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(59, 113, 247, 0.25)'
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
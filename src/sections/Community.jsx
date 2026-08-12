import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Community() {
  const navigate = useNavigate();
  const appContext = useApp() || {};
  const user = appContext.user;

  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [searchQuery, setSearchQuery] = useState('Single Parenting');
  const [solutionInput, setSolutionInput] = useState('');
  const [solutions, setSolutions] = useState([
    {
      id: 1,
      author: 'CatLover92',
      date: '22 Jul',
      rating: 5,
      reviews: 30,
      text: 'KaiB was amazing with our cats!! 🌟🌟🌟 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. K...',
    },
    {
      id: 2,
      author: 'CatLover92',
      date: '22 Jul',
      rating: 5,
      reviews: 30,
      text: 'KaiB was amazing with our cats!! 🌟🌟🌟 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. K...',
    },
    {
      id: 3,
      author: 'CatLover92',
      date: '22 Jul',
      rating: 5,
      reviews: 30,
      text: 'KaiB was amazing with our cats!! 🌟🌟🌟 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. K...',
    },
    {
      id: 4,
      author: 'CatLover92',
      date: '22 Jul',
      rating: 5,
      reviews: 30,
      text: 'KaiB was amazing with our cats!! 🌟🌟🌟 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. K...',
    },
    {
      id: 5,
      author: 'CatLover92',
      date: '22 Jul',
      rating: 5,
      reviews: 30,
      text: 'KaiB was amazing with our cats!! 🌟🌟🌟 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. K...',
    },
    {
      id: 6,
      author: 'CatLover92',
      date: '22 Jul',
      rating: 5,
      reviews: 30,
      text: 'KaiB was amazing with our cats!! 🌟🌟🌟 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. K...',
    },
  ]);

  const displayName = user?.name || user?.displayName || user?.username || (user?.email ? user.email.split('@')[0] : 'User');

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#64748B',
    borderLight: '#F0F0F0',
    bgLight: '#F8F9FA',
  };

  const childAges = [
    'Newborn (0-2mo)',
    'Infant (3-11mo)',
    'Toddler (1-3 yrs)',
    'Child (4-12yrs)',
    'Teen (13+)',
  ];

  const topicsList = [
    'Tantrums & Emotional Regulation',
    'Sleep & Routines',
    'Discipline & Boundaries',
    'Screen Time & Technology',
    'Chores',
    'Parent-Child Communication',
    'Anxiety, Worry & Mental Health',
    'Sibling Relationships',
    'Co-Parenting & Divorce',
    'Social Skills & Friendships',
    'School & Learning Support',
    'Behavior Issues',
    'Confidence & Self-Esteem',
    'Puberty & Development',
    'Parent Burnout & Self-Care',
  ];

  const toggleTopic = (topic) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const handlePostSolution = (e) => {
    e.preventDefault();
    if (!solutionInput.trim()) return;
    const newSol = {
      id: Date.now(),
      author: displayName,
      date: 'Just now',
      rating: 5,
      reviews: 1,
      text: solutionInput,
    };
    setSolutions([newSol, ...solutions]);
    setSolutionInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      
      {/* HERO SECTION */}
      <section style={{ position: 'relative', width: '100%', height: '280px', backgroundColor: colors.primaryBlue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', boxSizing: 'border-box', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'radial-gradient(circle, #FFFFFF 10%, transparent 10%)', backgroundSize: '20px 20px' }}></div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '750px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', margin: '0 0 16px 0' }}>
            Community Solutions
          </h1>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#FFFFFF', margin: 0, fontStyle: 'italic', opacity: 0.95 }}>
            Explore short, expert-led courses for real parenting challenges—on your time. Start by choosing your child's age, then browse or filter to find the right challenge.
          </p>
        </div>
      </section>

      {/* MAIN LAYOUT CONTAINER */}
      <main style={{ maxWidth: '1280px', width: '100%', margin: '40px auto', padding: '0 24px', boxSizing: 'border-box', display: 'flex', gap: '32px', flex: 1 }}>
        
        {/* LEFT SIDEBAR: COURSES BY TOPIC */}
        <aside style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: colors.textDark, margin: 0 }}>
            Courses by Topic
          </h2>

          {/* Child Age Box */}
          <div style={{ backgroundColor: colors.bgLight, borderRadius: '16px', padding: '16px', border: '1px solid #E5E7EB' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: colors.textDark, display: 'block', marginBottom: '12px' }}>Child Age</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {childAges.map((age) => {
                const isSelected = selectedAge === age;
                return (
                  <button
                    key={age}
                    onClick={() => setSelectedAge(isSelected ? null : age)}
                    style={{
                      backgroundColor: isSelected ? colors.primaryBlue : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : colors.textDark,
                      border: '1px solid #D1D5DB',
                      borderRadius: '8px',
                      padding: '6px 10px',
                      fontSize: '11px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {age}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topics Box */}
          <div style={{ backgroundColor: colors.bgLight, borderRadius: '16px', padding: '16px', border: '1px solid #E5E7EB' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: colors.textDark, display: 'block', marginBottom: '12px' }}>Topics</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '420px', overflowY: 'auto', paddingRight: '4px' }}>
              {topicsList.map((topic) => {
                const isChecked = selectedTopics.includes(topic);
                return (
                  <label key={topic} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '12px', color: colors.textDark }}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleTopic(topic)}
                      style={{ width: '14px', height: '14px', accentColor: colors.primaryBlue, cursor: 'pointer' }}
                    />
                    <span style={{ lineHeight: '1.4' }}>{topic}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '800', color: colors.textDark, margin: 0 }}>
              Community Solutions
            </h2>

            {/* Search Bar */}
            <div style={{ display: 'flex', alignItems: 'center', backgroundColor: colors.bgLight, borderRadius: '12px', padding: '8px 16px', border: '1px solid #E5E7EB', width: '320px', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.primaryBlue} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', color: colors.textDark, width: '100%' }}
              />
            </div>
          </div>

          {/* CARDS GRID */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {solutions.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '18px',
                  boxShadow: '0 8px 24px rgba(59, 113, 247, 0.12)',
                  border: '1px solid #E5E7EB',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '200px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: colors.primaryBlue, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '12px' }}>
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: '700', color: colors.textDark }}>{item.author}</div>
                      <div style={{ fontSize: '10px', color: colors.textMuted }}>{item.date}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                    {[...Array(item.rating)].map((_, i) => (
                      <span key={i} style={{ color: '#FBBF24', fontSize: '12px' }}>★</span>
                    ))}
                    <span style={{ fontSize: '10px', color: colors.textMuted, marginLeft: '4px' }}>({item.reviews})</span>
                  </div>

                  <p style={{ fontSize: '12px', lineHeight: '1.5', color: '#4B5563', margin: 0 }}>
                    {item.text}
                  </p>
                </div>

                <div style={{ textAlign: 'right', marginTop: '12px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: colors.primaryBlue, cursor: 'pointer' }}>
                    Read More
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* TYPE YOUR SOLUTION INPUT */}
          <form onSubmit={handlePostSolution} style={{ display: 'flex', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: '28px', padding: '8px 8px 8px 20px', border: '1px solid #D1D5DB', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginTop: '10px' }}>
            <input
              type="text"
              value={solutionInput}
              onChange={(e) => setSolutionInput(e.target.value)}
              placeholder="Type your solution"
              style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', color: colors.textDark }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: colors.primaryBlue,
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '20px',
                padding: '10px 24px',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
              }}
            >
              Submit
            </button>
          </form>

        </div>

      </main>

    </div>
  );
}
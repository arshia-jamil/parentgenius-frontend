import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Project assets
import course1 from '../../assets/Course_1.png';
import course4 from '../../assets/Course_4.jpg';
import coursePriceImg from '../../assets/Course_price_image.png';

export default function CoursesCatalog({ onSelectCourse, onOpenMini }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAge, setSelectedAge] = useState('Toddler (1–3 yrs)');

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    lightBlueBg: '#EBF2FE',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
    cardBg: '#F8FAFC',
  };

  const ageGroups = [
    'Newborn (0–2mo)',
    'Infant (3–11mo)',
    'Toddler (1–3 yrs)',
    'Child (4–12yrs)',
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

  const inProgressCourses = [
    { id: 101, title: 'AWS Certified Solutions Architect', author: 'Lina', progress: 65, image: course1 },
    { id: 102, title: 'AWS Certified Solutions Architect', author: 'Lina', progress: 40, image: course4 },
    { id: 103, title: 'AWS Certified Solutions Architect', author: 'Lina', progress: 80, image: coursePriceImg },
  ];

  const recommendedCourses = [
    { id: 1, title: 'Step-by-Step Parenting and Children Guidance', image: course1 },
    { id: 2, title: 'Step-by-Step Parenting and Children Guidance', image: course4 },
    { id: 3, title: 'Step-by-Step Parenting and Children Guidance', image: coursePriceImg },
    { id: 4, title: 'Step-by-Step Parenting and Children Guidance', image: course1 },
    { id: 5, title: 'Step-by-Step Parenting and Children Guidance', image: course4 },
    { id: 6, title: 'Step-by-Step Parenting and Children Guidance', image: coursePriceImg },
    { id: 7, title: 'Step-by-Step Parenting and Children Guidance', image: course1 },
    { id: 8, title: 'Step-by-Step Parenting and Children Guidance', image: course4 },
    { id: 9, title: 'Step-by-Step Parenting and Children Guidance', image: coursePriceImg },
    { id: 10, title: 'Step-by-Step Parenting and Children Guidance', image: course1 },
    { id: 11, title: 'Step-by-Step Parenting and Children Guidance', image: course4 },
    { id: 12, title: 'Step-by-Step Parenting and Children Guidance', image: coursePriceImg },
  ];

  // Handler to route user directly to the topic results page when a topic is selected
  const handleTopicSelect = (topic) => {
    navigate(`/courses/topic/${encodeURIComponent(topic)}`);
  };

  // Handler for search input change to redirect to mini courses if "mini" is typed
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.toLowerCase().includes('mini')) {
      navigate('/courses/mini');
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh' }}>
      
      {/* HERO BANNER */}
      <section style={{ 
        background: 'linear-gradient(110deg, #3B71F7 0%, #2558E0 100%)', 
        padding: '52px 20px', 
        textAlign: 'center', 
        color: '#FFFFFF' 
      }}>
        <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 12px 0', letterSpacing: '-0.5px' }}>
          Short Lessons: Powerful Results
        </h1>
        <p style={{ fontSize: '13px', maxWidth: '620px', margin: '0 auto', opacity: 0.9, lineHeight: '1.6' }}>
          Explore short, expert-led courses for real parenting challenges—on your time. Start by choosing your child's age, then browse or filter to find the right challenge.
        </p>
      </section>

      {/* CATALOG CONTENT AREA */}
      <div style={{ maxWidth: '1240px', margin: '36px auto', padding: '0 20px', display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px' }}>
        
        {/* LEFT SIDEBAR FILTERS */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '800', margin: 0, color: colors.textDark }}>Courses by Topic</h3>
          
          {/* Child Age Card */}
          <div style={{ backgroundColor: colors.cardBg, borderRadius: '12px', padding: '16px', border: `1px solid ${colors.borderLight}` }}>
            <p style={{ fontSize: '11px', fontWeight: '800', color: colors.textDark, margin: '0 0 12px 0' }}>Child Age</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {ageGroups.map((age) => {
                const isSelected = selectedAge === age;
                return (
                  <button
                    key={age}
                    onClick={() => setSelectedAge(age)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: '1px solid',
                      borderColor: isSelected ? colors.primaryBlue : '#E2E8F0',
                      backgroundColor: '#FFFFFF',
                      color: isSelected ? colors.primaryBlue : colors.textMuted,
                      fontSize: '10px',
                      fontWeight: isSelected ? '700' : '500',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 2px 4px rgba(59, 113, 247, 0.15)' : 'none'
                    }}
                  >
                    {age}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topics Card */}
          <div style={{ backgroundColor: colors.cardBg, borderRadius: '12px', padding: '16px', border: `1px solid ${colors.borderLight}` }}>
            <p style={{ fontSize: '11px', fontWeight: '800', color: colors.textDark, margin: '0 0 14px 0' }}>Topics</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topicsList.map((topic, idx) => (
                <label 
                  key={idx} 
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', color: colors.textDark, cursor: 'pointer' }} 
                  onClick={() => handleTopicSelect(topic)}
                >
                  <input type="checkbox" style={{ accentColor: colors.primaryBlue, borderRadius: '3px', cursor: 'pointer' }} />
                  <span style={{ fontSize: '11px', color: '#475569', fontWeight: '500' }}>{topic}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN CONTENT */}
        <main>
          
          {/* SEARCH & IN PROGRESS HEADER ROW */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', margin: 0, color: colors.textDark }}>
              Welcome back, ready for your next lesson?
            </h2>

            {/* Search Input */}
            <div style={{ position: 'relative', width: '260px' }}>
              <input
                type="text"
                placeholder="Search for courses..."
                value={searchQuery}
                onChange={handleSearchChange}
                style={{
                  width: '100%',
                  padding: '9px 14px 9px 36px',
                  borderRadius: '20px',
                  border: `1px solid ${colors.borderLight}`,
                  backgroundColor: '#F8FAFC',
                  fontSize: '11px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '12px', color: colors.textMuted }}>🔍</span>
            </div>
          </div>

          {/* IN PROGRESS COURSES CARDS */}
          <div style={{ backgroundColor: colors.lightBlueBg, borderRadius: '16px', padding: '16px', marginBottom: '36px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {inProgressCourses.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => onSelectCourse && onSelectCourse(item.id)}
                  style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '12px', border: `1px solid ${colors.borderLight}`, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', cursor: 'pointer' }}
                >
                  <img src={item.image} alt="Course Thumbnail" style={{ width: '100%', height: '110px', borderRadius: '10px', objectFit: 'cover', marginBottom: '10px' }} />
                  <h4 style={{ fontSize: '12px', fontWeight: '800', margin: '0 0 8px 0', lineHeight: '1.3', color: colors.textDark }}>
                    {item.title}
                  </h4>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: colors.accentGreen, color: '#FFF', fontSize: '9px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>L</div>
                    <span style={{ fontSize: '10px', fontWeight: '600', color: colors.textMuted }}>{item.author}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ flex: 1, height: '4px', backgroundColor: '#E2E8F0', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ width: `${item.progress}%`, height: '100%', backgroundColor: colors.accentGreen, borderRadius: '2px' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RECOMMENDED FOR YOU GRID */}
          <h3 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 20px 0', color: colors.textDark }}>
            Recommended for you
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {recommendedCourses.map((course) => (
              <div key={course.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '12px', border: `1px solid ${colors.borderLight}`, boxShadow: '0 4px 15px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <img src={course.image} alt="Course" style={{ width: '100%', height: '105px', borderRadius: '10px', objectFit: 'cover' }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '8px', color: colors.textMuted, margin: '8px 0 4px 0' }}>
                    <span>⊞ Parenting Guidance</span>
                    <span>🕒 3 Month</span>
                  </div>

                  <h4 style={{ fontSize: '11px', fontWeight: '800', margin: '0 0 6px 0', lineHeight: '1.3', color: colors.textDark }}>
                    {course.title}
                  </h4>

                  <p style={{ fontSize: '9px', color: colors.textMuted, margin: '0 0 14px 0', lineHeight: '1.3' }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                  </p>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <button 
                    onClick={() => onSelectCourse && onSelectCourse(course.id)} 
                    style={{ backgroundColor: colors.accentGreen, color: '#FFF', border: 'none', borderRadius: '14px', padding: '6px 20px', fontSize: '10px', fontWeight: '700', cursor: 'pointer', width: '100%' }}
                  >
                    View Detail
                  </button>
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>

    </div>
  );
}
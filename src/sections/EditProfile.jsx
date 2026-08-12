import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

import logo from '../assets/logo.svg';
import course1 from '../assets/Course_1.png';
import challengesBg from '../assets/Challenges_background.jpg';

export default function EditProfile() {
  const navigate = useNavigate();
  const appContext = useApp() || {};
  const user = appContext.user || { name: 'Melissa Smith', email: 'Ameliajones@gmail.com', avatar: null };
  const updateUser = appContext.updateUser || (() => {});

  const [firstName, setFirstName] = useState(user?.name ? user.name.split(' ')[0] : 'Melissa');
  const [lastName, setLastName] = useState(user?.name ? user.name.split(' ').slice(1).join(' ') : 'Smith');
  const [email, setEmail] = useState(user?.email || 'Ameliajones@gmail.com');
  const [phone, setPhone] = useState('6456454');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');

  const colors = {
    primaryBlue: '#3B71F7',
    accentGreen: '#52C41A',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({
      name: `${firstName} ${lastName}`.trim(),
      email: email
    });
    navigate('/profile');
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
      
      {/* EDIT PROFILE HERO BANNER WITH BACKGROUND IMAGE */}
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
          opacity: 0.85, 
          zIndex: 2 
        }}></div>

        {/* Content Layer */}
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 20px 0' }}>Edit Profile</h2>
          
          <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 12px auto' }}>
            <div style={{ width: '90px', height: '90px', borderRadius: '50%', backgroundColor: '#FFF', overflow: 'hidden', border: '3px solid #FFF', boxShadow: '0 4px 15px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={course1} alt="Profile Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', bottom: 0, right: 0, backgroundColor: colors.primaryBlue, width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #FFF', cursor: 'pointer' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </div>
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 30px 0' }}>{`${firstName} ${lastName}`}</h3>

          {/* FORM CONTAINER */}
          <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', textAlign: 'left' }}>
            
            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '6px', opacity: 0.9 }}>First Name</label>
              <input 
                type="text" 
                value={firstName} 
                onChange={(e) => setFirstName(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', backgroundColor: '#F8FAFC', color: colors.textDark, fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} 
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '6px', opacity: 0.9 }}>Last Name</label>
              <input 
                type="text" 
                value={lastName} 
                onChange={(e) => setLastName(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', backgroundColor: '#F8FAFC', color: colors.textDark, fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} 
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '6px', opacity: 0.9 }}>Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', backgroundColor: '#F8FAFC', color: colors.textDark, fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} 
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '6px', opacity: 0.9 }}>Phone Number</label>
              <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '0 12px' }}>
                <span style={{ fontSize: '12px', marginRight: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>🇨🇦 +1 ▼</span>
                <input 
                  type="text" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ width: '100%', padding: '12px 0', border: 'none', backgroundColor: 'transparent', color: colors.textDark, fontSize: '13px', outline: 'none' }} 
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '6px', opacity: 0.9 }}>City</label>
              <input 
                type="text" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', backgroundColor: '#F8FAFC', color: colors.textDark, fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} 
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '6px', opacity: 0.9 }}>Zip Code</label>
              <input 
                type="text" 
                value={zipCode} 
                onChange={(e) => setZipCode(e.target.value)}
                placeholder="Zip Code"
                style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', backgroundColor: '#F8FAFC', color: colors.textDark, fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} 
              />
            </div>

            <div style={{ gridColumn: 'span 2', textAlign: 'center', marginTop: '16px' }}>
              <button 
                type="submit"
                style={{ backgroundColor: colors.primaryBlue, color: '#FFF', border: 'none', padding: '14px 40px', borderRadius: '24px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 113, 247, 0.3)' }}
              >
                Save
              </button>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
}
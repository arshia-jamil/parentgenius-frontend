import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// Assets imported matching exact filenames (.jpg) and relative depth
import logo from '../assets/logo.svg'; 
import loginImg from '../assets/Login.jpg';
import registerImg from '../assets/register.jpg';

export default function Auth({ 
  mode = 'login', 
  onNavigate, 
  onLoginSuccess, 
  onSignUpSuccess 
}) {
  const { login } = useApp();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(mode === 'signup');
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    setIsSignUp(mode === 'signup');
  }, [mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct user object with entered username or fallback
    const userData = {
      name: username.trim() || 'User',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80'
    };

    // 1. Update global Context state
    if (login) {
      login(userData);
    }

    // 2. Call optional callback props if passed from App.jsx
    if (isSignUp) {
      if (onSignUpSuccess) onSignUpSuccess(userData);
    } else {
      if (onLoginSuccess) onLoginSuccess(userData);
    }

    // 3. Navigate automatically back to the Home/Landing page
    navigate('/');
  };

  const colors = {
    bgDark: '#1E2330',
    cardBg: '#FFFFFF',
    primaryBlue: '#3B71F7',
    pillInactive: '#C1D3FE',
    textDark: '#2D3748',
    textMuted: '#718096',
    inputBorder: '#C1D3FE',
    accentGreen: '#52C41A'
  };

  const styles = {
    wrapper: {
      backgroundColor: colors.bgDark,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      paddingTop: '40px',
      boxSizing: 'border-box',
    },
    cardContainer: {
      backgroundColor: colors.cardBg,
      borderRadius: '24px',
      width: '100%',
      maxWidth: '920px',
      padding: '36px',
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      gap: '40px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
      alignItems: 'center',
      margin: 'auto 20px',
    },
    imageSide: {
      position: 'relative',
      borderRadius: '20px',
      overflow: 'hidden',
      height: '480px',
    },
    bgImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    imageOverlay: {
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      padding: '30px 24px',
      background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.75) 100%)',
      color: '#FFFFFF',
    },
    imageTitle: {
      fontSize: '22px',
      fontWeight: '700',
      margin: '0 0 6px 0',
    },
    imageSubtitle: {
      fontSize: '13px',
      opacity: 0.9,
      margin: 0,
    },
    formSide: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '0 10px',
    },
    logoHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '12px',
      cursor: 'pointer',
    },
    logoImg: {
      height: '36px',
      width: 'auto',
    },
    welcomeText: {
      fontSize: '11px',
      color: colors.textDark,
      fontWeight: '600',
      marginBottom: '20px',
    },
    togglePillContainer: {
      backgroundColor: colors.pillInactive,
      borderRadius: '30px',
      padding: '3px',
      display: 'flex',
      width: '100%',
      maxWidth: '240px',
      marginBottom: '20px',
    },
    togglePillBtn: {
      flex: 1,
      padding: '8px 0',
      borderRadius: '25px',
      border: 'none',
      fontSize: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    loremText: {
      fontSize: '10px',
      color: colors.textMuted,
      textAlign: 'center',
      lineHeight: '1.4',
      marginBottom: '24px',
      maxWidth: '260px',
    },
    form: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    },
    fieldGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    },
    label: {
      fontSize: '11px',
      fontWeight: '600',
      color: colors.textDark,
    },
    inputContainer: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
    },
    input: {
      width: '100%',
      padding: '10px 16px',
      borderRadius: '25px',
      border: `1px solid ${colors.inputBorder}`,
      fontSize: '11px',
      outline: 'none',
      color: colors.textDark,
      boxSizing: 'border-box',
    },
    passwordToggle: {
      position: 'absolute',
      right: '14px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '12px',
      color: colors.textMuted,
    },
    optionsRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '10px',
      color: colors.textMuted,
      marginTop: '-2px',
      marginBottom: '6px',
    },
    rememberLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      cursor: 'pointer',
    },
    forgotLink: {
      color: colors.textMuted,
      textDecoration: 'none',
      cursor: 'pointer',
    },
    submitBtn: {
      backgroundColor: colors.primaryBlue,
      color: '#FFFFFF',
      border: 'none',
      padding: '10px 0',
      borderRadius: '25px',
      fontSize: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '120px',
      alignSelf: 'flex-end',
      marginTop: '6px',
      boxShadow: '0 4px 12px rgba(59, 113, 247, 0.3)',
    },
    footer: {
      backgroundColor: colors.primaryBlue,
      width: '100%',
      color: '#FFFFFF',
      padding: '40px 20px 24px 20px',
      textAlign: 'center',
      boxSizing: 'border-box',
      marginTop: '50px',
    },
    footerForm: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      maxWidth: '380px',
      margin: '18px auto 28px auto',
    },
    footerInput: {
      flex: 1,
      padding: '10px 18px',
      borderRadius: '20px',
      border: '1px solid rgba(255,255,255,0.4)',
      outline: 'none',
      fontSize: '11px',
      backgroundColor: 'transparent',
      color: '#FFFFFF',
    },
    btnSubscribe: {
      backgroundColor: colors.accentGreen,
      color: '#FFFFFF',
      padding: '10px 22px',
      borderRadius: '20px',
      border: 'none',
      fontSize: '11px',
      fontWeight: '700',
      cursor: 'pointer',
    },
    footerLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '16px',
      fontSize: '11px',
      opacity: 0.9,
      marginBottom: '8px',
    },
    copyright: {
      fontSize: '10px',
      opacity: 0.75,
      margin: 0,
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Centered Card */}
      <div style={styles.cardContainer}>
        
        {/* Left Side: Family Banner */}
        <div style={styles.imageSide}>
          <img 
            src={isSignUp ? registerImg : loginImg} 
            alt="ParentGenius Banner" 
            style={styles.bgImage} 
          />
          <div style={styles.imageOverlay}>
            <h3 style={styles.imageTitle}>
              {isSignUp ? 'Join ParentGenius Today' : 'Welcome Back'}
            </h3>
            <p style={styles.imageSubtitle}>
              Empowering families with interactive learning & guidance
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={styles.formSide}>
          <div style={styles.logoHeader} onClick={() => navigate('/')}>
            {logo && <img src={logo} alt="ParentGenius" style={styles.logoImg} />}
          </div>
          
          <p style={styles.welcomeText}>Welcome to ParentGenius</p>

          {/* Toggle Pills */}
          <div style={styles.togglePillContainer}>
            <button
              type="button"
              onClick={() => {
                setIsSignUp(false);
                if (onNavigate) onNavigate('login');
              }}
              style={{
                ...styles.togglePillBtn,
                backgroundColor: !isSignUp ? colors.primaryBlue : 'transparent',
                color: !isSignUp ? '#FFFFFF' : '#4A5568',
              }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSignUp(true);
                if (onNavigate) onNavigate('signup');
              }}
              style={{
                ...styles.togglePillBtn,
                backgroundColor: isSignUp ? colors.primaryBlue : 'transparent',
                color: isSignUp ? '#FFFFFF' : '#4A5568',
              }}
            >
              Register
            </button>
          </div>

          <p style={styles.loremText}>
            Enter your credentials below to access your account dashboard and progress tracker.
          </p>

          <form style={styles.form} onSubmit={handleSubmit}>
            {isSignUp && (
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Email Address</label>
                <div style={styles.inputContainer}>
                  <input 
                    type="email" 
                    placeholder="Enter your Email Address" 
                    style={styles.input}
                    required
                  />
                </div>
              </div>
            )}

            <div style={styles.fieldGroup}>
              <label style={styles.label}>User name</label>
              <div style={styles.inputContainer}>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your User name" 
                  style={styles.input}
                  required
                />
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputContainer}>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Enter your Password" 
                  style={styles.input}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.passwordToggle}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div style={styles.optionsRow}>
                <label style={styles.rememberLabel}>
                  <input type="checkbox" />
                  Remember me
                </label>
                <a href="#forgot" style={styles.forgotLink}>Forgot Password?</a>
              </div>
            )}

            <button type="submit" style={styles.submitBtn}>
              {isSignUp ? 'Register' : 'Login'}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          {logo && (
            <img 
              src={logo} 
              alt="ParentGenius" 
              style={{ height: '24px', filter: 'brightness(0) invert(1)', cursor: 'pointer' }} 
              onClick={() => navigate('/')}
            />
          )}
          <span style={{ height: '14px', width: '1px', backgroundColor: 'rgba(255,255,255,0.4)' }}></span>
          <span style={{ fontSize: '11px', opacity: 0.9 }}>Virtual Class for Zoom</span>
        </div>

        <h4 style={{ fontSize: '14px', fontWeight: '700', margin: '14px 0 0 0' }}>
          Subscribe to get our Newsletter
        </h4>

        <form style={styles.footerForm} onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your Email" 
            style={styles.footerInput} 
          />
          <button type="submit" style={styles.btnSubscribe}>Subscribe</button>
        </form>

        <div style={styles.footerLinks}>
          <span>Careers</span>
          <span>|</span>
          <span>Privacy Policy</span>
          <span>|</span>
          <span>Terms & Conditions</span>
        </div>
        <p style={styles.copyright}>© 2026 ParentGenius</p>
      </footer>
    </div>
  );
}
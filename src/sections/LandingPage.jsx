import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Asset imports matching your exact filenames in src/assets
import logo from "../assets/logo.svg";
import heroFamily from "../assets/Hero_family.png";
import backgroundPic from "../assets/background_pic.png";
import guidedTherapy from "../assets/Guided_therapy.jpg";
import course1 from "../assets/Course_1.png";
import course4 from "../assets/Course_4.jpg";
import coursePriceImg from "../assets/Course_price_image.png";
import testimonialImg from "../assets/Testimonal.jpg";

export default function LandingPage({ 
  isAuthenticated = false,
  user = null,
  onNavigateHome, 
  onLoginClick, 
  onSignUpClick, 
  onCoursesClick 
}) {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(1);

  // Navigation handlers using React Router
  const handleLogin = () => {
    if (onLoginClick) onLoginClick();
    else navigate("/login");
  };

  const handleSignUp = () => {
    if (onSignUpClick) onSignUpClick();
    else navigate("/register");
  };

  const handleCourses = () => {
    if (onCoursesClick) onCoursesClick();
    else navigate("/courses");
  };

  const handleHome = () => {
    if (onNavigateHome) onNavigateHome();
    else navigate("/");
  };

  // Protected route action wrapper
  const handleProtectedClick = (action) => {
    if (!isAuthenticated) {
      handleLogin();
    } else if (action) {
      action();
    }
  };

  // Helper function to extract user initial
  const getUserInitial = (name) => {
    if (!name || name.trim() === "") return "U";
    return name.trim().charAt(0).toUpperCase();
  };

  const colors = {
    primaryBlue: "#3B71F7",
    gradientBlue: "linear-gradient(135deg, #3A73FB 0%, #295AD6 100%)",
    lightBlueBg: "#eef2ff",
    accentGreen: "#39b54a",
    accentOrange: "#f59e0b",
    textDark: "#111827",
    textMuted: "#6b7280",
    borderLight: "#e5e7eb",
  };

  const styles = {
    container: {
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      color: colors.textDark,
      backgroundColor: "#ffffff",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      overflowX: "hidden",
    },
    heroWrapper: {
      position: "relative",
      background: "linear-gradient(110deg, #3b71f7 0%, #2558e0 100%)",
      borderBottomLeftRadius: "50% 8%",
      borderBottomRightRadius: "50% 8%",
      overflow: "hidden",
      paddingBottom: "40px",
    },
    heroBgOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: `url(${backgroundPic})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      opacity: 0.35,
      mixBlendMode: "multiply",
      pointerEvents: "none",
      zIndex: 1,
    },
    /* ALIGNED NAVBAR DESIGN MATCHING DESIGN SPEC */
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 40px",
      position: "relative",
      zIndex: 10,
      maxWidth: "1400px",
      margin: "0 auto",
      width: "100%",
      boxSizing: "border-box",
    },
    logoContainer: {
      display: "flex",
      alignItems: "center",
      cursor: "pointer",
      marginRight: "15px",
    },
    logoImg: {
      height: "28px",
      width: "auto",
      filter: "brightness(0) invert(1)",
    },
    navLinks: {
      display: "flex",
      gap: "22px",
      alignItems: "center",
      flexWrap: "nowrap",
    },
    navLink: {
      color: "#ffffff",
      textDecoration: "none",
      fontWeight: "500",
      fontSize: "13px",
      opacity: "0.95",
      cursor: "pointer",
      whiteSpace: "nowrap",
      transition: "opacity 0.2s ease",
    },
    navButtons: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginLeft: "15px",
    },
    profileBadgeContainer: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      padding: "4px 12px 4px 6px",
      borderRadius: "30px",
      backdropFilter: "blur(6px)",
    },
    btnCircleIcon: {
      backgroundColor: "#4ade80",
      border: "none",
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
      cursor: "pointer",
      fontSize: "14px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
      flexShrink: 0,
    },
    avatarImg: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #ffffff",
    },
    avatarFallback: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      backgroundColor: colors.primaryBlue,
      color: "#ffffff",
      fontWeight: "700",
      fontSize: "13px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "2px solid #ffffff",
    },
    userName: {
      fontSize: "13px",
      fontWeight: "600",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      gap: "4px",
    },
    btnLogin: {
      backgroundColor: "#ffffff",
      color: "#3b71f7",
      border: "none",
      padding: "8px 24px",
      borderRadius: "20px",
      fontWeight: "700",
      fontSize: "13px",
      cursor: "pointer",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      transition: "transform 0.2s ease",
      lineHeight: "1.2",
    },
    btnSignUp: {
      backgroundColor: "rgba(255, 255, 255, 0.28)",
      color: "#ffffff",
      border: "none",
      padding: "8px 20px",
      borderRadius: "20px",
      fontWeight: "600",
      fontSize: "13px",
      cursor: "pointer",
      backdropFilter: "blur(4px)",
      transition: "background-color 0.2s ease",
      lineHeight: "1.2",
      textAlign: "center",
    },
    hero: {
      padding: "40px 60px 20px 60px",
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      alignItems: "center",
      gap: "20px",
      position: "relative",
      zIndex: 5,
    },
    heroContent: {
      zIndex: 2,
    },
    heroTitle: {
      fontSize: "44px",
      fontWeight: "800",
      lineHeight: "1.2",
      marginBottom: "20px",
      color: "#ffffff",
      letterSpacing: "-0.5px",
    },
    heroText: {
      fontSize: "16px",
      lineHeight: "1.6",
      color: "rgba(255, 255, 255, 0.88)",
      marginBottom: "36px",
      maxWidth: "420px",
    },
    heroButtons: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    btnJoinFree: {
      backgroundColor: "rgba(255, 255, 255, 0.25)",
      color: "#ffffff",
      border: "none",
      padding: "14px 36px",
      borderRadius: "30px",
      fontWeight: "600",
      fontSize: "15px",
      cursor: "pointer",
      backdropFilter: "blur(4px)",
    },
    btnWatchHow: {
      background: "none",
      border: "none",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
    },
    playButtonCircle: {
      width: "48px",
      height: "48px",
      backgroundColor: "#ffffff",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: colors.primaryBlue,
      fontSize: "15px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    },
    heroImgContainer: {
      position: "relative",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-end",
      zIndex: 2,
    },
    heroImg: {
      width: "100%",
      maxWidth: "520px",
      height: "auto",
      objectFit: "contain",
      marginBottom: "-20px",
    },
    dot1: {
      position: "absolute",
      top: "22%",
      right: "35%",
      width: "18px",
      height: "18px",
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      borderRadius: "50%",
      zIndex: 3,
    },
    dot2: {
      position: "absolute",
      top: "32%",
      right: "12%",
      width: "24px",
      height: "24px",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      borderRadius: "50%",
      zIndex: 3,
    },
    dot3: {
      position: "absolute",
      bottom: "40%",
      right: "48%",
      width: "14px",
      height: "14px",
      backgroundColor: "rgba(255, 255, 255, 0.6)",
      borderRadius: "50%",
      zIndex: 3,
    },
    dot4: {
      position: "absolute",
      bottom: "35%",
      right: "10%",
      width: "16px",
      height: "16px",
      backgroundColor: "rgba(255, 255, 255, 0.7)",
      borderRadius: "50%",
      zIndex: 3,
    },
    trainingSection: {
      padding: "80px 20px",
      textAlign: "center",
    },
    mainSubtitle: {
      fontSize: "28px",
      fontWeight: "800",
      marginBottom: "16px",
    },
    accentText: {
      color: colors.accentGreen,
    },
    sectionDesc: {
      color: colors.textMuted,
      maxWidth: "600px",
      margin: "0 auto 60px auto",
      fontSize: "14px",
      lineHeight: "1.6",
    },
    trainingGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
      maxWidth: "1100px",
      margin: "0 auto",
    },
    trainingCard: {
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      padding: "40px 24px 30px 24px",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.04)",
      border: "1px solid #f3f4f6",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: "30px",
      cursor: "pointer",
    },
    cardBadge: {
      width: "50px",
      height: "50px",
      borderRadius: "50%",
      position: "absolute",
      top: "-25px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
      fontSize: "20px",
    },
    cardTitle: {
      fontSize: "18px",
      fontWeight: "700",
      marginBottom: "20px",
      marginTop: "10px",
    },
    cardText: {
      fontSize: "13px",
      color: colors.textMuted,
      lineHeight: "1.6",
    },
    featuresContainer: {
      padding: "60px 80px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    rowLayout: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "center",
      gap: "80px",
      marginBottom: "100px",
    },
    badgeHeadline: {
      fontSize: "28px",
      fontWeight: "800",
      lineHeight: "1.3",
      marginBottom: "20px",
    },
    rowText: {
      fontSize: "14px",
      color: colors.textMuted,
      lineHeight: "1.6",
      marginBottom: "24px",
    },
    progressCardMockup: {
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 15px 45px rgba(0,0,0,0.06)",
      border: "1px solid #f3f4f6",
      maxWidth: "360px",
      marginLeft: "auto",
    },
    progressRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    therapistCardMockup: {
      position: "relative",
      maxWidth: "360px",
    },
    therapistImg: {
      width: "100%",
      height: "300px",
      borderRadius: "20px",
      objectFit: "cover",
    },
    expertBadge: {
      position: "absolute",
      bottom: "-15px",
      right: "10px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      padding: "12px 20px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "12px",
      fontWeight: "700",
    },
    communityCardMockup: {
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      boxShadow: "0 15px 45px rgba(0,0,0,0.06)",
      border: "1px solid #f3f4f6",
      maxWidth: "380px",
      padding: "20px",
    },
    coursesSection: {
      backgroundColor: colors.lightBlueBg,
      padding: "80px 80px",
      textAlign: "center",
    },
    productCard: {
      display: "flex",
      gap: "16px",
      alignItems: "center",
      backgroundColor: "#ffffff",
      padding: "16px",
      borderRadius: "12px",
      border: "1px solid #f3f4f6",
      boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
      cursor: "pointer",
    },
    productImg: {
      width: "100px",
      height: "130px",
      borderRadius: "6px",
      objectFit: "cover",
    },
    pricingSection: {
      padding: "80px 20px",
      textAlign: "center",
    },
    pricingGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
      maxWidth: "1050px",
      margin: "40px auto 0 auto",
      alignItems: "stretch",
    },
    priceCard: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      padding: "40px 30px",
      textAlign: "left",
      display: "flex",
      flexDirection: "column",
      transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    },
    priceHeader: {
      fontSize: "14px",
      fontWeight: "700",
      marginBottom: "16px",
    },
    priceAmount: {
      fontSize: "36px",
      fontWeight: "800",
      marginBottom: "24px",
    },
    bulletList: {
      listStyle: "none",
      padding: 0,
      margin: "0 0 40px 0",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },
    bulletItem: {
      fontSize: "13px",
      color: colors.textMuted,
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    bulletCheck: {
      width: "18px",
      height: "18px",
      borderRadius: "50%",
      backgroundColor: "#d1fae5",
      color: colors.accentGreen,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "11px",
      fontWeight: "bold",
    },
    btnPrice: {
      width: "100%",
      padding: "12px 0",
      borderRadius: "10px",
      fontWeight: "700",
      fontSize: "14px",
      cursor: "pointer",
      textAlign: "center",
      marginTop: "auto",
      transition: "all 0.3s ease",
    },
    footer: {
      backgroundColor: colors.primaryBlue,
      color: "#ffffff",
      padding: "60px 80px 30px 80px",
      textAlign: "center",
    },
    footerForm: {
      display: "flex",
      justifyContent: "center",
      gap: "12px",
      maxWidth: "460px",
      margin: "24px auto 40px auto",
    },
    footerInput: {
      flex: 1,
      padding: "12px 24px",
      borderRadius: "25px",
      border: "none",
      outline: "none",
      fontSize: "14px",
      backgroundColor: "rgba(255,255,255,0.15)",
      color: "#ffffff",
    },
    btnFooterSubscribe: {
      backgroundColor: colors.accentGreen,
      color: "#ffffff",
      padding: "12px 28px",
      borderRadius: "25px",
      border: "none",
      fontWeight: "700",
      cursor: "pointer",
    },
  };

  const pricingPlans = [
    {
      id: 0,
      title: "Like a puppy",
      icon: "🌱",
      price: "Free",
      period: "/ FOREVER",
      badge: null,
      bullets: [
        "Components-driven system",
        "Sales-boosting landing pages",
        "Awesome Feather icons pack",
      ],
      buttonText: "Try for free",
    },
    {
      id: 1,
      title: "Individual",
      icon: "👤",
      price: "$24",
      period: "/ MONTH",
      badge: "BEST!",
      bullets: [
        "Components-driven system",
        "Sales-boosting landing pages",
        "Awesome Feather icons pack",
        "Themed into 3 different styles",
        "Will help to learn Figma",
      ],
      buttonText: "Regular license",
    },
    {
      id: 2,
      title: "Corporate",
      icon: "🏢",
      price: "$12",
      period: "/ EDITOR",
      badge: null,
      bullets: [
        "Components-driven system",
        "Sales-boosting landing pages",
        "Awesome Feather icons pack",
        "Themed into 3 different styles",
      ],
      buttonText: "Extended license",
    },
  ];

  return (
    <div style={styles.container}>
      {/* Top Banner Wrapper */}
      <div style={styles.heroWrapper}>
        <div style={styles.heroBgOverlay}></div>

        <div style={styles.dot1}></div>
        <div style={styles.dot2}></div>
        <div style={styles.dot3}></div>
        <div style={styles.dot4}></div>

        {/* 1. Header / Navbar */}
        <header style={styles.header}>
          <div style={styles.logoContainer} onClick={handleHome}>
            {logo && <img src={logo} alt="ParentGenius Logo" style={styles.logoImg} />}
          </div>

          <nav style={styles.navLinks}>
            <span style={styles.navLink} onClick={handleHome}>Home</span>
            <span style={styles.navLink} onClick={() => handleProtectedClick(handleCourses)}>Courses</span>
            <span style={styles.navLink} onClick={() => handleProtectedClick(() => { window.location.hash = "#resources"; })}>Resources</span>
            <span style={styles.navLink} onClick={() => handleProtectedClick(() => { window.location.hash = "#therapy"; })}>Therapy</span>
            <span style={styles.navLink} onClick={() => handleProtectedClick(() => { window.location.hash = "#community"; })}>Community</span>
            <span style={styles.navLink} onClick={() => handleProtectedClick(() => { window.location.hash = "#challenges"; })}>Challenges</span>
          </nav>

          <div style={styles.navButtons}>
            {isAuthenticated ? (
              /* DYNAMIC LOGGED-IN PROFILE BADGE */
              <div style={styles.profileBadgeContainer}>
                <button style={styles.btnCircleIcon}>🎓</button>

                {user?.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user?.name || "User"} 
                    style={styles.avatarImg}
                  />
                ) : (
                  <div style={styles.avatarFallback}>
                    {getUserInitial(user?.name)}
                  </div>
                )}

                <span style={styles.userName}>
                  {user?.name || "User"}
                  <span style={{ fontSize: "10px", marginLeft: "4px" }}>▼</span>
                </span>
              </div>
            ) : (
              /* LOGGED-OUT BUTTONS MATCHING TARGET DESIGN ALIGNMENT */
              <>
                <button style={styles.btnCircleIcon} onClick={handleLogin}>🎓</button>
                <button onClick={handleLogin} style={styles.btnLogin}>
                  Login
                </button>
                <button onClick={handleSignUp} style={styles.btnSignUp}>
                  Sign Up
                </button>
              </>
            )}
          </div>
        </header>

        {/* 2. Hero Section */}
        <section id="home" style={styles.hero}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Even a 10-minute play break can brighten your child's day.
            </h1>
            <p style={styles.heroText}>
              ParentGenius is an interesting platform that will teach you in more an interactive way
            </p>
            <div style={styles.heroButtons}>
              <button style={styles.btnJoinFree} onClick={handleSignUp}>Join for free</button>
              <button style={styles.btnWatchHow} onClick={() => handleProtectedClick()}>
                <div style={styles.playButtonCircle}>▶</div> Watch how it works
              </button>
            </div>
          </div>
          <div style={styles.heroImgContainer}>
            <img src={heroFamily} alt="Parent and child having fun" style={styles.heroImg} />
          </div>
        </section>
      </div>

      {/* 3. Training Center */}
      <section style={styles.trainingSection}>
        <h2 style={styles.mainSubtitle}>
          All-In-One <span style={styles.accentText}>Training Center</span>
        </h2>
        <p style={styles.sectionDesc}>
          ParentGenius is a powerful online platform that brings together all the essential tools to run a successful training center for children and parents.
        </p>

        <div style={styles.trainingGrid}>
          <div style={styles.trainingCard} onClick={() => handleProtectedClick()}>
            <div style={{ ...styles.cardBadge, backgroundColor: colors.accentGreen }}>📄</div>
            <h3 style={{ ...styles.cardTitle, color: colors.accentGreen }}>Parent Training</h3>
            <p style={styles.cardText}>
              Guiding parents with the skills, tools, and confidence they need to support their child's growth and development.
            </p>
          </div>

          <div style={styles.trainingCard} onClick={() => handleProtectedClick()}>
            <div style={{ ...styles.cardBadge, backgroundColor: colors.primaryBlue }}>📅</div>
            <h3 style={{ ...styles.cardTitle, color: "#1e3a8a" }}>Child Training</h3>
            <p style={styles.cardText}>
              Empowering children with essential skills, confidence, and guidance to learn, grow, and succeed in every stage of life.
            </p>
          </div>

          <div style={styles.trainingCard} onClick={() => handleProtectedClick()}>
            <div style={{ ...styles.cardBadge, backgroundColor: "#3b82f6" }}>👥</div>
            <h3 style={{ ...styles.cardTitle, color: "#1d4ed8" }}>Guided Tutorials</h3>
            <p style={styles.cardText}>
              Easy-to-follow tutorials designed to simplify learning for both parents and children, making every step clear and practical.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Features Section */}
      <section style={styles.featuresContainer}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "800" }}>
            Our <span style={{ color: colors.primaryBlue }}>Features</span>
          </h2>
          <p style={{ color: colors.textMuted, fontSize: "14px", marginTop: "10px" }}>
            This very extraordinary feature can make learning activities more efficient.
          </p>
        </div>

        {/* Feature 1 */}
        <div style={styles.rowLayout}>
          <div>
            <h3 style={styles.badgeHeadline}>
              <span style={{ color: colors.primaryBlue }}>Guided Progress Path</span> For Parents and Children
            </h3>
            <p style={styles.rowText}>
              Track and support every stage of your child's learning journey with clear guidance for parents and structured training for children.
            </p>
          </div>
          <div>
            <div style={styles.progressCardMockup}>
              <p style={{ fontSize: "11px", color: colors.textMuted, margin: "0 0 6px 0" }}>3 APRIL, 2026</p>
              <h4 style={{ fontSize: "18px", fontWeight: "800", margin: "0 0 16px 0" }}>30-Day Challenges</h4>
              <div style={styles.progressRow}>
                <button onClick={() => handleProtectedClick()} style={{ backgroundColor: colors.accentGreen, color: "#ffffff", padding: "8px 16px", borderRadius: "20px", border: "none", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>
                  Continue Challenge
                </button>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "50px", height: "50px", borderRadius: "50%", border: `4px solid ${colors.accentGreen}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: "bold" }}>65%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Guided Therapy */}
        <div id="therapy" style={styles.rowLayout}>
          <div style={styles.therapistCardMockup}>
            <img src={guidedTherapy} alt="Therapist Session" style={styles.therapistImg} />
            <div style={styles.expertBadge}>
              <span style={{ color: colors.accentGreen, fontSize: "18px" }}>🚀</span>
              <div>
                <p style={{ margin: 0, fontWeight: "800" }}>Expert Therapist</p>
                <p style={{ margin: 0, fontSize: "10px", color: colors.textMuted }}>Guidance</p>
              </div>
            </div>
          </div>
          <div>
            <h3 style={styles.badgeHeadline}>
              Guided <span style={{ color: colors.primaryBlue }}>Therapy Sessions</span>
            </h3>
            <p style={styles.rowText}>
              Professional therapy sessions designed to support children's emotional well-being and provide parents with guidance to nurture growth at home.
            </p>
          </div>
        </div>

        {/* Feature 3: Community */}
        <div id="community" style={styles.rowLayout}>
          <div>
            <h3 style={styles.badgeHeadline}>
              <span style={{ color: colors.primaryBlue }}>Community Support Solutions</span> For Every Problem
            </h3>
            <p style={styles.rowText}>
              Creating a supportive community where parents, children, and trainers can share experiences, find solutions, and grow together.
            </p>
          </div>
          <div>
            <div style={styles.communityCardMockup}>
              <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: colors.primaryBlue }}></div>
                <div>
                  <h5 style={{ margin: 0, fontSize: "13px" }}>CatLover92 • 22 Jul</h5>
                  <p style={{ margin: 0, fontSize: "11px", color: colors.accentOrange }}>★★★★★ (30)</p>
                </div>
              </div>
              <p style={{ fontSize: "12px", color: colors.textMuted, margin: 0, lineHeight: "1.5" }}>
                "KaiB was amazing with our children! This was our first time using a coaching session, and we were completely supported. Highly recommended!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Top Courses Banner */}
      <section id="courses" style={styles.coursesSection}>
        <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#1e3a8a" }}>
          Comprehensive <span style={{ color: colors.primaryBlue }}>Parent & Child Courses</span>
        </h2>
        <p style={{ color: colors.textMuted, fontSize: "14px", margin: "12px auto 40px auto", maxWidth: "600px" }}>
          Access curriculum-backed resources and curated topics specifically created for interactive learning.
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", maxWidth: "1000px", margin: "0 auto" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700" }}>Courses For You</h3>
          <span 
            onClick={() => handleProtectedClick(handleCourses)} 
            style={{ color: colors.primaryBlue, fontWeight: "600", cursor: "pointer", fontSize: "14px" }}
          >
            See all
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px", maxWidth: "1000px", margin: "24px auto 0 auto" }}>
          {[
            { title: "Interactive Learning Schedule", img: course1 },
            { title: "Parenting Mindset & Growth", img: course4 },
            { title: "Child Development Milestones", img: course1 },
            { title: "Behavioral Guidance Sessions", img: course4 },
          ].map((course, idx) => (
            <div key={idx} onClick={() => handleProtectedClick(handleCourses)} style={{ backgroundColor: "#ffffff", borderRadius: "12px", overflow: "hidden", textAlign: "left", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", cursor: "pointer" }}>
              <img src={course.img} alt={course.title} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
              <div style={{ padding: "20px" }}>
                <h4 style={{ margin: "0 0 10px 0", fontSize: "15px" }}>{course.title}</h4>
                <p style={{ fontSize: "12px", color: colors.textMuted }}>Explore custom activity strategies that enhance milestone development.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5b. Detailed Books/Courses Grid Section */}
      <section id="resources" style={{ padding: "60px 80px", maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#111827", marginBottom: "40px" }}>
          Comprehensive <span style={{ color: colors.primaryBlue }}>Parent & Child Courses</span>
        </h2>

        {/* 9 Item Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "20px" }}>
          {[...Array(9)].map((_, i) => (
            <div key={i} style={styles.productCard} onClick={() => handleProtectedClick(handleCourses)}>
              <img src={coursePriceImg} alt="Course Cover" style={styles.productImg} />
              <div style={{ textAlign: "left", flex: 1 }}>
                <h4 style={{ fontSize: "14px", fontWeight: "700", margin: "0 0 6px 0" }}>The Time Has Come</h4>
                <p style={{ fontSize: "11px", color: colors.textMuted, margin: "0 0 10px 0" }}>Lindbergh's Pharmacy in Athens, Georgia, Institution...</p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "800", color: colors.primaryBlue }}>$ 27.89</span>
                  <span style={{ fontSize: "11px", color: "#9ca3af", textDecoration: "line-through" }}>$ 30.89</span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); handleProtectedClick(); }} style={{ backgroundColor: colors.accentGreen, color: "#ffffff", border: "none", padding: "6px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "600", cursor: "pointer" }}>
                  🛒 Add to basket
                </button>
              </div>
            </div>
          ))}
        </div>

        <span onClick={() => handleProtectedClick(handleCourses)} style={{ color: colors.primaryBlue, fontWeight: "600", cursor: "pointer", fontSize: "14px", display: "inline-block", marginBottom: "60px" }}>See all</span>

        {/* 6 Item Grid: Software Solutions */}
        <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#111827", marginBottom: "40px" }}>
          Comprehensive <span style={{ color: colors.primaryBlue }}>Parent & Child Software Solutions</span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "40px" }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={styles.productCard} onClick={() => handleProtectedClick(handleCourses)}>
              <img src={coursePriceImg} alt="Course Cover" style={styles.productImg} />
              <div style={{ textAlign: "left", flex: 1 }}>
                <h4 style={{ fontSize: "14px", fontWeight: "700", margin: "0 0 6px 0" }}>The Time Has Come</h4>
                <p style={{ fontSize: "11px", color: colors.textMuted, margin: "0 0 10px 0" }}>Lindbergh's Pharmacy in Athens, Georgia, Institution...</p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "800", color: colors.primaryBlue }}>$ 27.89</span>
                  <span style={{ fontSize: "11px", color: "#9ca3af", textDecoration: "line-through" }}>$ 30.89</span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); handleProtectedClick(); }} style={{ backgroundColor: colors.accentGreen, color: "#ffffff", border: "none", padding: "6px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "600", cursor: "pointer" }}>
                  🛒 Add to basket
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Pricing Section */}
      <section style={styles.pricingSection}>
        <h2 style={{ fontSize: "28px", fontWeight: "800" }}>
          Pricing <span style={{ color: colors.primaryBlue }}>And Subscription</span>
        </h2>

        <div style={styles.pricingGrid}>
          {pricingPlans.map((plan) => {
            const isHovered = hoveredCard === plan.id;

            return (
              <div
                key={plan.id}
                onMouseEnter={() => setHoveredCard(plan.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  ...styles.priceCard,
                  border: isHovered
                    ? `2px solid ${colors.primaryBlue}`
                    : `1px solid ${colors.borderLight}`,
                  transform: isHovered
                    ? "translateY(-12px) scale(1.03)"
                    : "translateY(0) scale(1)",
                  boxShadow: isHovered
                    ? "0 20px 40px -5px rgba(59, 113, 247, 0.22), 0 10px 20px -5px rgba(0, 0, 0, 0.05)"
                    : "0 4px 12px rgba(0, 0, 0, 0.03)",
                  zIndex: isHovered ? 10 : 1,
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span
                    style={{
                      ...styles.priceHeader,
                      color: isHovered ? colors.primaryBlue : colors.textDark,
                    }}
                  >
                    {plan.icon && `${plan.icon} `}{plan.title}
                  </span>
                  {plan.badge && (
                    <span
                      style={{
                        backgroundColor: "#e0f2fe",
                        color: colors.primaryBlue,
                        fontSize: "10px",
                        fontWeight: "700",
                        padding: "4px 8px",
                        borderRadius: "10px",
                      }}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 style={styles.priceAmount}>
                  {plan.price}{" "}
                  <span style={{ fontSize: "12px", color: colors.textMuted }}>
                    {plan.period}
                  </span>
                </h3>

                <ul style={styles.bulletList}>
                  {plan.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} style={styles.bulletItem}>
                      <span style={styles.bulletCheck}>✓</span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleSignUp}
                  style={{
                    ...styles.btnPrice,
                    backgroundColor: isHovered ? colors.primaryBlue : "transparent",
                    color: isHovered ? "#ffffff" : colors.primaryBlue,
                    border: `1px solid ${colors.primaryBlue}`,
                  }}
                >
                  {plan.buttonText}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6b. Testimonial Section */}
      <section style={{ padding: "80px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          <div style={{ textAlign: "left" }}>
            <span style={{ fontSize: "12px", fontWeight: "700", color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>
              ——— TESTIMONIAL
            </span>
            <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#1e293b", margin: "16px 0" }}>
              What They Say?
            </h2>
            <p style={{ fontSize: "14px", color: colors.textMuted, lineHeight: "1.7", marginBottom: "16px" }}>
              TOTC has got more than 100k positive ratings from our users around the world.
            </p>
            <p style={{ fontSize: "14px", color: colors.textMuted, lineHeight: "1.7", marginBottom: "16px" }}>
              Some of the students and teachers were greatly helped by the Skilline.
            </p>
            <p style={{ fontSize: "14px", color: colors.textMuted, lineHeight: "1.7", marginBottom: "32px" }}>
              Are you too? Please give your assessment
            </p>
            <button onClick={() => handleProtectedClick()} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 24px", borderRadius: "30px", border: `1px solid ${colors.primaryBlue}`, backgroundColor: "transparent", color: colors.primaryBlue, fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>
              Write your assessment <span style={{ fontSize: "16px" }}>→</span>
            </button>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "relative", width: "100%", maxWidth: "380px", height: "400px", backgroundColor: "#bae6fd", borderRadius: "24px", overflow: "hidden", margin: "0 auto" }}>
              <img src={testimonialImg} alt="Testimonial User" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              
              <button style={{ position: "absolute", right: "-15px", top: "50%", transform: "translateY(-50%)", width: "44px", height: "44px", borderRadius: "50%", backgroundColor: "#ffffff", border: "none", boxShadow: "0 6px 20px rgba(0,0,0,0.15)", cursor: "pointer", display: "flex", alignItems: "center", justifyCenter: "center", color: colors.primaryBlue, fontSize: "18px" }}>
                ›
              </button>
            </div>

            {/* Testimonial Quote Overlay */}
            <div style={{ position: "absolute", bottom: "-30px", left: "20px", right: "20px", backgroundColor: "#ffffff", borderRadius: "16px", padding: "20px 24px", boxShadow: "0 15px 35px rgba(0,0,0,0.08)", borderLeft: `6px solid ${colors.primaryBlue}` }}>
              <p style={{ fontSize: "12px", color: colors.textMuted, lineHeight: "1.6", margin: "0 0 16px 0", textAlign: "left" }}>
                "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. TOTC is exactly what our business has been lacking."
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: "700", fontSize: "13px", color: "#1e293b" }}>Gloria Rose</span>
                <div style={{ textAlign: "right" }}>
                  <span style={{ color: colors.accentOrange, fontSize: "12px" }}>★★★★★</span>
                  <p style={{ margin: 0, fontSize: "10px", color: colors.textMuted }}>12 reviews at Yelp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer style={styles.footer}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "10px" }}>
          {logo && (
            <img 
              src={logo} 
              alt="ParentGenius Logo" 
              style={{ height: "36px", width: "auto", filter: "brightness(0) invert(1)", cursor: "pointer" }} 
              onClick={handleHome}
            />
          )}
        </div>
        <p style={{ fontSize: "13px", opacity: "0.8", margin: 0 }}>Virtual Class for Zoom</p>
        
        <h4 style={{ fontSize: "20px", fontWeight: "700", marginTop: "30px" }}>Subscribe to get our Newsletter</h4>
        
        <form style={styles.footerForm} onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your Email" 
            style={styles.footerInput} 
          />
          <button type="submit" style={styles.btnFooterSubscribe}>Subscribe</button>
        </form>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: "20px", display: "flex", justifyContent: "space-between", fontSize: "12px", opacity: "0.8" }}>
          <div>Careers | Privacy Policy | Terms & Conditions</div>
          <div>© 2026 ParentGenius</div>
        </div>
      </footer>
    </div>
  );
}
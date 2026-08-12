import { useNavigate } from 'react-router-dom';
import React, { useState } from "react";
import logo from "../assets/logo.svg"; // Adjust path if logo is elsewhere

export default function ParentingGoalsFlow({ onFinish, onNavigateHome }) {
  const [step, setStep] = useState(1);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    fullName: "Debborah Wilson",
    email: "alex@gmail.com",
    phoneNumber: "3000000",
    countryTimeZone: "cityetc/xyx",
    numberOfChildren: 2,
    childrenAges: { 0: 17, 1: 19 },
    parentRole: "Married/Partnered",
    otherRoleText: "",
    improvements: ["Handling tantrums/meltdowns", "Teen attitude/respect"],
    topValues: ["Kindness", "Responsibility"],
    biggestStruggles: ["Defiance/disrespect", "No cooperation with chores/schoolwork"],
    confidenceScale: 4,
    openToTipsEmail: "No",
    currentNeeds: ["Learn more Parenting tools"],
  });

  // UI Colors
  const colors = {
    primaryBlue: "#3B71F7",
    lightBlueBg: "#EFF6FF",
    selectedGreen: "#4ADE80",
    selectedGreenBg: "#22C55E",
    borderGray: "#E5E7EB",
    textDark: "#1F2937",
    textMuted: "#6B7280",
  };

  // Helper for multi-select options
  const toggleArrayOption = (field, option) => {
    setFormData((prev) => {
      const currentList = prev[field] || [];
      if (currentList.includes(option)) {
        return { ...prev, [field]: currentList.filter((item) => item !== option) };
      } else {
        return { ...prev, [field]: [...currentList, option] };
      }
    });
  };

  const handleNext = () => {
    if (step < 9) {
      setStep((prev) => prev + 1);
    } else {
      // Step 9 final submit -> Show Pop-ups
      setShowNotificationModal(true);
    }
  };

  const handleAllowNotifications = () => {
    setShowNotificationModal(false);
    setShowRatingModal(true);
  };

  const handleFinishAll = () => {
  setShowRatingModal(false);
  if (onFinish) onFinish();
  navigate('/'); // Uses the already declared navigate variable
};
  return (
    <div style={styles.container}>
      {/* 1. TOP HEADER */}
      <header style={styles.header}>
        <div style={styles.logoContainer} onClick={onNavigateHome}>
          {logo ? (
            <img src={logo} alt="ParentGenius Logo" style={styles.logoImg} />
          ) : (
            <span style={styles.logoFallback}>ParentGenius</span>
          )}
        </div>
      </header>

      {/* 2. PROGRESS BAR (3 Segments) */}
      <div style={styles.progressContainer}>
        <div
          style={{
            ...styles.progressBar,
            backgroundColor: step >= 1 ? colors.selectedGreen : "#E5E7EB",
          }}
        />
        <div
          style={{
            ...styles.progressBar,
            backgroundColor: step >= 4 ? colors.selectedGreen : "#E5E7EB",
          }}
        />
        <div
          style={{
            ...styles.progressBar,
            backgroundColor: step >= 7 ? colors.selectedGreen : "#E5E7EB",
          }}
        />
      </div>

      {/* 3. STEP CONTENT */}
      <main style={styles.mainContent}>
        {/* STEP 1: Profile Setup */}
        {step === 1 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>Profile Setup</h2>
            <div style={styles.avatarWrapper}>
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
                alt="Profile"
                style={styles.avatarImg}
              />
              <span style={styles.avatarBadge}>✓</span>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                style={styles.inputField}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={styles.inputField}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Phone Number</label>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={styles.flagIcon}>🇬🇧</span>
                <input
                  type="text"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  style={styles.inputField}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Country & Time Zone</label>
              <select
                value={formData.countryTimeZone}
                onChange={(e) => setFormData({ ...formData, countryTimeZone: e.target.value })}
                style={styles.inputField}
              >
                <option value="cityetc/xyx">cityetc/xyx</option>
                <option value="US/Eastern">US / Eastern</option>
                <option value="Europe/London">Europe / London</option>
              </select>
            </div>
          </div>
        )}

        {/* STEP 2: How many children */}
        {step === 2 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>How many children do you have?</h2>
            <img
              src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=500&q=80"
              alt="Children"
              style={styles.bannerImg}
            />
            <div style={{ ...styles.inputGroup, marginTop: "24px" }}>
              <label style={styles.inputLabel}>Number of Children</label>
              <input
                type="number"
                value={formData.numberOfChildren}
                onChange={(e) =>
                  setFormData({ ...formData, numberOfChildren: parseInt(e.target.value) || 0 })
                }
                style={styles.inputField}
              />
            </div>
          </div>
        )}

        {/* STEP 3: List the ages of your children */}
        {step === 3 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>List the ages of your children</h2>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", margin: "20px 0" }}>
              {[...Array(formData.numberOfChildren || 1)].map((_, idx) => (
                <div key={idx} style={{ textAlign: "center" }}>
                  <label style={styles.inputLabel}>Child {idx + 1}</label>
                  <input
                    type="number"
                    value={formData.childrenAges[idx] || 17}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        childrenAges: {
                          ...formData.childrenAges,
                          [idx]: parseInt(e.target.value) || 0,
                        },
                      })
                    }
                    style={{ ...styles.inputField, width: "100px", textAlign: "center" }}
                  />
                </div>
              ))}
            </div>

            {/* Age Picker Wheel UI Mock */}
            <div style={styles.agePickerWheel}>
              <div style={{ opacity: 0.3 }}>17</div>
              <div style={{ fontSize: "20px", fontWeight: "600", opacity: 0.6 }}>18</div>
              <div style={styles.activeAgeHighlight}>19</div>
              <div style={{ fontSize: "20px", fontWeight: "600", opacity: 0.6 }}>20</div>
              <div style={{ opacity: 0.3 }}>21</div>
            </div>
          </div>
        )}

        {/* STEP 4: Are you a */}
        {step === 4 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>Are you a:</h2>
            <div style={styles.optionsList}>
              {[
                "Single Parent",
                "Married/Partnered",
                "Co-Parenting (divorced/separated)",
                "Guardian/Grandparent",
                "Other",
              ].map((role) => {
                const isSelected = formData.parentRole === role;
                return (
                  <div
                    key={role}
                    onClick={() => setFormData({ ...formData, parentRole: role })}
                    style={{
                      ...styles.optionCard,
                      backgroundColor: isSelected ? colors.selectedGreenBg : "#ffffff",
                      color: isSelected ? "#ffffff" : colors.textDark,
                    }}
                  >
                    <span>{role}</span>
                    <input type="checkbox" checked={isSelected} readOnly />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: What would you most like to improve over the next 30 days? */}
        {step === 5 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>What would you most like to improve over the next 30 days?</h2>
            <div style={styles.optionsList}>
              {[
                "Family communication",
                "Handling tantrums/meltdowns",
                "Co-Parenting (divorced/separated)",
                "Screen time control",
                "Discipline consistency",
                "Teen attitude/respect",
                "Sibling rivalry",
                "Building character/responsibility",
                "Sleep routines",
                "Homework focus",
                "Confidence/self-esteem",
                "Other",
              ].map((opt) => {
                const isSelected = formData.improvements.includes(opt);
                return (
                  <div
                    key={opt}
                    onClick={() => toggleArrayOption("improvements", opt)}
                    style={{
                      ...styles.optionCard,
                      backgroundColor: isSelected ? colors.selectedGreenBg : "#ffffff",
                      color: isSelected ? "#ffffff" : colors.textDark,
                    }}
                  >
                    <span>{opt}</span>
                    <input type="checkbox" checked={isSelected} readOnly />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 6: Top 3 values */}
        {step === 6 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>What are your top 3 values you want your children to learn?</h2>
            <div style={styles.optionsList}>
              {[
                "Respect",
                "Kindness",
                "Integrity",
                "Discipline",
                "Emotional control",
                "Responsibility",
                "Gratitude",
                "Self-worth",
                "Faith/Spirituality",
                "Other",
              ].map((val) => {
                const isSelected = formData.topValues.includes(val);
                return (
                  <div
                    key={val}
                    onClick={() => toggleArrayOption("topValues", val)}
                    style={{
                      ...styles.optionCard,
                      backgroundColor: isSelected ? colors.selectedGreenBg : "#ffffff",
                      color: isSelected ? "#ffffff" : colors.textDark,
                    }}
                  >
                    <span>{val}</span>
                    <input type="checkbox" checked={isSelected} readOnly />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 7: Biggest struggles */}
        {step === 7 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>What are your biggest struggles right now?</h2>
            <div style={styles.optionsList}>
              {[
                "Emotional outbursts",
                "Defiance/disrespect",
                "Lack of routines",
                "Social media issues",
                "My partner and I are not on the same page",
                "No cooperation with chores/schoolwork",
                "I feel overwhelmed and unsure of what to do",
                "Other",
              ].map((st) => {
                const isSelected = formData.biggestStruggles.includes(st);
                return (
                  <div
                    key={st}
                    onClick={() => toggleArrayOption("biggestStruggles", st)}
                    style={{
                      ...styles.optionCard,
                      backgroundColor: isSelected ? colors.selectedGreenBg : "#ffffff",
                      color: isSelected ? "#ffffff" : colors.textDark,
                    }}
                  >
                    <span>{st}</span>
                    <input type="checkbox" checked={isSelected} readOnly />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 8: Confidence Scale */}
        {step === 8 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>How confident do you feel in your parenting skills today?</h2>
            <div style={{ margin: "40px 0", textAlign: "center" }}>
              <div style={styles.scaleBar}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <div
                    key={num}
                    onClick={() => setFormData({ ...formData, confidenceScale: num })}
                    style={{
                      ...styles.scaleSegment,
                      backgroundColor:
                        formData.confidenceScale >= num ? colors.selectedGreenBg : "#D1D5DB",
                    }}
                  >
                    {formData.confidenceScale === num && <span style={styles.scaleSlider}>»</span>}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: "20px", fontWeight: "700", color: colors.textDark }}>
                Scale {formData.confidenceScale}
              </p>
            </div>
          </div>
        )}

        {/* STEP 9: Current Needs & Submit */}
        {step === 9 && (
          <div style={styles.stepWrapper}>
            <h2 style={styles.stepTitle}>Tell us about your current needs</h2>
            <div style={styles.optionsList}>
              {[
                "Need to tune-up my parenting skills",
                "Learn more Parenting tools",
                "Lack of routines",
                "Just need help with one issue",
                "Need to know whats working with other parents",
                "Need more Resources",
                "Need Marriage help",
                "Need a professional therapist",
              ].map((need) => {
                const isSelected = formData.currentNeeds.includes(need);
                return (
                  <div
                    key={need}
                    onClick={() => toggleArrayOption("currentNeeds", need)}
                    style={{
                      ...styles.optionCard,
                      backgroundColor: isSelected ? colors.selectedGreenBg : "#ffffff",
                      color: isSelected ? "#ffffff" : colors.textDark,
                    }}
                  >
                    <span>{need}</span>
                    <input type="checkbox" checked={isSelected} readOnly />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Action Button */}
        <div style={{ textAlign: "center", marginTop: "32px" }}>
          <button style={styles.btnPrimary} onClick={handleNext}>
            {step === 9 ? "Let's Get To Work" : "Save & Next"}
          </button>
        </div>
      </main>

      {/* 4. FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>ParentGenius</div>
        <p style={{ fontSize: "12px", opacity: 0.8, margin: "4px 0 16px 0" }}>
          Virtual Class for Zoom
        </p>

        <h4 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "12px" }}>
          Subscribe to get our Newsletter
        </h4>
        <div style={styles.newsletterBox}>
          <input type="email" placeholder="Your Email" style={styles.newsletterInput} />
          <button style={styles.newsletterBtn}>Subscribe</button>
        </div>

        <div style={styles.footerLinks}>
          <span>Careers</span> | <span>Privacy Policy</span> | <span>Terms & Conditions</span>
        </div>
        <p style={{ fontSize: "11px", opacity: 0.6, marginTop: "8px" }}>© 2026 ParentGenius</p>
      </footer>

      {/* 5. POP-UP MODALS */}

      {/* Modal 1: Notifications */}
      {showNotificationModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>ParentGenius</div>
            <div style={{ padding: "30px 20px", textAlign: "center" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "16px" }}>
                Turn On Notifications
              </h3>
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>🔔</div>
              <p style={{ fontSize: "12px", color: colors.textMuted, lineHeight: "1.5" }}>
                Turn on notifications to get daily tips, reminders, and updates tailored just for you.
              </p>
              <button onClick={handleAllowNotifications} style={styles.modalBtnBlue}>
                Allow
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Rate Us */}
      {showRatingModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>ParentGenius</div>
            <div style={{ padding: "30px 20px", textAlign: "center" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "4px" }}>Rate Us</h3>
              <p style={{ fontSize: "12px", color: colors.textMuted, marginBottom: "16px" }}>
                Rate our app.
              </p>
              <div style={{ fontSize: "24px", color: "#F59E0B", marginBottom: "24px" }}>
                ★ ★ ★ ★ <span style={{ color: "#D1D5DB" }}>★</span>
              </div>
              <button onClick={handleFinishAll} style={styles.modalBtnBlue}>
                I will do Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Inline Styles Object
const styles = {
  container: {
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    padding: "20px 40px",
    display: "flex",
    alignItems: "center",
  },
  logoContainer: {
    cursor: "pointer",
  },
  logoImg: {
    height: "28px",
  },
  logoFallback: {
    fontSize: "20px",
    fontWeight: "800",
    color: "#3B71F7",
  },
  progressContainer: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    maxWidth: "500px",
    margin: "10px auto 30px auto",
    width: "90%",
  },
  progressBar: {
    flex: 1,
    height: "4px",
    borderRadius: "2px",
    transition: "background-color 0.3s ease",
  },
  mainContent: {
    flex: 1,
    maxWidth: "480px",
    margin: "0 auto",
    width: "90%",
    paddingBottom: "60px",
  },
  stepWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  stepTitle: {
    fontSize: "20px",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "24px",
    color: "#111827",
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: "20px",
  },
  avatarImg: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  avatarBadge: {
    position: "absolute",
    bottom: "2px",
    right: "2px",
    backgroundColor: "#22C55E",
    color: "#ffffff",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    fontSize: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  inputGroup: {
    width: "100%",
    marginBottom: "16px",
  },
  inputLabel: {
    fontSize: "11px",
    color: "#6B7280",
    marginBottom: "4px",
    display: "block",
  },
  inputField: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #3B71F7",
    outline: "none",
    fontSize: "13px",
    boxSizing: "border-box",
  },
  flagIcon: {
    padding: "8px 12px",
    border: "1px solid #3B71F7",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
  },
  bannerImg: {
    width: "100%",
    borderRadius: "16px",
    height: "160px",
    objectFit: "cover",
  },
  agePickerWheel: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    color: "#111827",
    margin: "20px 0",
  },
  activeAgeHighlight: {
    backgroundColor: "#22C55E",
    color: "#ffffff",
    fontWeight: "800",
    fontSize: "26px",
    padding: "6px 20px",
    borderRadius: "12px",
  },
  optionsList: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  optionCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid #E5E7EB",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
    boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
    transition: "all 0.2s ease",
  },
  scaleBar: {
    display: "flex",
    width: "280px",
    height: "36px",
    borderRadius: "10px",
    overflow: "hidden",
    margin: "0 auto",
  },
  scaleSegment: {
    flex: 1,
    borderRight: "1px solid #ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
  scaleSlider: {
    backgroundColor: "#3B71F7",
    color: "#ffffff",
    borderRadius: "6px",
    padding: "4px 8px",
    fontSize: "12px",
  },
  btnPrimary: {
    backgroundColor: "#3B71F7",
    color: "#ffffff",
    border: "none",
    padding: "12px 40px",
    borderRadius: "20px",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(59, 113, 247, 0.3)",
  },
  footer: {
    backgroundColor: "#3B71F7",
    color: "#ffffff",
    padding: "40px 20px 20px 20px",
    textAlign: "center",
    marginTop: "auto",
  },
  footerLogo: {
    fontSize: "20px",
    fontWeight: "800",
  },
  newsletterBox: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    maxWidth: "340px",
    margin: "0 auto 20px auto",
  },
  newsletterInput: {
    flex: 1,
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    outline: "none",
    fontSize: "12px",
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#ffffff",
  },
  newsletterBtn: {
    backgroundColor: "#4ADE80",
    color: "#ffffff",
    border: "none",
    padding: "8px 18px",
    borderRadius: "20px",
    fontWeight: "600",
    fontSize: "12px",
    cursor: "pointer",
  },
  footerLinks: {
    fontSize: "11px",
    opacity: 0.8,
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modalCard: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    width: "320px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
  modalHeader: {
    backgroundColor: "#3B71F7",
    color: "#ffffff",
    padding: "12px",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "14px",
  },
  modalBtnBlue: {
    backgroundColor: "#3B71F7",
    color: "#ffffff",
    border: "none",
    padding: "10px 0",
    width: "100%",
    borderRadius: "20px",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    marginTop: "16px",
  },
};
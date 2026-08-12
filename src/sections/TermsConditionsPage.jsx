import React from 'react';
import { useApp } from '../context/AppContext';
import challengesBg from '../assets/Challenges_background.jpg';

export default function TermsConditionsPage() {
  const appContext = useApp() || {};

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      
      {/* HERO BANNER WITH BACKGROUND IMAGE */}
      <div style={{ 
        position: 'relative', 
        padding: '50px 20px 40px 20px', 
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
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '850px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>Terms & Conditions</h2>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px', textAlign: 'left', flex: 1, color: colors.textDark }}>
        <h3 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 8px 0', color: colors.textDark }}>Condition & Attending</h3>
        <p style={{ fontSize: '12px', color: colors.textMuted, margin: '0 0 24px 0' }}>Effective Date: July 30, 2025</p>

        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          Welcome to ParentGenius. These Terms & Conditions (“Terms”) govern your use of the ParentGenius app, website, and any associated services (“Services”). By using ParentGenius, you agree to these Terms. If you do not agree, do not use our Services.
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>1. Use of the Services</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.5', color: colors.textDark, margin: '0 0 10px 0' }}>
          You must be at least 18 years old to use ParentGenius. By creating an account, you agree to:
        </p>
        <ul style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textMuted, margin: '0 0 16px 0', paddingLeft: '20px' }}>
          <li>Use the app only for personal, non-commercial purposes</li>
          <li>Provide accurate account information</li>
          <li>Not misuse, copy, or redistribute any content or tools</li>
          <li>Keep your login credentials secure</li>
        </ul>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>2. Subscription & Payment</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.5', color: colors.textDark, margin: '0 0 6px 0' }}>ParentGenius offers a free trial followed by a paid subscription. Details:</p>
        <ul style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textMuted, margin: '0 0 16px 0', paddingLeft: '20px' }}>
          <li>Subscriptions auto-renew monthly unless canceled</li>
          <li>You may cancel anytime from within your account</li>
          <li>All payments are processed securely via third-party platforms (e.g., Stripe, Apple, Google)</li>
        </ul>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>3. Intellectual Property</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          All content within the app—including courses, guides, designs, and trademarks—is the property of ParentGenius or its licensors. You may not reproduce or distribute any material without written permission.
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>4. User-Generated Content</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          You may contribute tips, stories, or suggestions to the community. By doing so, you grant ParentGenius a license to use that content within the app. We reserve the right to remove inappropriate or harmful content.
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>5. Health & Medical Disclaimer</h4>
        <ul style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textMuted, margin: '0 0 16px 0', paddingLeft: '20px' }}>
          <li>All information, tips, and resources provided by ParentGenius are for educational and informational purposes only.</li>
          <li>We are not medical professionals.</li>
          <li>You should always consult with a licensed therapist, counselor, or healthcare provider before implementing any parenting strategies, particularly if your child has specific needs or behavioral challenges.</li>
          <li>Use of this app does not create a client-therapist relationship.</li>
        </ul>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>6. Release of Liability</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.5', color: colors.textDark, margin: '0 0 6px 0' }}>By using ParentGenius, you agree that:</p>
        <ul style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textMuted, margin: '0 0 16px 0', paddingLeft: '20px' }}>
          <li>You are solely responsible for decisions you make as a parent or caregiver</li>
          <li>ParentGenius is not liable for any emotional, behavioral, social, physical, or psychological issues that may arise in connection with your parenting or your child’s development</li>
          <li>ParentGenius, its creators, employees, affiliates, or contributors are not responsible for any direct, indirect, incidental, or consequential damages related to your use of the Services</li>
          <li>Use of the app is at your own risk.</li>
          <li>You acknowledge that parenting outcomes are influenced by many factors beyond the scope of this platform.</li>
        </ul>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>7. Modifications to Services or Terms</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          We may update or modify the app, features, or these Terms at any time. We will notify users of significant changes via email or app notification. Continued use of the app after changes constitutes your acceptance of the new Terms.
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>8. Termination</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          We reserve the right to suspend or terminate your account at any time for violation of these Terms or misuse of the platform.
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>9. Governing Law</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 16px 0' }}>
          These Terms are governed by the laws of the State of [Insert State/Country], without regard to conflict of laws. Any disputes shall be handled in the appropriate courts of that jurisdiction.
        </p>

        <h4 style={{ fontSize: '14px', fontWeight: '800', margin: '20px 0 6px 0', color: colors.textDark }}>10. Contact</h4>
        <p style={{ fontSize: '12px', lineHeight: '1.6', color: colors.textDark, margin: '0 0 20px 0' }}>
          For any questions about these Terms or to request account cancellation:<br/>
          <strong>ParentGenius Support</strong><br/>
          support@parentgenius.ai
        </p>
      </div>

    </div>
  );
}
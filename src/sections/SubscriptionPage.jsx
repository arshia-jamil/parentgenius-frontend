import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import challengesBg from '../assets/Challenges_background.jpg';

export default function SubscriptionPage() {
  const navigate = useNavigate();
  const appContext = useApp() || {};

  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [paymentOption, setPaymentOption] = useState('full');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Form fields
  const [nameOnCard, setNameOnCard] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');

  const colors = {
    primaryBlue: '#3B71F7',
    textDark: '#1E2330',
    textMuted: '#8C98A4',
    borderLight: '#E2E8F0',
    successGreen: '#4CAF50',
  };

  const handleProceedPayment = (e) => {
    e.preventDefault();
    setShowSuccessModal(true);
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FFFFFF', color: colors.textDark, minHeight: '100vh', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* SUCCESS MODAL POPUP */}
      {showSuccessModal && (
        <div style={{ 
          position: 'fixed', 
          inset: 0, 
          backgroundColor: 'rgba(0,0,0,0.6)', 
          zIndex: 100, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{ 
            backgroundColor: '#FFFFFF', 
            borderRadius: '20px', 
            padding: '40px 30px', 
            maxWidth: '400px', 
            width: '100%', 
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            position: 'relative'
          }}>
            <div style={{ color: colors.primaryBlue, fontWeight: '800', fontSize: '16px', marginBottom: '24px' }}>ParentGenius</div>

            <div style={{ 
              width: '80px', 
              height: '80px', 
              backgroundColor: '#4CAF50', 
              borderRadius: '50%', 
              margin: '0 auto 20px auto', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(76, 175, 80, 0.4)'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 8px 0', color: colors.textDark }}>Payment Complete!</h3>
            <p style={{ fontSize: '12px', color: colors.textMuted, margin: '0 0 24px 0', lineHeight: '1.4' }}>You have successfully subscribed</p>

            <button 
              onClick={() => { setShowSuccessModal(false); navigate('/'); }}
              style={{ 
                width: '100%', 
                backgroundColor: colors.primaryBlue, 
                color: '#FFFFFF', 
                padding: '14px', 
                borderRadius: '12px', 
                border: 'none', 
                fontSize: '14px', 
                fontWeight: '700', 
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(59, 113, 247, 0.3)'
              }}
            >
              Go Back To Home
            </button>
          </div>
        </div>
      )}

      {/* HERO BANNER WITH BACKGROUND IMAGE */}
      <div style={{ 
        position: 'relative', 
        padding: '50px 20px 60px 20px', 
        textAlign: 'center', 
        color: '#FFFFFF', 
        overflow: 'hidden' 
      }}>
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

        <div style={{ position: 'relative', zIndex: 3, maxWidth: '850px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 8px 0' }}>Subscription</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '12px' }}>
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{ color: '#FFD700', fontSize: '18px' }}>★</span>
            ))}
          </div>
          <p style={{ fontSize: '20px', fontStyle: 'italic', fontWeight: '700', maxWidth: '620px', margin: '0 auto', opacity: 0.98, lineHeight: '1.35' }}>
            "Building trust with doctors leads to lasting success in therapy."
          </p>
          <div style={{ width: '35px', height: '3px', backgroundColor: '#FFFFFF', margin: '14px auto 0 auto', borderRadius: '2px', opacity: 0.8 }}></div>
        </div>
      </div>

      {/* PLANS CARDS SECTION */}
      <main style={{ maxWidth: '1050px', margin: '40px auto 40px auto', padding: '0 20px', position: 'relative', zIndex: 4, width: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'stretch' }}>
          
          {/* Plan 1: Free */}
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '24px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', backgroundColor: '#4CAF50', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  </div>
                  <h4 style={{ fontSize: '16px', fontWeight: '800', margin: 0 }}>Free</h4>
                </div>
                <div style={{ fontSize: '22px', fontWeight: '800' }}>$0</div>
              </div>
              
              <p style={{ fontSize: '10px', color: '#4CAF50', fontWeight: '600', margin: '0 0 16px 0', lineHeight: '1.3' }}>
                For curious parents ready to start the transformation.
              </p>
              
              <ul style={{ fontSize: '11px', color: colors.textDark, paddingLeft: '16px', margin: '0 0 20px 0', lineHeight: '1.7' }}>
                <li>Full access to the 30-Day Challenge</li>
                <li>Preview mini-course</li>
                <li>Parenting tools & apps</li>
                <li>Curated book recommendations</li>
                <li>Access to paid course library</li>
                <li>Opt-in for weekly parenting tips (email series)</li>
              </ul>
            </div>
          </div>

          {/* Plan 2: Premium Plan */}
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '24px', border: '2px solid #4CAF50', boxShadow: '0 6px 20px rgba(76,175,80,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', backgroundColor: '#4CAF50', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  </div>
                  <h4 style={{ fontSize: '15px', fontWeight: '800', margin: 0 }}>Premium Plan</h4>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', margin: '0 0 2px 0' }}>
                <span style={{ fontSize: '22px', fontWeight: '800', color: colors.primaryBlue }}>$29/month</span>
                <span style={{ fontSize: '9px', color: colors.textMuted }}>Cancel Anytime</span>
              </div>
              
              <p style={{ fontSize: '10px', color: '#4CAF50', fontWeight: '600', margin: '0 0 12px 0', lineHeight: '1.3' }}>
                For proactive parents who want daily tools and community support. includes everything in Free version, plus:
              </p>
              
              <ul style={{ fontSize: '11px', color: colors.textDark, paddingLeft: '16px', margin: '0 0 20px 0', lineHeight: '1.6' }}>
                <li>Quick Search tool for 100+ Solutions by challenge & age</li>
                <li>52-Week Family Reset Plan. Rebuild the family the right way</li>
                <li>Community Solutions: whats working for other parents - our most powerful tool!</li>
                <li>Character Building courses for kids</li>
                <li>Resource Library</li>
                <li>Access to paid expert courses</li>
                <li>Track Progress and Earn Rewards</li>
                <li>Weekly Tips</li>
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button onClick={() => setSelectedPlan('premium')} style={{ width: '100%', backgroundColor: colors.primaryBlue, color: '#FFFFFF', padding: '10px', borderRadius: '10px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                Upgrade Plan
              </button>
              <button onClick={() => setSelectedPlan('premium')} style={{ width: '100%', backgroundColor: 'transparent', color: colors.primaryBlue, padding: '6px', borderRadius: '10px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                Start Free Trial
              </button>
            </div>
          </div>

          {/* Plan 3: Ambassador Plan (White Outer Container with Inner Gradient Rectangle) */}
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '16px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ borderRadius: '12px', padding: '16px', backgroundImage: 'linear-gradient(180deg, #3B71F7 0%, #1E3A8A 100%)', color: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', boxSizing: 'border-box' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '32px', height: '32px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    </div>
                    <h4 style={{ fontSize: '15px', fontWeight: '800', margin: 0, color: '#FFF' }}>Ambassador Plan</h4>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', margin: '0 0 2px 0' }}>
                  <span style={{ fontSize: '22px', fontWeight: '800', color: '#FFFFFF' }}>$19/month</span>
                  <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.8)' }}>Cancel Anytime</span>
                </div>
                
                <p style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.9)', margin: '0 0 12px 0', lineHeight: '1.3' }}>
                  Everything in the premium plan for less! Share a helpful parenting tip on socials once a month using our one-click SmartShare button. We provide the content—you just click and share the tip. That's it!
                </p>
                
                <ul style={{ fontSize: '10px', color: '#FFFFFF', paddingLeft: '16px', margin: '0 0 20px 0', lineHeight: '1.5' }}>
                  <li>Unlimited access to over 100 expert-led mini-courses (no à la carte fees)</li>
                  <li>Early access to new courses and content drops</li>
                  <li>Priority support and onboarding help</li>
                  <li>Ambassador Program discount ($10/mo, ($29/mo for this plan)</li>
                  <li>Future features included (workshops, expert Q&A, printables, etc.)</li>
                </ul>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <button onClick={() => setSelectedPlan('ambassador')} style={{ width: '100%', backgroundColor: '#FFFFFF', color: colors.primaryBlue, padding: '10px', borderRadius: '10px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                  Upgrade Plan
                </button>
                <button onClick={() => setSelectedPlan('ambassador')} style={{ width: '100%', backgroundColor: 'transparent', color: '#FFFFFF', padding: '6px', borderRadius: '10px', border: 'none', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                  Start Free Trial
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* PAYMENT SECTION CONTAINER */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '30px', marginTop: '35px', border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800', margin: '0 0 16px 0' }}>Choose how to pay</h3>

          {/* Payment Options Row with Right-Aligned Proceed Button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, maxWidth: '620px' }}>
              
              {/* Option 1 */}
              <div 
                onClick={() => setPaymentOption('full')}
                style={{ 
                  padding: '12px 16px', 
                  borderRadius: '10px', 
                  border: paymentOption === 'full' ? `2px solid ${colors.textDark}` : '1px solid #E2E8F0', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  backgroundColor: '#FFFFFF',
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: '700' }}>Pay $1,137.00 now</span>
                <input type="radio" checked={paymentOption === 'full'} onChange={() => setPaymentOption('full')} style={{ accentColor: colors.textDark }} />
              </div>

              {/* Option 2 */}
              <div 
                onClick={() => setPaymentOption('klarna')}
                style={{ 
                  padding: '12px 16px', 
                  borderRadius: '10px', 
                  border: paymentOption === 'klarna' ? `2px solid ${colors.textDark}` : '1px solid #E2E8F0', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  backgroundColor: '#FFFFFF',
                  cursor: 'pointer'
                }}
              >
                <div>
                  <div style={{ fontSize: '12px', fontWeight: '700' }}>Pay monthly with Klarna</div>
                  <div style={{ fontSize: '11px', color: colors.textMuted }}>From $106 per month for 12 months. Interest may apply. <span style={{ color: colors.primaryBlue, textDecoration: 'underline' }}>More info</span></div>
                </div>
                <input type="radio" checked={paymentOption === 'klarna'} onChange={() => setPaymentOption('klarna')} style={{ accentColor: colors.textDark }} />
              </div>

            </div>

            {/* Proceed Payment Button */}
            <button 
              onClick={handleProceedPayment}
              style={{ backgroundColor: '#52C41A', color: '#FFFFFF', padding: '14px 28px', borderRadius: '12px', border: 'none', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(82, 196, 26, 0.3)', alignSelf: 'center' }}
            >
              Proceed The Payment
            </button>
          </div>

          <h3 style={{ fontSize: '15px', fontWeight: '800', margin: '20px 0 16px 0' }}>Add New Card</h3>

          <form onSubmit={handleProceedPayment}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>Name on Card</label>
              <input 
                type="text" 
                placeholder="E.g. John Doe"
                value={nameOnCard}
                onChange={(e) => setNameOnCard(e.target.value)}
                style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>Card Number</label>
              <input 
                type="text" 
                placeholder="E.g. 123456-12121-789"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>Expiry Date</label>
                <input 
                  type="text" 
                  placeholder="E.g. 07/12"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: colors.textDark, marginBottom: '6px' }}>CVC</label>
                <input 
                  type="text" 
                  placeholder=""
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }}
                />
              </div>
            </div>
          </form>

        </div>

      </main>

    </div>
  );
}
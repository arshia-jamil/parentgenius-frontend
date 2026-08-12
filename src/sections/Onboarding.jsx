// src/sections/Onboarding.jsx
import React from 'react';
import ParentingGoalsFlow from './ParentingGoalsFlow';

export default function Onboarding({ onComplete, onNavigateHome }) {
  return (
    <div className="onboarding-wrapper">
      <ParentingGoalsFlow 
        onFinish={onComplete} 
        onCancel={onNavigateHome} 
      />
    </div>
  );
}
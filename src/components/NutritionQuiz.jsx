import React, { useState } from 'react';
import { quizQuestions } from '../data/nutritionData';
import { HelpCircle, Check, ArrowRight, RotateCcw, Sparkles, Award } from 'lucide-react';

export default function NutritionQuiz({ onOpenBooking }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (option) => {
    const nextAnswers = { ...answers, [currentStep]: option };
    setAnswers(nextAnswers);

    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const generateRecommendation = () => {
    const q1 = answers[0]?.type || 'sports';
    const q2 = answers[1]?.type || 'intra-fuel';

    if (q1 === 'sports') {
      return {
        title: "High-Flux Glycogen & Leucine Periodization Protocol",
        badge: "Athletic Performance Archetype",
        advice: "Your profile indicates a requirement for targeted intra-workout carbohydrates (30-60g/hr) and pre-workout nitric oxide donors (spinach, beetroot). Shifting your protein intake to 4 distinct 30g boluses will prevent muscle protein breakdown during heavy training blocks.",
        focus: ["Intra-workout maltodextrin/electrolyte balance", "Pre-training low-FODMAP carbohydrate timing", "Sleep & cortisol blunting with magnesium glycinate"]
      };
    } else if (q1 === 'recomp') {
      return {
        title: "Metabolic Satiety & Insulin Sensitivity Protocol",
        badge: "Body Recomposition Archetype",
        advice: "Your energy dips and body composition goals suggest postprandial glucose volatility. Shifting your meal sequencing (eating fiber and protein 10 minutes prior to starchy carbs) will flatten insulin curves and mobilize stubborn visceral lipids.",
        focus: ["High-TEF protein target (2.0g/kg)", "Low glycemic resistant starches", "Circadian dinner timing 3 hours prior to sleep"]
      };
    } else {
      return {
        title: "Cellular Restoration & Gut Microbiome Reset",
        badge: "Clinical & Gut Health Archetype",
        advice: "Your symptoms point toward intestinal permeability and micronutrient malabsorption. We recommend eliminating common hidden inflammatory triggers while flooding the system with polyphenols, fermented cultured foods, and collagen precursors.",
        focus: ["30+ diverse plant species per week", "Glutamine & bone broth/amino acid gut repair", "Targeted ferritin & vitamin D3 blood panel"]
      };
    }
  };

  const recommendation = isCompleted ? generateRecommendation() : null;

  return (
    <section className="section" style={{ background: '#0a251a', color: '#ffffff' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-dark">
            <HelpCircle size={14} />
            <span>INTERACTIVE NUTRITION DIAGNOSTIC</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            Discover Your Nutritional Gap in 60 Seconds
          </h2>
          <p className="section-subtitle" style={{ color: '#94a3b8' }}>
            Answer 3 quick physiological questions to reveal what's holding back your energy, 
            metabolism, or sports recovery.
          </p>
        </div>

        {/* Quiz Card */}
        <div 
          className="glass-panel-dark"
          style={{
            maxWidth: '780px',
            margin: '0 auto',
            padding: '40px',
            borderRadius: '26px',
            border: '1px solid rgba(46, 196, 182, 0.25)',
          }}
        >
          {!isCompleted ? (
            <div>
              {/* Progress bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <span style={{ fontSize: '0.82rem', color: '#34d399', fontWeight: 700, textTransform: 'uppercase' }}>
                  Question {currentStep + 1} of {quizQuestions.length}
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {quizQuestions.map((_, i) => (
                    <div 
                      key={i}
                      style={{
                        width: '28px',
                        height: '6px',
                        borderRadius: '4px',
                        background: i <= currentStep ? '#10b981' : 'rgba(255,255,255,0.1)',
                        transition: 'background 0.3s ease',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Question Title */}
              <h3 style={{ fontSize: '1.45rem', fontWeight: 700, color: '#ffffff', marginBottom: '24px' }}>
                {quizQuestions[currentStep].question}
              </h3>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {quizQuestions[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                      borderRadius: '14px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '0.98rem',
                      fontWeight: 500,
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(16, 185, 129, 0.18)';
                      e.currentTarget.style.borderColor = '#10b981';
                      e.currentTarget.style.transform = 'translateX(6px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <span>{option.text}</span>
                    <ArrowRight size={18} color="#34d399" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {/* Result View */}
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div 
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.2)',
                    color: '#34d399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    border: '1px solid #10b981',
                  }}
                >
                  <Award size={32} />
                </div>
                <span 
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#fbbf24',
                    background: 'rgba(245, 158, 11, 0.15)',
                    padding: '4px 12px',
                    borderRadius: '999px',
                  }}
                >
                  {recommendation.badge}
                </span>
                <h3 style={{ fontSize: '1.7rem', color: '#ffffff', fontWeight: 800, marginTop: '12px' }}>
                  {recommendation.title}
                </h3>
              </div>

              <div 
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '20px 24px',
                  marginBottom: '24px',
                }}
              >
                <h4 style={{ fontSize: '0.9rem', color: '#34d399', fontWeight: 700, marginBottom: '8px' }}>
                  Shivangi’s Clinical Assessment:
                </h4>
                <p style={{ color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.6, margin: 0 }}>
                  {recommendation.advice}
                </p>
              </div>

              {/* Action Focus Points */}
              <div style={{ marginBottom: '28px' }}>
                <h4 style={{ fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '10px' }}>
                  Priority Interventions:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {recommendation.focus.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#e2e8f0' }}>
                      <Check size={16} color="#34d399" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Result CTAs */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onOpenBooking(`Quiz Result: ${recommendation.title}`)}
                  className="btn btn-primary"
                  style={{ flex: 1, minWidth: '220px', padding: '14px' }}
                >
                  <span>Book Consultation for this Protocol</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={handleReset}
                  className="btn btn-secondary"
                  style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <RotateCcw size={16} />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

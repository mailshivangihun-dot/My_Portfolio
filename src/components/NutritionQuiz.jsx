import React, { useState } from 'react';
import { quizQuestions } from '../data/nutritionData';
import { HelpCircle, Check, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function NutritionQuiz({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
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
    <section ref={sectionRef} className="section" style={{ background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <HelpCircle size={14} />
            <span>INTERACTIVE NUTRITION DIAGNOSTIC</span>
          </div>
          <h2 className="section-title">
            Discover Your <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Nutritional Gap</span> in 60 Seconds
          </h2>
          <p className="section-subtitle">
            Answer 3 quick physiological questions to reveal what's holding back your energy, 
            metabolism, or sports recovery.
          </p>
        </div>

        {/* Quiz Card */}
        <div 
          className="quiz-card"
          style={{
            maxWidth: '780px',
            margin: '0 auto',
            padding: 'clamp(20px, 4.5vw, 44px)',
            borderRadius: '26px',
            background: '#FFFFFF',
            border: '1px solid var(--card-border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {!isCompleted ? (
            <div>
              {/* Progress bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-forest)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Question {currentStep + 1} of {quizQuestions.length}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {quizQuestions.map((_, i) => (
                    <div 
                      key={i}
                      style={{
                        width: 'clamp(24px, 5vw, 32px)',
                        height: '6px',
                        borderRadius: '4px',
                        background: i <= currentStep ? 'var(--color-leaf)' : 'var(--bg-secondary)',
                        transition: 'background 0.3s ease',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Question Title */}
              <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '22px', fontFamily: 'var(--font-heading)' }}>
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
                      padding: 'clamp(13px, 2.5vw, 16px) clamp(14px, 3vw, 22px)',
                      borderRadius: '14px',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--card-border)',
                      color: 'var(--text-primary)',
                      fontSize: 'clamp(0.88rem, 2vw, 0.98rem)',
                      fontWeight: 500,
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                      gap: '10px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--color-leaf-soft)';
                      e.currentTarget.style.borderColor = 'var(--color-leaf)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--bg-primary)';
                      e.currentTarget.style.borderColor = 'var(--card-border)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <span>{option.text}</span>
                    <ArrowRight size={18} color="var(--color-leaf)" style={{ flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {/* Result View */}
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <div 
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'var(--color-forest-light)',
                    color: 'var(--color-forest)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    border: '1px solid var(--color-forest)',
                  }}
                >
                  <Award size={32} />
                </div>
                <span 
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                    background: 'var(--color-gold-soft)',
                    padding: '4px 14px',
                    borderRadius: '999px',
                    border: '1px solid var(--color-gold-border)',
                  }}
                >
                  {recommendation.badge}
                </span>
                <h3 style={{ fontSize: 'clamp(1.35rem, 3.5vw, 1.85rem)', color: 'var(--text-primary)', fontWeight: 600, marginTop: '14px', fontFamily: 'var(--font-heading)' }}>
                  {recommendation.title}
                </h3>
              </div>

              <div 
                style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--card-border)',
                  borderRadius: '16px',
                  padding: 'clamp(16px, 3vw, 22px) clamp(18px, 3.5vw, 26px)',
                  marginBottom: '26px',
                }}
              >
                <h4 style={{ fontSize: '0.9rem', color: 'var(--color-forest)', fontWeight: 700, marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
                  Shivangi’s Clinical Assessment:
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65, margin: 0 }}>
                  {recommendation.advice}
                </p>
              </div>

              {/* Action Focus Points */}
              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px', fontWeight: 700, letterSpacing: '0.06em' }}>
                  Priority Interventions:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {recommendation.focus.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                      <Check size={16} color="var(--color-forest)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Result CTAs */}
              <div className="quiz-results-actions" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onOpenBooking(`Quiz Result: ${recommendation.title}`)}
                  className="btn btn-primary"
                  style={{ flex: '1 1 240px', padding: '15px' }}
                >
                  <span>Book Consultation for this Protocol</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={handleReset}
                  className="btn btn-secondary"
                  style={{ padding: '15px 22px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <RotateCcw size={16} />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 540px) {
          .quiz-results-actions button {
            width: 100% !important;
            flex: 1 1 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

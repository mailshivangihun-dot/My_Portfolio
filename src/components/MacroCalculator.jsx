import React, { useState, useId } from 'react';
import { Calculator, Activity, Droplets, Flame, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function MacroCalculator({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const [gender, setGender] = useState('female');
  const [age, setAge] = useState(27);
  const [weightKg, setWeightKg] = useState(62);
  const [heightCm, setHeightCm] = useState(168);
  const [activity, setActivity] = useState('athletic');
  const [goal, setGoal] = useState('performance');

  const ageInputId = useId();
  const weightInputId = useId();
  const heightInputId = useId();

  // Mifflin-St Jeor Equation
  let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
  bmr = gender === 'female' ? bmr - 161 : bmr + 5;

  const activityMultipliers = {
    sedentary: 1.2,
    moderate: 1.45,
    athletic: 1.725,
    elite: 1.9,
  };

  const tdee = Math.round(bmr * activityMultipliers[activity]);

  // Adjust for Goal
  let targetCalories = tdee;
  let proteinRatio = 0.25;
  let carbRatio = 0.55;
  let fatRatio = 0.20;

  if (goal === 'performance') {
    targetCalories = Math.round(tdee * 1.08);
    proteinRatio = 0.25;
    carbRatio = 0.55;
    fatRatio = 0.20;
  } else if (goal === 'fatloss') {
    targetCalories = Math.round(tdee * 0.82);
    proteinRatio = 0.35;
    carbRatio = 0.35;
    fatRatio = 0.30;
  } else if (goal === 'endurance') {
    targetCalories = Math.round(tdee * 1.05);
    proteinRatio = 0.20;
    carbRatio = 0.60;
    fatRatio = 0.20;
  } else if (goal === 'wellness') {
    targetCalories = tdee;
    proteinRatio = 0.28;
    carbRatio = 0.42;
    fatRatio = 0.30;
  }

  const proteinGrams = Math.round((targetCalories * proteinRatio) / 4);
  const carbGrams = Math.round((targetCalories * carbRatio) / 4);
  const fatGrams = Math.round((targetCalories * fatRatio) / 9);

  const hydrationLiters = (
    (weightKg * 0.035) + 
    (activity === 'elite' ? 1.2 : activity === 'athletic' ? 0.8 : 0.4)
  ).toFixed(1);

  return (
    <section id="calculator" ref={sectionRef} className="section" style={{ background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <div className="container">
        {/* Section Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <Calculator size={14} />
            <span>CLINICAL METABOLIC ENGINE</span>
          </div>
          <h2 className="section-title">
            Smart Fuel & <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Macronutrient</span> Calculator
          </h2>
          <p className="section-subtitle">
            Calculate your personalized Total Daily Energy Expenditure (TDEE), targeted glycogen load, 
            and leucine-optimized protein distribution using Loughborough sports science formulas.
          </p>
        </div>

        {/* Calculator Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr',
            gap: '40px',
            alignItems: 'stretch',
          }}
          className="calc-grid"
        >
          {/* Left Inputs Card */}
          <div 
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid var(--card-border)',
              padding: '38px',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--card-border)', paddingBottom: '14px', fontFamily: 'var(--font-heading)' }}>
              Physiological Metrics
            </h3>

            {/* Gender Toggle */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700, letterSpacing: '0.06em' }}>
                Biological Sex
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {['female', 'male'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    style={{
                      padding: '11px',
                      borderRadius: '10px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      textTransform: 'capitalize',
                      background: gender === g ? 'var(--color-forest)' : 'var(--bg-primary)',
                      color: gender === g ? '#FFFFFF' : 'var(--text-secondary)',
                      border: gender === g ? '1px solid var(--color-forest)' : '1px solid var(--card-border)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Age, Weight, Height Inputs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
              <div>
                <label htmlFor={ageInputId} style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                  Age (Yrs)
                </label>
                <input
                  id={ageInputId}
                  type="number"
                  min="14"
                  max="90"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '11px 12px',
                    borderRadius: '10px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text-primary)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label htmlFor={weightInputId} style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                  Weight (kg)
                </label>
                <input
                  id={weightInputId}
                  type="number"
                  min="35"
                  max="180"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '11px 12px',
                    borderRadius: '10px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text-primary)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label htmlFor={heightInputId} style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                  Height (cm)
                </label>
                <input
                  id={heightInputId}
                  type="number"
                  min="120"
                  max="220"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '11px 12px',
                    borderRadius: '10px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text-primary)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* Training Intensity */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700, letterSpacing: '0.06em' }}>
                Weekly Training Volume
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                {[
                  { key: 'sedentary', label: 'Light / 1-2 Sessions' },
                  { key: 'moderate', label: 'Moderate / 3-4 Sessions' },
                  { key: 'athletic', label: 'Athletic / 5-6 Hard Days' },
                  { key: 'elite', label: 'Elite / 2x Daily Sessions' },
                ].map((act) => (
                  <button
                    key={act.key}
                    type="button"
                    onClick={() => setActivity(act.key)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      background: activity === act.key ? 'var(--color-forest-light)' : 'var(--bg-primary)',
                      color: activity === act.key ? 'var(--color-forest)' : 'var(--text-secondary)',
                      border: activity === act.key ? '1px solid var(--color-forest)' : '1px solid var(--card-border)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Objective */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700, letterSpacing: '0.06em' }}>
                Primary Objective
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                {[
                  { key: 'performance', label: '⚡ Athletic Power & Speed' },
                  { key: 'fatloss', label: '🔥 Lean Body Recomposition' },
                  { key: 'endurance', label: '🏃 Marathon & Glycogen Base' },
                  { key: 'wellness', label: '🌿 Metabolic & Gut Health' },
                ].map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => setGoal(g.key)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      background: goal === g.key ? 'var(--color-gold-soft)' : 'var(--bg-primary)',
                      color: goal === g.key ? 'var(--color-gold)' : 'var(--text-secondary)',
                      border: goal === g.key ? '1px solid var(--color-gold-border)' : '1px solid var(--card-border)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Results Card */}
          <div 
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid var(--card-border)',
              padding: '38px',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-forest)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Calculated Energy Target
                  </span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px' }}>
                    <span style={{ fontSize: '3.4rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                      {targetCalories.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: 600 }}>kcal / day</span>
                  </div>
                </div>

                <div 
                  style={{
                    padding: '8px 16px',
                    borderRadius: '12px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--card-border)',
                    textAlign: 'right',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Basal BMR</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{Math.round(bmr)} kcal</div>
                </div>
              </div>

              {/* Macro Bar Visual */}
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <span>Macro Energy Balance</span>
                  <span>100% Calibrated</span>
                </div>
                <div 
                  style={{
                    height: '10px',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    display: 'flex',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  <div style={{ width: `${carbRatio * 100}%`, background: '#E05315' }} title="Carbohydrates (Energy)" />
                  <div style={{ width: `${proteinRatio * 100}%`, background: '#16462E' }} title="Protein (Repair)" />
                  <div style={{ width: `${fatRatio * 100}%`, background: '#C27803' }} title="Fats (Hormone & Cellular)" />
                </div>
              </div>

              {/* 3 Macro Cards with Nutrient Colors */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }}>
                {/* Protein */}
                <div 
                  style={{
                    background: 'var(--color-leaf-soft)',
                    border: '1px solid var(--color-leaf-border)',
                    borderRadius: '14px',
                    padding: '16px 12px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: 'var(--color-forest)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Protein (4 kcal/g)
                  </span>
                  <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--color-forest)', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>
                    {proteinGrams}g
                  </div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    {(proteinGrams / weightKg).toFixed(1)} g / kg bodywt
                  </span>
                </div>

                {/* Carbs */}
                <div 
                  style={{
                    background: 'var(--color-citrus-soft)',
                    border: '1px solid var(--color-citrus-border)',
                    borderRadius: '14px',
                    padding: '16px 12px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: 'var(--color-citrus)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Carbs (4 kcal/g)
                  </span>
                  <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--color-citrus)', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>
                    {carbGrams}g
                  </div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    Fuel & Glycogen
                  </span>
                </div>

                {/* Healthy Fats */}
                <div 
                  style={{
                    background: 'var(--color-gold-soft)',
                    border: '1px solid var(--color-gold-border)',
                    borderRadius: '14px',
                    padding: '16px 12px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: 'var(--color-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Fats (9 kcal/g)
                  </span>
                  <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--color-gold)', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>
                    {fatGrams}g
                  </div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    Hormone Lipids
                  </span>
                </div>
              </div>

              {/* Hydration Benchmark */}
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 20px',
                  borderRadius: '14px',
                  background: 'var(--color-hydration-soft)',
                  border: '1px solid var(--color-hydration-border)',
                  marginBottom: '24px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Droplets size={22} color="var(--color-hydration)" />
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>Daily Hydration Target</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Electrolyte replenishment included</div>
                  </div>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-hydration)', fontFamily: 'var(--font-heading)' }}>
                  {hydrationLiters} L / day
                </div>
              </div>
            </div>

            {/* Action */}
            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '20px' }}>
              <button
                onClick={() => onOpenBooking(`Custom Fuel Protocol (${goal})`)}
                className="btn btn-primary"
                style={{ width: '100%', padding: '15px' }}
              >
                <span>Get Shivangi’s Tailored Meal Blueprint</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .calc-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

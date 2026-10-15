import React, { useState, useId } from 'react';
import { Calculator, Activity, Droplets, Flame, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function MacroCalculator({ onOpenBooking }) {
  const [gender, setGender] = useState('female');
  const [age, setAge] = useState(27);
  const [weightKg, setWeightKg] = useState(62);
  const [heightCm, setHeightCm] = useState(168);
  const [activity, setActivity] = useState('athletic'); // sedentary, moderate, athletic, elite
  const [goal, setGoal] = useState('performance'); // performance, fatloss, endurance, wellness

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
  let carbRatio = 0.50;
  let fatRatio = 0.25;

  if (goal === 'performance') {
    targetCalories = Math.round(tdee * 1.08); // Slight energy surplus for athletic power
    proteinRatio = 0.25;
    carbRatio = 0.55;
    fatRatio = 0.20;
  } else if (goal === 'fatloss') {
    targetCalories = Math.round(tdee * 0.82); // Controlled 18% deficit preserving LBM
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

  // Hydration calculation: 35ml per kg + sweat loss buffer
  const hydrationLiters = (
    (weightKg * 0.035) + 
    (activity === 'elite' ? 1.2 : activity === 'athletic' ? 0.8 : 0.4)
  ).toFixed(1);

  return (
    <section id="calculator" className="section section-dark" style={{ background: '#0a251a' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-dark">
            <Calculator size={14} />
            <span>CLINICAL METABOLIC ENGINE</span>
          </div>
          <h2 className="section-title">
            Smart Fuel & Macronutrient Calculator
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
          {/* Left Inputs */}
          <div 
            className="glass-panel-dark"
            style={{ padding: '36px', display: 'flex', flexDirection: 'column', gap: '22px' }}
          >
            <h3 style={{ fontSize: '1.25rem', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
              Your Physiological Metrics
            </h3>

            {/* Gender Toggle */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600 }}>
                Biological Sex
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {['female', 'male'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    style={{
                      padding: '10px',
                      borderRadius: '10px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      textTransform: 'capitalize',
                      background: gender === g ? '#10b981' : 'rgba(255,255,255,0.06)',
                      color: gender === g ? '#ffffff' : '#94a3b8',
                      border: '1px solid rgba(255,255,255,0.1)',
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
                <label htmlFor={ageInputId} style={{ display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px' }}>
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
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#ffffff',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label htmlFor={weightInputId} style={{ display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px' }}>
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
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#ffffff',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label htmlFor={heightInputId} style={{ display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px' }}>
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
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#ffffff',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* Training Intensity */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600 }}>
                Weekly Training Volume
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                {[
                  { key: 'sedentary', label: 'Light / 1-2 Sessions' },
                  { key: 'moderate', label: 'Moderate / 3-4 Sessions' },
                  { key: 'athletic', label: 'Athletic / 5-6 Hard Days' },
                  { key: 'elite', label: 'Elite / 2x Daily Training' },
                ].map((act) => (
                  <button
                    key={act.key}
                    type="button"
                    onClick={() => setActivity(act.key)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      background: activity === act.key ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255,255,255,0.04)',
                      color: activity === act.key ? '#34d399' : '#94a3b8',
                      border: activity === act.key ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.08)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Objective */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600 }}>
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
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      background: goal === g.key ? 'rgba(245, 158, 11, 0.22)' : 'rgba(255,255,255,0.04)',
                      color: goal === g.key ? '#fbbf24' : '#94a3b8',
                      border: goal === g.key ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.08)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Results Dashboard */}
          <div 
            className="glass-panel-dark"
            style={{
              padding: '36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              background: 'linear-gradient(145deg, rgba(14, 51, 36, 0.85) 0%, rgba(6, 24, 17, 0.95) 100%)',
            }}
          >
            {/* Ambient inner glow */}
            <div 
              style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }}
            />

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Calculated Energy Target
                  </span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px' }}>
                    <span style={{ fontSize: '3.2rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                      {targetCalories.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '1.2rem', color: '#94a3b8', fontWeight: 600 }}>kcal / day</span>
                  </div>
                </div>

                <div 
                  style={{
                    padding: '8px 14px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    textAlign: 'right',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>Basal BMR</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>{Math.round(bmr)} kcal</div>
                </div>
              </div>

              {/* Macro Bar Visual */}
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>
                  <span>Macro Energy Distribution</span>
                  <span>100% Calculated</span>
                </div>
                <div 
                  style={{
                    height: '12px',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    display: 'flex',
                    background: 'rgba(255,255,255,0.1)',
                  }}
                >
                  <div style={{ width: `${carbRatio * 100}%`, background: '#f59e0b', transition: 'width 0.4s ease' }} title="Carbohydrates" />
                  <div style={{ width: `${proteinRatio * 100}%`, background: '#10b981', transition: 'width 0.4s ease' }} title="Protein" />
                  <div style={{ width: `${fatRatio * 100}%`, background: '#8b5cf6', transition: 'width 0.4s ease' }} title="Fats" />
                </div>
              </div>

              {/* 3 Macro Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
                {/* Protein */}
                <div 
                  style={{
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '14px',
                    padding: '14px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: '#a7f3d0', fontWeight: 700, textTransform: 'uppercase' }}>
                    Protein (4 kcal/g)
                  </span>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#34d399', margin: '4px 0' }}>
                    {proteinGrams}g
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    {(proteinGrams / weightKg).toFixed(1)} g / kg bodywt
                  </span>
                </div>

                {/* Carbs */}
                <div 
                  style={{
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    borderRadius: '14px',
                    padding: '14px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: '#fde68a', fontWeight: 700, textTransform: 'uppercase' }}>
                    Carbs (4 kcal/g)
                  </span>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fbbf24', margin: '4px 0' }}>
                    {carbGrams}g
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    Fuel & Glycogen
                  </span>
                </div>

                {/* Healthy Fats */}
                <div 
                  style={{
                    background: 'rgba(139, 92, 246, 0.12)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: '14px',
                    padding: '14px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: '#c4b5fd', fontWeight: 700, textTransform: 'uppercase' }}>
                    Fats (9 kcal/g)
                  </span>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#a78bfa', margin: '4px 0' }}>
                    {fatGrams}g
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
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
                  padding: '14px 18px',
                  borderRadius: '14px',
                  background: 'rgba(6, 182, 212, 0.1)',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                  marginBottom: '24px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Droplets size={22} color="#38bdf8" />
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>Daily Hydration Target</div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Electrolyte replenishment included</div>
                  </div>
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38bdf8' }}>
                  {hydrationLiters} L / day
                </div>
              </div>
            </div>

            {/* CTA action in results */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '14px', lineHeight: 1.45 }}>
                💡 <em>Note:</em> Standard calculators ignore hormonal cycles, training phase periodization, and GI tolerance. 
                Shivangi reviews blood biomarkers, sweat sodium tests, and DEXA scans to fine-tune exact grams.
              </p>
              <button
                onClick={() => onOpenBooking(`Custom Macro Plan (${goal})`)}
                className="btn btn-primary"
                style={{ width: '100%', padding: '14px' }}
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

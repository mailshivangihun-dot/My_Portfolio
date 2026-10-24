import React, { useState, useEffect, useId } from 'react';
import { X, Calendar, Clock, CheckCircle, Sparkles, User, Mail, Phone, MessageSquare, Shield, Loader2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { WhatsAppIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function BookingModal({ isOpen, onClose, preselectedProgram }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: preselectedProgram || 'Elite Athlete High-Performance Fueling',
    dietPreference: 'Vegetarian / Eggetarian',
    preferredDate: '',
    timeSlot: 'Morning (09:00 AM - 12:00 PM)',
    notes: '',
  });

  const fullNameInputId = useId();
  const emailInputId = useId();
  const phoneInputId = useId();
  const programSelectId = useId();
  const dietSelectId = useId();
  const dateInputId = useId();
  const timeSelectId = useId();
  const notesTextareaId = useId();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preselectedProgram) {
      setFormData((prev) => ({ ...prev, program: preselectedProgram }));
    }
  }, [preselectedProgram]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const newAppointment = {
        fullName: String(formData.fullName).trim(),
        email: String(formData.email).trim().toLowerCase(),
        phone: formData.phone ? String(formData.phone).trim() : '',
        program: formData.program || 'Elite Athlete High-Performance Fueling',
        dietPreference: formData.dietPreference || 'Vegetarian / Eggetarian',
        preferredDate: formData.preferredDate || null,
        timeSlot: formData.timeSlot || 'Morning (09:00 AM - 12:00 PM)',
        notes: formData.notes ? String(formData.notes).trim() : '',
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase.from('appointments').insert([
          {
            full_name: newAppointment.fullName,
            email: newAppointment.email,
            phone: newAppointment.phone,
            program: newAppointment.program,
            diet_preference: newAppointment.dietPreference,
            preferred_date: newAppointment.preferredDate,
            time_slot: newAppointment.timeSlot,
            notes: newAppointment.notes,
            status: 'pending',
          }
        ]).select();

        if (error) {
          console.error('Supabase error inserting appointment:', error);
          throw new Error(error.message || 'Failed to save appointment in Supabase');
        }

        if (data && data[0]) {
          newAppointment._id = data[0].id;
        }
      } else {
        newAppointment._id = 'app_' + Date.now();
      }

      // Store in localStorage as backup
      try {
        const existing = JSON.parse(localStorage.getItem('shivangi_appointments') || '[]');
        existing.unshift(newAppointment);
        localStorage.setItem('shivangi_appointments', JSON.stringify(existing));
      } catch (storageErr) {
        console.warn('LocalStorage error:', storageErr);
      }

      setIsSubmitted(true);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#f59e0b', '#38bdf8', '#34d399'],
        });
      } catch (err) {
        // safe fallback
      }
    } catch (err) {
      console.error('Error submitting appointment:', err);
      setErrorMessage(err.message || 'Unable to submit your appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setErrorMessage('');
    onClose();
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(10px, 2.5vw, 20px)',
        backgroundColor: 'rgba(6, 24, 17, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <style>{`
        .booking-form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        @media (max-width: 580px) {
          .booking-form-grid-2 {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
        .booking-contact-pill {
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      `}</style>
      <div 
        style={{
          background: '#ffffff',
          borderRadius: 'clamp(18px, 3vw, 26px)',
          width: '100%',
          maxWidth: '640px',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
          position: 'relative',
          padding: 'clamp(20px, 4vw, 36px)',
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Booking Modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: '#f1f5f9',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#64748b',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
            zIndex: 10,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#e2e8f0')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '#f1f5f9')}
        >
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Modal Header */}
            <div style={{ marginBottom: '22px' }}>
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.12)',
                  color: '#059669',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  marginBottom: '10px',
                }}
              >
                <Sparkles size={14} />
                <span>CONFIDENTIAL 1-ON-1 INTAKE</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.3rem, 3.8vw, 1.75rem)', fontWeight: 800, color: '#0f1f17', marginBottom: '6px', lineHeight: 1.25 }}>
                Book Your Consultation with Shivangi Hun
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0, marginBottom: '12px', lineHeight: 1.5 }}>
                Sports Nutritionist at CSS Sree Kanteerava. Virtual & in-person consultations available.
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href={nutritionistProfile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-contact-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(37, 211, 102, 0.1)',
                    color: '#15803d',
                    border: '1px solid rgba(37, 211, 102, 0.3)',
                    padding: '7px 14px',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <WhatsAppIcon size={16} color="#25D366" />
                  <span>WhatsApp: <strong>{nutritionistProfile.whatsappNumber}</strong></span>
                </a>

                <a
                  href={`mailto:${nutritionistProfile.email}`}
                  className="booking-contact-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(217, 119, 6, 0.08)',
                    color: '#92400e',
                    border: '1px solid rgba(217, 119, 6, 0.25)',
                    padding: '7px 14px',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Mail size={16} color="#b45309" />
                  <span>Email: <strong>{nutritionistProfile.email}</strong></span>
                </a>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="booking-form-grid-2">
                <div>
                  <label htmlFor={fullNameInputId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    Full Name *
                  </label>
                  <input
                    id={fullNameInputId}
                    required
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor={emailInputId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    Email Address *
                  </label>
                  <input
                    id={emailInputId}
                    required
                    type="email"
                    placeholder="e.g. athlete@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div className="booking-form-grid-2">
                <div>
                  <label htmlFor={phoneInputId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    WhatsApp / Phone *
                  </label>
                  <input
                    id={phoneInputId}
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor={programSelectId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    Program Focus
                  </label>
                  <select
                    id={programSelectId}
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.92rem',
                      outline: 'none',
                      background: '#ffffff',
                    }}
                  >
                    <option value="Elite Athlete High-Performance Fueling">Elite Athlete High-Performance Fueling</option>
                    <option value="Metabolic Reset & Body Composition">Metabolic Reset & Body Composition</option>
                    <option value="Clinical Nutrition & Gut Health Therapy">Clinical Nutrition & Gut Health Therapy</option>
                    <option value="1-on-1 Strategic Deep Dive">1-on-1 Strategic Deep Dive (60 Min)</option>
                  </select>
                </div>
              </div>

              <div className="booking-form-grid-2">
                <div>
                  <label htmlFor={dietSelectId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    Dietary Pattern
                  </label>
                  <select
                    id={dietSelectId}
                    value={formData.dietPreference}
                    onChange={(e) => setFormData({ ...formData, dietPreference: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.92rem',
                      outline: 'none',
                      background: '#ffffff',
                    }}
                  >
                    <option value="Vegetarian / Eggetarian">Vegetarian / Eggetarian</option>
                    <option value="Non-Vegetarian (Poultry/Fish/Mutton)">Non-Vegetarian (Poultry/Fish/Mutton)</option>
                    <option value="Strict Vegetarian (No Eggs)">Strict Vegetarian (No Eggs)</option>
                    <option value="Vegan (100% Plant-Based)">Vegan (100% Plant-Based)</option>
                    <option value="Jain Vegetarian">Jain Vegetarian</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={dateInputId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    Preferred Date
                  </label>
                  <input
                    id={dateInputId}
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor={timeSelectId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                  Preferred Consultation Slot
                </label>
                <select
                  id={timeSelectId}
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.92rem',
                    outline: 'none',
                    background: '#ffffff',
                  }}
                >
                  <option value="Morning (09:00 AM - 12:00 PM)">Morning (09:00 AM - 12:00 PM IST / UK Slot)</option>
                  <option value="Afternoon (01:00 PM - 04:00 PM)">Afternoon (01:00 PM - 04:00 PM IST)</option>
                  <option value="Evening (05:00 PM - 08:30 PM)">Evening (05:00 PM - 08:30 PM IST)</option>
                </select>
              </div>

              <div>
                <label htmlFor={notesTextareaId} style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                  Current Sport, Training Goal or Health Roadblocks (Optional)
                </label>
                <textarea
                  id={notesTextareaId}
                  rows="3"
                  placeholder="e.g. Training for Tata Mumbai Marathon, suffering from gastrointestinal cramps at km 28, or looking to reverse pre-diabetes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.92rem',
                    outline: 'none',
                    resize: 'none',
                  }}
                />
              </div>

              {errorMessage && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#b91c1c',
                    fontSize: '0.88rem',
                  }}
                >
                  <AlertCircle size={18} style={{ flexShrink: 0 }} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ 
                  padding: '16px', 
                  fontSize: '1rem', 
                  marginTop: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  opacity: isSubmitting ? 0.75 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                    <span>Securing Consultation Slot...</span>
                  </>
                ) : (
                  <span>Confirm & Request Consultation Slot</span>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation Success State */
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div 
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                border: '2px solid #10b981',
              }}
            >
              <CheckCircle size={40} />
            </div>

            <span 
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#059669',
                background: '#ecfdf5',
                padding: '4px 12px',
                borderRadius: '999px',
              }}
            >
              APPOINTMENT REQUEST CONFIRMED
            </span>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f1f17', marginTop: '12px', marginBottom: '10px' }}>
              Thank You, {formData.fullName || 'Athlete'}!
            </h3>

            <p style={{ fontSize: '0.96rem', color: '#64748b', lineHeight: 1.6, maxWidth: '460px', margin: '0 auto 24px' }}>
              Shivangi’s clinical team will review your inquiry and dispatch your calendar video link 
              and initial 3-day nutritional diary template to <strong>{formData.email}</strong>.
            </p>

            {/* Booking Details Card */}
            <div 
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'left',
                marginBottom: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontSize: '0.88rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: '#64748b' }}>Selected Program:</span>
                <span style={{ fontWeight: 700, color: '#0f1f17', textAlign: 'right' }}>{formData.program}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: '#64748b' }}>Preferred Slot:</span>
                <span style={{ fontWeight: 700, color: '#0f1f17', textAlign: 'right' }}>{formData.timeSlot}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: '#64748b' }}>Dietary Baseline:</span>
                <span style={{ fontWeight: 700, color: '#0f1f17', textAlign: 'right' }}>{formData.dietPreference}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={nutritionistProfile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  borderColor: '#25D366',
                  color: '#166534',
                  background: '#f0fdf4',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                <WhatsAppIcon size={18} color="#25D366" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={handleResetAndClose}
                className="btn btn-primary"
                style={{ padding: '12px 32px' }}
              >
                <span>Done</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

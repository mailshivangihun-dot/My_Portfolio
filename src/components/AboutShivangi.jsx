import React from 'react';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  MessageCircle, 
  CheckCircle2, 
  ArrowUpRight, 
  MapPin, 
  Heart
} from 'lucide-react';
import { LinkedinIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';

export default function AboutShivangi({ onOpenBooking }) {
  return (
    <section id="about" className="section" style={{ background: '#fcfbf7' }}>
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '56px',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Left Column: Visual frame of Shivangi in her kitchen */}
          <div style={{ position: 'relative' }}>
            {/* Background decorative organic shape */}
            <div 
              style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                width: '100%',
                height: '100%',
                borderRadius: '30px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(245, 158, 11, 0.15) 100%)',
                zIndex: 1,
              }}
            />

            {/* Main Picture Frame */}
            <div 
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: '26px',
                overflow: 'hidden',
                boxShadow: '0 20px 48px rgba(15, 31, 23, 0.12)',
                border: '4px solid #ffffff',
              }}
            >
              <img 
                src="/shivangi-hun.jpg" 
                alt="Shivangi Hun preparing whole food meals in kitchen"
                style={{
                  width: '100%',
                  height: '520px',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
              />

              {/* In-image accreditation overlay */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '24px',
                  background: 'linear-gradient(to top, rgba(6, 24, 17, 0.95) 0%, rgba(6, 24, 17, 0.4) 65%, transparent 100%)',
                  color: '#ffffff',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <MapPin size={16} color="#34d399" />
                  <span style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
                    Bengaluru, India & Global Virtual Practice
                  </span>
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Shivangi Hun
                </h3>
                <p style={{ fontSize: '0.84rem', color: '#a7f3d0', margin: 0 }}>
                  Lead Sports Nutritionist, Centre for Sports Science (CSS)
                </p>
              </div>
            </div>

            {/* Floating Persona Pill: Voracious Reader & Conversationalist */}
            <div 
              style={{
                position: 'absolute',
                top: '24px',
                right: '-16px',
                zIndex: 3,
                background: '#ffffff',
                borderRadius: '16px',
                padding: '12px 18px',
                boxShadow: '0 10px 28px rgba(0,0,0,0.1)',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <div 
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(236, 72, 153, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ec4899',
                }}
              >
                <BookOpen size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Passions</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f1f17' }}>Voracious Reader & Conversationalist</div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Academic Credentials & Philosophy */}
          <div>
            <div className="pill-badge pill-badge-emerald">
              <Award size={14} />
              <span>MEET YOUR NUTRITIONIST</span>
            </div>

            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '16px' }}>
              Turning Nutritional Biochemistry into Championship Energy
            </h2>

            <p style={{ fontSize: '1.08rem', color: '#334155', lineHeight: 1.7, marginBottom: '20px' }}>
              {nutritionistProfile.bio}
            </p>

            {/* Philosophy Callout Quote */}
            <div 
              style={{
                background: '#ffffff',
                borderLeft: '4px solid #10b981',
                borderRadius: '0 16px 16px 0',
                padding: '20px 24px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                marginBottom: '28px',
              }}
            >
              <p style={{ fontStyle: 'italic', color: '#0f1f17', fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>
                "{nutritionistProfile.philosophy}"
              </p>
              <div style={{ marginTop: '8px', fontSize: '0.84rem', fontWeight: 700, color: '#059669' }}>
                — Shivangi Hun, MSc (Loughborough UK)
              </div>
            </div>

            {/* Education Timeline Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
              {nutritionistProfile.education.map((edu, index) => (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '14px 18px',
                    background: '#ffffff',
                    borderRadius: '14px',
                    border: '1px solid #e8e3d7',
                  }}
                >
                  <div 
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      background: 'rgba(16, 185, 129, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#059669',
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#0f1f17', margin: 0 }}>
                        {edu.degree}
                      </h4>
                      <span style={{ fontSize: '0.72rem', background: '#ecfdf5', color: '#059669', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                        {edu.year}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#059669', margin: '2px 0' }}>
                      {edu.institution}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={() => onOpenBooking('About Section Consultation')}
                className="btn btn-primary"
              >
                <span>Book 1-on-1 Consultation</span>
                <ArrowUpRight size={18} />
              </button>

              <a
                href={nutritionistProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-light"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <LinkedinIcon size={18} color="#0077b5" />
                <span>View LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}

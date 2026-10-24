import React from 'react';
import ScrollExpand from './ScrollExpand';
import { ArrowRight, Trophy, Sparkles, CheckCircle, ShieldCheck } from 'lucide-react';

export default function ScrollExpandSection({ onOpenBooking }) {
  return (
    <section
      style={{
        position: 'relative',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--card-border)',
        borderBottom: '1px solid var(--card-border)',
      }}
    >
      <ScrollExpand
        src="/shivangi-hun.jpg"
        alt="Shivangi Hun preparing whole food meals in kitchen"
        title="WHERE BIOCHEMISTRY MEETS BEHAVIOR"
        scrollHint="SCROLL TO EXPAND THE STORY ↓"
        startWidth={46}
        startHeight={62}
        startRadius={28}
        endRadius={0}
        mediaZoom={1.3}
        scrollDistance={1.2}
        holdDistance={0.4}
        smoothing={0.12}
        overlayScrim={0.62}
        useWindowScroll={true}
      >
        <div
          className="se-content-overlay"
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            color: '#FAF8F5',
            padding: 'clamp(54px, 10vw, 90px) clamp(16px, 4vw, 24px) clamp(24px, 4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100%',
            boxSizing: 'border-box',
          }}
        >
          {/* Top Tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px clamp(12px, 3vw, 18px)',
              borderRadius: '999px',
              background: 'rgba(250, 248, 245, 0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(250, 248, 245, 0.3)',
              color: '#FAF8F5',
              fontSize: 'clamp(0.7rem, 2vw, 0.8rem)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 'clamp(14px, 3vw, 20px)',
              textAlign: 'center',
              maxWidth: '100%',
              lineHeight: 1.4,
            }}
          >
            <Sparkles size={14} color="#D4AF37" style={{ flexShrink: 0 }} />
            <span>CENTRE FOR SPORTS SCIENCE & LOUGHBOROUGH ALUMNI</span>
          </div>

          {/* Main Title in Serif */}
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4.4vw, 3.6rem)',
              fontWeight: 600,
              lineHeight: 1.15,
              color: '#FAF8F5',
              letterSpacing: '-0.02em',
              marginBottom: 'clamp(12px, 2.5vw, 18px)',
              textShadow: '0 4px 24px rgba(0,0,0,0.4)',
              textAlign: 'center',
              wordWrap: 'break-word',
            }}
          >
            "Nutrition is not about restriction. It is about <span style={{ fontStyle: 'italic', color: '#DEC89A' }}>bio-individual fuel</span>."
          </h2>

          <p
            style={{
              fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
              lineHeight: 1.65,
              color: 'rgba(250, 248, 245, 0.92)',
              maxWidth: '680px',
              margin: '0 auto clamp(20px, 4vw, 32px)',
              textShadow: '0 2px 12px rgba(0,0,0,0.5)',
              textAlign: 'center',
            }}
          >
            A space for unlearning diet myths, rebuilding your relationship with food and finally feeling good in your body— unapologetically
          </p>

          {/* Highlights in expanded overlay */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 'clamp(8px, 2vw, 16px)',
              marginBottom: 'clamp(24px, 4vw, 36px)',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '999px',
                background: 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: 'clamp(0.76rem, 2vw, 0.88rem)',
                maxWidth: '100%',
                boxSizing: 'border-box',
                lineHeight: 1.35,
              }}
            >
              <CheckCircle size={16} color="#34d399" style={{ flexShrink: 0 }} />
              <span>MSc Loughborough Univ. UK (#1 World Sports Science)</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '999px',
                background: 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: 'clamp(0.76rem, 2vw, 0.88rem)',
                maxWidth: '100%',
                boxSizing: 'border-box',
                lineHeight: 1.35,
              }}
            >
              <Trophy size={16} color="#fbbf24" style={{ flexShrink: 0 }} />
              <span>Lead Nutritionist, CSS Sree Kanteerava</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', width: '100%' }}>
            <button
              onClick={() => onOpenBooking('ScrollExpand Section')}
              className="btn btn-primary"
              style={{
                background: '#FAF8F5',
                color: '#14382B',
                boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                padding: 'clamp(12px, 3vw, 16px) clamp(20px, 4vw, 36px)',
                fontSize: 'clamp(0.88rem, 2vw, 1rem)',
              }}
            >
              <span>Book 1-on-1 Consultation</span>
              <ArrowRight size={18} />
            </button>

            <a
              href="#how-it-works"
              className="btn btn-secondary"
              style={{
                background: 'rgba(250, 248, 245, 0.15)',
                color: '#FAF8F5',
                border: '1px solid rgba(250, 248, 245, 0.35)',
                backdropFilter: 'blur(8px)',
                padding: 'clamp(12px, 3vw, 16px) clamp(18px, 4vw, 30px)',
                fontSize: 'clamp(0.88rem, 2vw, 1rem)',
              }}
            >
              <span>Explore How It Works</span>
            </a>
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}

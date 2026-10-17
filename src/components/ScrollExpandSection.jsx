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
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            color: '#FAF8F5',
            padding: '100px 24px 40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100%',
          }}
        >
          {/* Top Tag */}
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '999px',
              background: 'rgba(250, 248, 245, 0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(250, 248, 245, 0.3)',
              color: '#FAF8F5',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            <Sparkles size={14} color="#D4AF37" />
            <span>CENTRE FOR SPORTS SCIENCE & LOUGHBOROUGH ALUMNI</span>
          </div>

          {/* Main Title in Serif */}
          <h2 
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              fontWeight: 600,
              lineHeight: 1.15,
              color: '#FAF8F5',
              letterSpacing: '-0.02em',
              marginBottom: '18px',
              textShadow: '0 4px 24px rgba(0,0,0,0.4)',
            }}
          >
            "Nutrition is not about restriction. It is about <span style={{ fontStyle: 'italic', color: '#DEC89A' }}>bio-individual fuel</span>."
          </h2>

          <p 
            style={{
              fontSize: '1.15rem',
              lineHeight: 1.7,
              color: 'rgba(250, 248, 245, 0.92)',
              maxWidth: '680px',
              margin: '0 auto 32px',
              textShadow: '0 2px 12px rgba(0,0,0,0.5)',
            }}
          >
            Shivangi Hun brings Olympic-caliber sports science and clinical dietetics straight to your table—synchronizing macronutrient timing, gut recovery, and real whole foods for boundless human stamina.
          </p>

          {/* Highlights in expanded overlay */}
          <div 
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '36px',
            }}
          >
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '999px',
                background: 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: '0.88rem',
              }}
            >
              <CheckCircle size={16} color="#34d399" />
              <span>MSc Loughborough Univ. UK (#1 World Sports Science)</span>
            </div>

            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '999px',
                background: 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: '0.88rem',
              }}
            >
              <Trophy size={16} color="#fbbf24" />
              <span>Lead Nutritionist, CSS Sree Kanteerava</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenBooking('ScrollExpand Section')}
              className="btn btn-primary"
              style={{
                background: '#FAF8F5',
                color: '#14382B',
                boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                padding: '16px 36px',
                fontSize: '1rem',
              }}
            >
              <span>Book 1-on-1 Consultation</span>
              <ArrowRight size={18} />
            </button>

            <a
              href="#plate-builder"
              className="btn btn-secondary"
              style={{
                background: 'rgba(250, 248, 245, 0.15)',
                color: '#FAF8F5',
                border: '1px solid rgba(250, 248, 245, 0.35)',
                backdropFilter: 'blur(8px)',
                padding: '16px 30px',
              }}
            >
              <span>Build Your Fuel Plate</span>
            </a>
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}

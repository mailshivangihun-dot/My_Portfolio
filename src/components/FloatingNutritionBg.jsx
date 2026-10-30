import React, { useState, useEffect } from 'react';

/**
 * Dancing 3D Fruits & Vegetables Ambient System
 * Styled with TRANSPARENT theme-matched colors:
 * - Forest Green: rgba(22, 70, 46, ...)
 * - Leaf / Sage: rgba(42, 126, 75, ...)
 * - Citrus / Terracotta: rgba(224, 83, 21, ...)
 * - Berry / Plum: rgba(190, 24, 93, ...)
 * - Gold / Honey: rgba(194, 120, 3, ...)
 * - Hydration / Aqua: rgba(13, 148, 136, ...)
 *
 * Translucent glassmorphic 3D rendering with specular highlights and soft page bleed-through.
 * Dynamic dancing, drifting, and waltzing animations spread across the website canvas.
 */
export default function FloatingNutritionBg() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth - 0.5) * 35;
          const y = (e.clientY / window.innerHeight - 0.5) * 35;
          setMouseOffset({ x, y });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const dancingItems = [
    {
      id: 'avocado-1',
      top: '8%',
      left: '7%',
      width: 40,
      height: 48,
      animClass: 'dance-waltz',
      duration: '11.5s',
      delay: '0s',
      icon: (
        <svg viewBox="0 0 44 52" fill="none" className="fruit-3d-svg">
          <defs>
            <radialGradient id="trAvoSkin" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="rgba(42, 126, 75, 0.48)" />
              <stop offset="65%" stopColor="rgba(22, 70, 46, 0.38)" />
              <stop offset="100%" stopColor="rgba(14, 50, 32, 0.25)" />
            </radialGradient>
            <radialGradient id="trAvoFlesh" cx="45%" cy="45%" r="60%">
              <stop offset="0%" stopColor="rgba(250, 248, 245, 0.45)" />
              <stop offset="35%" stopColor="rgba(232, 245, 235, 0.35)" />
              <stop offset="75%" stopColor="rgba(130, 209, 155, 0.28)" />
              <stop offset="100%" stopColor="rgba(42, 126, 75, 0.35)" />
            </radialGradient>
            <radialGradient id="trAvoSeed" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(246, 214, 155, 0.6)" />
              <stop offset="45%" stopColor="rgba(194, 120, 3, 0.5)" />
              <stop offset="85%" stopColor="rgba(133, 79, 2, 0.38)" />
              <stop offset="100%" stopColor="rgba(74, 42, 1, 0.28)" />
            </radialGradient>
            <filter id="trAvoShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#16462E" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Outer Skin */}
          <path
            d="M22 3C15 3 9 11 9 23C9 36 14 49 22 49C30 49 35 36 35 23C35 11 29 3 22 3Z"
            fill="url(#trAvoSkin)"
            stroke="rgba(22, 70, 46, 0.5)"
            strokeWidth="1.2"
            filter="url(#trAvoShadow)"
          />
          {/* Inner Flesh */}
          <path
            d="M22 6C16.5 6 11.5 13 11.5 23.5C11.5 35 15.5 46.5 22 46.5C28.5 46.5 32.5 35 32.5 23.5C32.5 13 27.5 6 22 6Z"
            fill="url(#trAvoFlesh)"
            stroke="rgba(42, 126, 75, 0.38)"
            strokeWidth="0.8"
          />
          {/* Seed Socket Shadow */}
          <ellipse cx="22" cy="31" rx="8" ry="9.5" fill="rgba(22, 70, 46, 0.16)" />
          {/* 3D Golden Seed */}
          <ellipse
            cx="22"
            cy="29.5"
            rx="7.2"
            ry="8.8"
            fill="url(#trAvoSeed)"
            stroke="rgba(194, 120, 3, 0.55)"
            strokeWidth="0.9"
          />
          {/* Specular 3D Glint */}
          <ellipse cx="19.5" cy="26.5" rx="2.4" ry="3.2" fill="rgba(255, 255, 255, 0.65)" transform="rotate(-15 19.5 26.5)" />
        </svg>
      )
    },
    {
      id: 'citrus-1',
      top: '15%',
      left: '84%',
      width: 42,
      height: 42,
      animClass: 'dance-spin-sway',
      duration: '13s',
      delay: '1.2s',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="fruit-3d-svg">
          <defs>
            <radialGradient id="trCitrusRind" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(255, 143, 90, 0.52)" />
              <stop offset="65%" stopColor="rgba(224, 83, 21, 0.42)" />
              <stop offset="100%" stopColor="rgba(168, 56, 8, 0.3)" />
            </radialGradient>
            <radialGradient id="trCitrusPulp" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 243, 235, 0.35)" />
              <stop offset="35%" stopColor="rgba(253, 207, 181, 0.28)" />
              <stop offset="75%" stopColor="rgba(224, 83, 21, 0.36)" />
              <stop offset="100%" stopColor="rgba(194, 65, 12, 0.4)" />
            </radialGradient>
            <filter id="trCitrusShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#C2410C" floodOpacity="0.15" />
            </filter>
          </defs>
          {/* Outer Rind */}
          <circle
            cx="24"
            cy="24"
            r="21"
            fill="url(#trCitrusRind)"
            stroke="rgba(224, 83, 21, 0.52)"
            strokeWidth="1.2"
            filter="url(#trCitrusShadow)"
          />
          {/* Pith Ring */}
          <circle cx="24" cy="24" r="18" fill="rgba(255, 243, 235, 0.18)" stroke="rgba(255, 243, 235, 0.45)" strokeWidth="0.8" />
          {/* Pulp Core */}
          <circle cx="24" cy="24" r="16.5" fill="url(#trCitrusPulp)" />
          {/* Segment Spokes */}
          <path
            d="M24 7.5V40.5M7.5 24H40.5M12.3 12.3L35.7 35.7M12.3 35.7L35.7 12.3"
            stroke="rgba(255, 255, 255, 0.55)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.8" fill="rgba(255, 255, 255, 0.5)" />
          {/* 3D Rim Glint */}
          <path d="M12 12C15 9 19 8 24 8" stroke="rgba(255, 255, 255, 0.65)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'leaf-1',
      top: '25%',
      left: '20%',
      width: 38,
      height: 44,
      animClass: 'dance-flutter',
      duration: '9.8s',
      delay: '2.5s',
      icon: (
        <svg viewBox="0 0 44 50" fill="none" className="fruit-3d-svg">
          <defs>
            <linearGradient id="trLeafGrad" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="rgba(110, 231, 183, 0.48)" />
              <stop offset="35%" stopColor="rgba(42, 126, 75, 0.4)" />
              <stop offset="85%" stopColor="rgba(22, 70, 46, 0.3)" />
              <stop offset="100%" stopColor="rgba(14, 50, 32, 0.22)" />
            </linearGradient>
            <filter id="trLeafShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#16462E" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Leaf Body */}
          <path
            d="M37 6C37 6 25 5 15 15C5 24 5 36 7 43C9 42 14 39 21 34C31 27 37 17 37 6Z"
            fill="url(#trLeafGrad)"
            stroke="rgba(42, 126, 75, 0.52)"
            strokeWidth="1.2"
            filter="url(#trLeafShadow)"
          />
          {/* Veins */}
          <path d="M9 41C16 34 25 23 34 10" stroke="rgba(194, 228, 202, 0.6)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 32C21 29 25 27 27 24M21 26C26 23 29 20 31 17" stroke="rgba(194, 228, 202, 0.45)" strokeWidth="1.1" strokeLinecap="round" />
          {/* 3D Edge Specular */}
          <path d="M22 13C26 10 32 8 36 6" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'berry-1',
      top: '36%',
      left: '88%',
      width: 40,
      height: 42,
      animClass: 'dance-bounce-bob',
      duration: '10.5s',
      delay: '0.8s',
      icon: (
        <svg viewBox="0 0 46 48" fill="none" className="fruit-3d-svg">
          <defs>
            <radialGradient id="trBerry1" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(244, 114, 182, 0.52)" />
              <stop offset="45%" stopColor="rgba(190, 24, 93, 0.42)" />
              <stop offset="85%" stopColor="rgba(131, 24, 67, 0.3)" />
              <stop offset="100%" stopColor="rgba(80, 7, 36, 0.2)" />
            </radialGradient>
            <radialGradient id="trBerry2" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(251, 207, 232, 0.5)" />
              <stop offset="50%" stopColor="rgba(157, 23, 77, 0.4)" />
              <stop offset="90%" stopColor="rgba(80, 7, 36, 0.22)" />
            </radialGradient>
            <filter id="trBerryShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#831843" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Berry Cluster */}
          <circle
            cx="18"
            cy="28"
            r="10.5"
            fill="url(#trBerry1)"
            stroke="rgba(190, 24, 93, 0.48)"
            strokeWidth="1.1"
            filter="url(#trBerryShadow)"
          />
          <circle
            cx="28"
            cy="22"
            r="9.5"
            fill="url(#trBerry2)"
            stroke="rgba(190, 24, 93, 0.48)"
            strokeWidth="1.1"
            filter="url(#trBerryShadow)"
          />
          <circle
            cx="20"
            cy="17"
            r="8"
            fill="url(#trBerry1)"
            stroke="rgba(190, 24, 93, 0.48)"
            strokeWidth="1"
          />
          {/* Stem */}
          <path d="M20 10C22 6 26 4 29 4" stroke="rgba(42, 126, 75, 0.6)" strokeWidth="1.8" strokeLinecap="round" />
          {/* Highlights */}
          <ellipse cx="15.5" cy="24.5" rx="2.5" ry="1.8" fill="rgba(255, 255, 255, 0.6)" transform="rotate(-20 15.5 24.5)" />
          <ellipse cx="26" cy="18.5" rx="2.2" ry="1.5" fill="rgba(255, 255, 255, 0.6)" transform="rotate(-20 26 18.5)" />
        </svg>
      )
    },
    {
      id: 'carrot-1',
      top: '47%',
      left: '6%',
      width: 36,
      height: 48,
      animClass: 'dance-tilt-swirl',
      duration: '12s',
      delay: '1.8s',
      icon: (
        <svg viewBox="0 0 42 54" fill="none" className="fruit-3d-svg">
          <defs>
            <linearGradient id="trCarrotBody" x1="20%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="rgba(251, 146, 60, 0.52)" />
              <stop offset="35%" stopColor="rgba(224, 83, 21, 0.42)" />
              <stop offset="75%" stopColor="rgba(194, 65, 12, 0.3)" />
              <stop offset="100%" stopColor="rgba(124, 45, 18, 0.2)" />
            </linearGradient>
            <filter id="trCarrotShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#C2410C" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Carrot Greens */}
          <path
            d="M21 14C19 8 14 4 11 3M21 14C21 7 21 3 22 2M21 14C23 8 27 4 30 3"
            stroke="rgba(42, 126, 75, 0.6)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Tapered Body */}
          <path
            d="M14 14C17 13 28 13 28 14C30 20 26 38 22 51C21 51.5 20.5 51.5 20 51C16 38 12 20 14 14Z"
            fill="url(#trCarrotBody)"
            stroke="rgba(224, 83, 21, 0.5)"
            strokeWidth="1.2"
            filter="url(#trCarrotShadow)"
          />
          {/* Subtle Creases */}
          <path
            d="M16 22C19 23 23 23 26 22M17 30C20 31 23 31 25 30M19 38C21 39 23 39 24 38"
            stroke="rgba(124, 45, 18, 0.35)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Specular Ridge */}
          <path d="M16 16C17 24 18 35 19 44" stroke="rgba(253, 207, 181, 0.55)" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'droplet-1',
      top: '56%',
      left: '75%',
      width: 34,
      height: 42,
      animClass: 'dance-drift-glide',
      duration: '11.5s',
      delay: '3s',
      icon: (
        <svg viewBox="0 0 40 50" fill="none" className="fruit-3d-svg">
          <defs>
            <linearGradient id="trDropGrad" x1="30%" y1="10%" x2="70%" y2="95%">
              <stop offset="0%" stopColor="rgba(153, 246, 228, 0.55)" />
              <stop offset="35%" stopColor="rgba(45, 212, 191, 0.42)" />
              <stop offset="75%" stopColor="rgba(13, 148, 136, 0.35)" />
              <stop offset="100%" stopColor="rgba(15, 118, 110, 0.22)" />
            </linearGradient>
            <filter id="trDropShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#0D9488" floodOpacity="0.15" />
            </filter>
          </defs>
          {/* Water Droplet */}
          <path
            d="M20 5C20 5 6 21 6 31C6 38.7 12.3 45 20 45C27.7 45 34 38.7 34 31C34 21 20 5 20 5Z"
            fill="url(#trDropGrad)"
            stroke="rgba(13, 148, 136, 0.5)"
            strokeWidth="1.2"
            filter="url(#trDropShadow)"
          />
          {/* Internal Reflection Curve */}
          <path d="M13 22C10 26 9.5 31 10.5 35" stroke="rgba(255, 255, 255, 0.65)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="18" r="1.8" fill="rgba(255, 255, 255, 0.75)" />
        </svg>
      )
    },
    {
      id: 'grain-1',
      top: '68%',
      left: '14%',
      width: 40,
      height: 48,
      animClass: 'dance-waltz',
      duration: '12.5s',
      delay: '1.5s',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="fruit-3d-svg">
          <defs>
            <linearGradient id="trGrainGrad" x1="20%" y1="10%" x2="80%" y2="90%">
              <stop offset="0%" stopColor="rgba(246, 214, 155, 0.55)" />
              <stop offset="45%" stopColor="rgba(194, 120, 3, 0.45)" />
              <stop offset="85%" stopColor="rgba(161, 98, 7, 0.3)" />
              <stop offset="100%" stopColor="rgba(105, 59, 1, 0.2)" />
            </linearGradient>
            <filter id="trGrainShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#A16207" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Stem */}
          <path d="M14 38L32 10" stroke="rgba(194, 120, 3, 0.55)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Grain Kernels */}
          <ellipse
            cx="28"
            cy="15"
            rx="3.8"
            ry="6"
            transform="rotate(35 28 15)"
            fill="url(#trGrainGrad)"
            stroke="rgba(194, 120, 3, 0.5)"
            strokeWidth="1"
            filter="url(#trGrainShadow)"
          />
          <ellipse
            cx="22"
            cy="19"
            rx="3.8"
            ry="6"
            transform="rotate(-35 22 19)"
            fill="url(#trGrainGrad)"
            stroke="rgba(194, 120, 3, 0.5)"
            strokeWidth="1"
            filter="url(#trGrainShadow)"
          />
          <ellipse
            cx="25"
            cy="24"
            rx="3.8"
            ry="6"
            transform="rotate(35 25 24)"
            fill="url(#trGrainGrad)"
            stroke="rgba(194, 120, 3, 0.5)"
            strokeWidth="1"
            filter="url(#trGrainShadow)"
          />
          <ellipse
            cx="19"
            cy="28"
            rx="3.8"
            ry="6"
            transform="rotate(-35 19 28)"
            fill="url(#trGrainGrad)"
            stroke="rgba(194, 120, 3, 0.5)"
            strokeWidth="1"
            filter="url(#trGrainShadow)"
          />
          <circle cx="28" cy="13" r="1.1" fill="rgba(255, 255, 255, 0.6)" />
          <circle cx="22" cy="17" r="1.1" fill="rgba(255, 255, 255, 0.6)" />
        </svg>
      )
    },
    {
      id: 'apple-1',
      top: '77%',
      left: '85%',
      width: 40,
      height: 44,
      animClass: 'dance-bounce-bob',
      duration: '10.2s',
      delay: '2.1s',
      icon: (
        <svg viewBox="0 0 46 50" fill="none" className="fruit-3d-svg">
          <defs>
            <radialGradient id="trAppleGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(244, 114, 182, 0.5)" />
              <stop offset="35%" stopColor="rgba(190, 24, 93, 0.4)" />
              <stop offset="85%" stopColor="rgba(131, 24, 67, 0.28)" />
              <stop offset="100%" stopColor="rgba(74, 4, 32, 0.18)" />
            </radialGradient>
            <filter id="trAppleShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#831843" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Apple / Pomegranate Contour */}
          <path
            d="M23 11C18 7 8 10 7 22C6 33 13 46 21 47C22.5 47.2 23.5 47.2 25 47C33 46 40 33 39 22C38 10 28 7 23 11Z"
            fill="url(#trAppleGrad)"
            stroke="rgba(190, 24, 93, 0.52)"
            strokeWidth="1.2"
            filter="url(#trAppleShadow)"
          />
          {/* Stem & Leaf */}
          <path d="M23 12C23.5 8 26 5 29 4" stroke="rgba(61, 36, 14, 0.55)" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M25 8C30 5 36 7 36 7C36 7 35 12 30 13C25 14 25 8 25 8Z"
            fill="rgba(42, 126, 75, 0.48)"
            stroke="rgba(42, 126, 75, 0.55)"
            strokeWidth="0.8"
          />
          {/* Specular 3D Highlight */}
          <ellipse cx="14" cy="18" rx="3.5" ry="6" fill="rgba(255, 255, 255, 0.5)" transform="rotate(-25 14 18)" />
        </svg>
      )
    },
    {
      id: 'leaf-2',
      top: '85%',
      left: '9%',
      width: 36,
      height: 42,
      animClass: 'dance-spin-sway',
      duration: '14s',
      delay: '0.4s',
      icon: (
        <svg viewBox="0 0 44 50" fill="none" className="fruit-3d-svg">
          <defs>
            <linearGradient id="trLeafGrad2" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="rgba(194, 228, 202, 0.52)" />
              <stop offset="40%" stopColor="rgba(42, 126, 75, 0.38)" />
              <stop offset="85%" stopColor="rgba(22, 70, 46, 0.28)" />
              <stop offset="100%" stopColor="rgba(14, 50, 32, 0.2)" />
            </linearGradient>
            <filter id="trLeafShadow2" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#16462E" floodOpacity="0.14" />
            </filter>
          </defs>
          <path
            d="M37 6C37 6 25 5 15 15C5 24 5 36 7 43C9 42 14 39 21 34C31 27 37 17 37 6Z"
            fill="url(#trLeafGrad2)"
            stroke="rgba(42, 126, 75, 0.48)"
            strokeWidth="1.2"
            filter="url(#trLeafShadow2)"
          />
          <path d="M9 41C16 34 25 23 34 10" stroke="rgba(194, 228, 202, 0.58)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M22 13C26 10 32 8 36 6" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'citrus-2',
      top: '91%',
      left: '66%',
      width: 38,
      height: 38,
      animClass: 'dance-flutter',
      duration: '11s',
      delay: '2.8s',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="fruit-3d-svg">
          <defs>
            <radialGradient id="trCitrusRind2" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(246, 214, 155, 0.52)" />
              <stop offset="65%" stopColor="rgba(194, 120, 3, 0.4)" />
              <stop offset="100%" stopColor="rgba(133, 79, 2, 0.28)" />
            </radialGradient>
            <radialGradient id="trCitrusPulp2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(254, 247, 234, 0.3)" />
              <stop offset="40%" stopColor="rgba(246, 214, 155, 0.25)" />
              <stop offset="85%" stopColor="rgba(194, 120, 3, 0.32)" />
              <stop offset="100%" stopColor="rgba(133, 79, 2, 0.35)" />
            </radialGradient>
            <filter id="trCitrusShadow2" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#854F02" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* Golden Citrus Disc */}
          <circle
            cx="24"
            cy="24"
            r="21"
            fill="url(#trCitrusRind2)"
            stroke="rgba(194, 120, 3, 0.5)"
            strokeWidth="1.2"
            filter="url(#trCitrusShadow2)"
          />
          <circle cx="24" cy="24" r="18" fill="rgba(255, 251, 235, 0.16)" stroke="rgba(255, 251, 235, 0.4)" strokeWidth="0.8" />
          <circle cx="24" cy="24" r="16.5" fill="url(#trCitrusPulp2)" />
          <path
            d="M24 7.5V40.5M7.5 24H40.5M12.3 12.3L35.7 35.7M12.3 35.7L35.7 12.3"
            stroke="rgba(255, 251, 235, 0.55)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.8" fill="rgba(255, 251, 235, 0.5)" />
          <path d="M12 12C15 9 19 8 24 8" stroke="rgba(255, 255, 255, 0.65)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    }
  ];

  return (
    <div className="dancing-fruits-system" aria-hidden="true">
      {/* Soft Biophilic Ambient Light Glows */}
      <div
        className="ambient-glow glow-top"
        style={{
          transform: `translate(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.3}px)`
        }}
      />
      <div
        className="ambient-glow glow-mid"
        style={{
          transform: `translate(${-mouseOffset.x * 0.35}px, ${-mouseOffset.y * 0.35}px)`
        }}
      />
      <div
        className="ambient-glow glow-bottom"
        style={{
          transform: `translate(${mouseOffset.x * 0.3}px, ${-mouseOffset.y * 0.25}px)`
        }}
      />

      {/* Dancing 3D Fruits & Vegetables Floating Across the Canvas */}
      {dancingItems.map((item) => (
        <div
          key={item.id}
          className={`dancing-fruit-pod ${item.animClass}`}
          style={{
            top: item.top,
            left: item.left,
            width: `${item.width}px`,
            height: `${item.height}px`,
            animationDuration: item.duration,
            animationDelay: item.delay,
            transform: `translate(${mouseOffset.x * 0.5}px, ${mouseOffset.y * 0.4}px)`
          }}
        >
          <div className="fruit-3d-body">
            {item.icon}
          </div>
        </div>
      ))}

      <style>{`
        .dancing-fruits-system {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }

        /* Ambient Glow Layers */
        .ambient-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(110px);
          opacity: 0.18;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .glow-top {
          top: -100px;
          right: -80px;
          width: 580px;
          height: 580px;
          background: radial-gradient(circle, rgba(222, 200, 154, 0.35) 0%, transparent 70%);
        }

        .glow-mid {
          top: 42%;
          left: -120px;
          width: 620px;
          height: 620px;
          background: radial-gradient(circle, rgba(42, 126, 75, 0.18) 0%, transparent 70%);
        }

        .glow-bottom {
          bottom: -80px;
          right: 12%;
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, rgba(194, 120, 3, 0.18) 0%, transparent 70%);
        }

        /* Base Dancing Fruit Pod with Elegant Theme-Matched Transparency */
        .dancing-fruit-pod {
          position: absolute;
          pointer-events: auto;
          perspective: 800px;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
          opacity: 0.62;
        }

        .fruit-3d-body {
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease;
          cursor: pointer;
        }

        .fruit-3d-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        /* Interactive Hover: Playful Jump & Illumination */
        .dancing-fruit-pod:hover {
          opacity: 0.92;
          z-index: 10;
        }

        .dancing-fruit-pod:hover .fruit-3d-body {
          transform: scale(1.22) rotateY(180deg) translateY(-8px) !important;
          filter: drop-shadow(0 14px 24px rgba(22, 70, 46, 0.22));
        }

        /* =====================================================================
           DANCING & TRAVELING ANIMATIONS: SPREADING ALL OVER THE CANVAS
           ===================================================================== */

        /* 1. Dance Waltz: Wide elliptical wandering with rhythmic sway */
        .dance-waltz {
          animation: animDanceWaltz ease-in-out infinite alternate;
        }
        @keyframes animDanceWaltz {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) rotateX(4deg) scale(1);
          }
          25% {
            transform: translate3d(45px, -32px, 0) rotate(14deg) rotateX(12deg) scale(1.08);
          }
          50% {
            transform: translate3d(-35px, -65px, 0) rotate(-10deg) rotateY(16deg) scale(0.95);
          }
          75% {
            transform: translate3d(55px, -24px, 0) rotate(18deg) rotateX(-10deg) scale(1.05);
          }
          100% {
            transform: translate3d(-20px, 42px, 0) rotate(-12deg) rotateY(-14deg) scale(0.98);
          }
        }

        /* 2. Dance Spin & Sway: Spiraling drift with continuous 3D tilt */
        .dance-spin-sway {
          animation: animDanceSpinSway ease-in-out infinite alternate;
        }
        @keyframes animDanceSpinSway {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) rotateY(0deg) scale(0.96);
          }
          30% {
            transform: translate3d(-55px, -45px, 0) rotate(-22deg) rotateY(25deg) scale(1.1);
          }
          60% {
            transform: translate3d(40px, -75px, 0) rotate(16deg) rotateX(18deg) scale(0.94);
          }
          100% {
            transform: translate3d(-30px, 35px, 0) rotate(-14deg) rotateY(-20deg) scale(1.04);
          }
        }

        /* 3. Dance Flutter: High-energy dancing flutter with side-to-side zig-zag */
        .dance-flutter {
          animation: animDanceFlutter ease-in-out infinite alternate;
        }
        @keyframes animDanceFlutter {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) rotateX(0deg);
          }
          20% {
            transform: translate3d(38px, -25px, 0) rotate(15deg) rotateX(15deg) scale(1.06);
          }
          40% {
            transform: translate3d(-42px, -50px, 0) rotate(-18deg) rotateY(-18deg) scale(0.95);
          }
          65% {
            transform: translate3d(50px, -70px, 0) rotate(24deg) rotateX(-14deg) scale(1.08);
          }
          85% {
            transform: translate3d(-28px, -30px, 0) rotate(-10deg) rotateY(12deg) scale(1);
          }
          100% {
            transform: translate3d(15px, 30px, 0) rotate(8deg) rotateX(6deg) scale(0.96);
          }
        }

        /* 4. Dance Bounce & Bob: Joyful vertical bouncing and diagonal leaping */
        .dance-bounce-bob {
          animation: animDanceBounceBob ease-in-out infinite alternate;
        }
        @keyframes animDanceBounceBob {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate3d(-35px, -55px, 0) rotate(-16deg) scale(1.12);
          }
          50% {
            transform: translate3d(48px, -30px, 0) rotate(20deg) scale(0.93);
          }
          75% {
            transform: translate3d(-25px, -80px, 0) rotate(-12deg) scale(1.06);
          }
          100% {
            transform: translate3d(30px, 20px, 0) rotate(10deg) scale(0.98);
          }
        }

        /* 5. Dance Tilt Swirl: Gliding swoops across broad paths */
        .dance-tilt-swirl {
          animation: animDanceTiltSwirl ease-in-out infinite alternate;
        }
        @keyframes animDanceTiltSwirl {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) rotateY(0deg);
          }
          33% {
            transform: translate3d(60px, -40px, 0) rotate(25deg) rotateX(20deg) scale(1.08);
          }
          66% {
            transform: translate3d(-45px, -85px, 0) rotate(-20deg) rotateY(-22deg) scale(0.94);
          }
          100% {
            transform: translate3d(25px, 45px, 0) rotate(12deg) rotateX(-12deg) scale(1.02);
          }
        }

        /* 6. Dance Drift & Glide: Serene floating glide across the horizon */
        .dance-drift-glide {
          animation: animDanceDriftGlide ease-in-out infinite alternate;
        }
        @keyframes animDanceDriftGlide {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          30% {
            transform: translate3d(-65px, -35px, 0) rotate(-15deg) rotateX(15deg) scale(1.07);
          }
          70% {
            transform: translate3d(45px, -60px, 0) rotate(20deg) rotateY(-18deg) scale(0.95);
          }
          100% {
            transform: translate3d(-20px, 35px, 0) rotate(-8deg) scale(1.03);
          }
        }

        /* Mobile Optimization: gently scale down so reading remains crystal-clear */
        @media (max-width: 768px) {
          .dancing-fruit-pod {
            transform: scale(0.72) !important;
            opacity: 0.52;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dancing-fruit-pod,
          .ambient-glow {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

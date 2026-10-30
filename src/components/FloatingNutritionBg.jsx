import React, { useState, useEffect } from 'react';

/**
 * Botanical & Nutrition Sketch Ambient System
 * Optimized for macOS, Retina Displays & Safari (WebKit).
 *
 * Scoped EXCLUSIVELY to the 1st section (Hero Showcase):
 * - Positioned absolutely within the hero stage to frame the central story card
 * - Clean hand-drawn architectural/botanical sketch line-art in signature Forest Green
 * - 0 colors: pure monochrome ink matching the website's linen theme
 * - Zero heavy SVG feDropShadow filters (prevents WebKit/Safari GPU throttling and flickering)
 * - Hardware-accelerated 3D parallax, waltz, and floating wander
 */
export default function FloatingNutritionBg() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth - 0.5) * 32;
          const y = (e.clientY / window.innerHeight - 0.5) * 32;
          setMouseOffset({ x, y });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const sketchItems = [
    {
      id: 'avocado-sketch',
      top: '10%',
      left: '6%',
      width: 44,
      height: 52,
      animClass: 'dance-waltz',
      duration: '12s',
      delay: '0s',
      icon: (
        <svg viewBox="0 0 48 54" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Outer Avocado Skin Contour */}
          <path
            d="M24 4C16.5 4 10 12.5 10 25C10 38.5 15.5 50 24 50C32.5 50 38 38.5 38 25C38 12.5 31.5 4 24 4Z"
            className="sketch-outline"
          />
          {/* Inner Flesh Margin Contour */}
          <path
            d="M24 7C17.5 7 12.5 14.5 12.5 25.5C12.5 37 17 47.5 24 47.5C31 47.5 35.5 37 35.5 25.5C35.5 14.5 30.5 7 24 7Z"
            className="sketch-guide"
          />
          {/* Central Pit / Seed Socket Outline */}
          <ellipse cx="24" cy="32" rx="8" ry="9.5" className="sketch-accent" />
          {/* Contoured 3D Seed Hatching */}
          <path d="M19 28C21 26 27 26 29 28M18 32C20 30 28 30 30 32M19 36C21 34 27 34 29 36" className="sketch-detail" />
          <path d="M22 25C22 29 22 35 22 39M26 25C26 29 26 35 26 39" className="sketch-fine" />
          {/* Top Stem Attachment Nodule */}
          <path d="M22.5 4C23 2 25 2 25.5 4" className="sketch-accent" />
        </svg>
      )
    },
    {
      id: 'citrus-sketch-1',
      top: '12%',
      left: '86%',
      width: 44,
      height: 44,
      animClass: 'dance-spin-sway',
      duration: '13.5s',
      delay: '1.2s',
      icon: (
        <svg viewBox="0 0 50 50" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Outer Rind Circle */}
          <circle cx="25" cy="25" r="22" className="sketch-outline" />
          {/* Concentric Pith Margin */}
          <circle cx="25" cy="25" r="19" className="sketch-guide" />
          {/* Central Core Circle */}
          <circle cx="25" cy="25" r="3.2" className="sketch-accent" />
          {/* Radiating Segment Spokes */}
          <path
            d="M25 6V21.8M25 28.2V44M6 25H21.8M28.2 25H44M11.6 11.6L22.7 22.7M27.3 27.3L38.4 38.4M11.6 38.4L22.7 27.3M27.3 22.7L38.4 11.6"
            className="sketch-detail"
          />
          {/* Delicate Pulp Contours */}
          <path d="M22 13C23 10 27 10 28 13M13 22C10 23 10 27 13 28M37 22C40 23 40 27 37 28M22 37C23 40 27 40 28 37" className="sketch-fine" />
          {/* Rind Texture Stippling */}
          <circle cx="16" cy="7" r="0.8" className="sketch-stipple" />
          <circle cx="34" cy="7" r="0.8" className="sketch-stipple" />
          <circle cx="43" cy="18" r="0.8" className="sketch-stipple" />
          <circle cx="7" cy="32" r="0.8" className="sketch-stipple" />
        </svg>
      )
    },
    {
      id: 'leaf-sketch-1',
      top: '28%',
      left: '8%',
      width: 42,
      height: 48,
      animClass: 'dance-flutter',
      duration: '10s',
      delay: '2.5s',
      icon: (
        <svg viewBox="0 0 46 52" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Botanical Leaf Silhouette */}
          <path
            d="M39 6C39 6 26 5 15 15C4 25 5 37 7 45C9 43 15 39 22 34C32 27 39 17 39 6Z"
            className="sketch-outline"
          />
          {/* Central Midrib Spine */}
          <path d="M7 45C16 36 26 23 38 7" className="sketch-accent" />
          {/* Lateral Secondary Veins */}
          <path
            d="M14 36C18 33 22 31 25 28M19 29C24 26 28 23 31 19M24 22C28 19 32 16 35 12M11 41C13 39 16 38 18 36"
            className="sketch-detail"
          />
          {/* Fine Intercostal Veins */}
          <path
            d="M16 36C14 33 13 30 13 28M21 29C19 25 18 22 19 19M27 21C25 18 24 15 26 13"
            className="sketch-fine"
          />
        </svg>
      )
    },
    {
      id: 'berry-sketch',
      top: '32%',
      left: '87%',
      width: 44,
      height: 46,
      animClass: 'dance-bounce-bob',
      duration: '11s',
      delay: '0.8s',
      icon: (
        <svg viewBox="0 0 48 50" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Botanical Twig Stalk */}
          <path d="M22 6C23.5 11 26 14 30 16M22 11C18 14 15 17 14 20" className="sketch-accent" />
          {/* Left Berry */}
          <circle cx="17" cy="30" r="10" className="sketch-outline" />
          <path d="M12 28C13 25 17 24 19 26M13 32C15 31 19 31 20 33" className="sketch-fine" />
          <path d="M16 37L17 38.5L18 37" className="sketch-detail" />
          {/* Right Berry */}
          <circle cx="29" cy="24" r="9" className="sketch-outline" />
          <path d="M25 22C26 20 29 19 31 21M26 26C27 24 31 24 32 26" className="sketch-fine" />
          <path d="M28 30L29 31.5L30 30" className="sketch-detail" />
          {/* Top Center Berry */}
          <circle cx="21" cy="18" r="7.5" className="sketch-outline" />
          <path d="M18 16C19 14 22 14 23 15" className="sketch-fine" />
        </svg>
      )
    },
    {
      id: 'carrot-sketch',
      top: '48%',
      left: '6%',
      width: 40,
      height: 52,
      animClass: 'dance-tilt-swirl',
      duration: '12.5s',
      delay: '1.8s',
      icon: (
        <svg viewBox="0 0 44 56" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Feathery Leaf Tops */}
          <path
            d="M22 15C19 8 13 4 10 3M17 9C14 7 11 7 8 8M22 15C22 7 23 3 24 2M22 8C24 6 25 4 27 3M22 15C25 9 30 5 33 4M26 10C29 8 32 9 34 10"
            className="sketch-detail"
          />
          {/* Tapered Root Body */}
          <path
            d="M14 15C17 14 27 14 30 15C32 21 28 39 23 52C22.5 53 21.5 53 21 52C16 39 12 21 14 15Z"
            className="sketch-outline"
          />
          {/* Growth Striation Rings */}
          <path
            d="M16 23C18 24 24 24 27 23M17 31C19 32 24 32 26 31M19 39C21 40 23 40 24 39M20 46C21 46.5 22 46.5 23 46"
            className="sketch-detail"
          />
          <path d="M16 18C17 26 18 36 20 46" className="sketch-guide" />
        </svg>
      )
    },
    {
      id: 'droplet-sketch',
      top: '50%',
      left: '86%',
      width: 38,
      height: 48,
      animClass: 'dance-drift-glide',
      duration: '11.8s',
      delay: '3s',
      icon: (
        <svg viewBox="0 0 42 52" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Pure Teardrop Contour */}
          <path
            d="M21 5C21 5 7 22 7 32C7 39.7 13.3 46 21 46C28.7 46 35 39.7 35 32C35 22 21 5 21 5Z"
            className="sketch-outline"
          />
          {/* Internal Reflection Curve */}
          <path
            d="M14 23C11 27 10.5 32 11.5 37C12.2 40 14.5 42 17 43"
            className="sketch-accent"
          />
          {/* Specular Glint Sketch */}
          <path d="M17 17C18.5 15 20.5 14 21 13" className="sketch-detail" />
          <circle cx="17.5" cy="19.5" r="1.4" className="sketch-detail" />
        </svg>
      )
    },
    {
      id: 'grain-sketch',
      top: '68%',
      left: '9%',
      width: 44,
      height: 52,
      animClass: 'dance-waltz',
      duration: '13s',
      delay: '1.5s',
      icon: (
        <svg viewBox="0 0 48 52" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Central Wheat Stem */}
          <path d="M14 42L34 8" className="sketch-accent" />
          {/* Paired Grain Spikelets & Awns */}
          <ellipse cx="29" cy="14" rx="3.6" ry="6" transform="rotate(35 29 14)" className="sketch-outline" />
          <path d="M29 9L35 3" className="sketch-detail" />
          <ellipse cx="23" cy="18" rx="3.6" ry="6" transform="rotate(-35 23 18)" className="sketch-outline" />
          <path d="M23 13L17 7" className="sketch-detail" />
          <ellipse cx="26" cy="24" rx="3.6" ry="6" transform="rotate(35 26 24)" className="sketch-outline" />
          <path d="M26 19L32 13" className="sketch-detail" />
          <ellipse cx="20" cy="28" rx="3.6" ry="6" transform="rotate(-35 20 28)" className="sketch-outline" />
          <path d="M20 23L14 17" className="sketch-detail" />
          <ellipse cx="23" cy="34" rx="3.6" ry="6" transform="rotate(35 23 34)" className="sketch-outline" />
          <path d="M23 29L29 23" className="sketch-detail" />
        </svg>
      )
    },
    {
      id: 'apple-sketch',
      top: '70%',
      left: '86%',
      width: 44,
      height: 48,
      animClass: 'dance-bounce-bob',
      duration: '10.8s',
      delay: '2.1s',
      icon: (
        <svg viewBox="0 0 46 52" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Indented Botanical Apple Silhouette */}
          <path
            d="M23 12C18 8 7 11 6 23C5 34 12 47 21 48C22.5 48.2 23.5 48.2 25 48C34 47 41 34 40 23C39 11 28 8 23 12Z"
            className="sketch-outline"
          />
          {/* Wooden Stem Pedicel */}
          <path d="M23 13C23.5 8 26.5 5 30 4" className="sketch-accent" />
          {/* Attached Foliage Leaf */}
          <path
            d="M25 8C30 5 36 7 36 7C36 7 35 12 30 13C25 14 25 8 25 8Z"
            className="sketch-detail"
          />
          <path d="M25 8L34 8" className="sketch-fine" />
          {/* Spherical Volume Hatching */}
          <path d="M12 21C11 26 12 34 16 41" className="sketch-detail" />
          <path d="M16 19C15 23 16 30 19 36" className="sketch-fine" />
        </svg>
      )
    },
    {
      id: 'herb-sketch-2',
      top: '84%',
      left: '7%',
      width: 40,
      height: 48,
      animClass: 'dance-spin-sway',
      duration: '14.5s',
      delay: '0.4s',
      icon: (
        <svg viewBox="0 0 44 52" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Slender Herb Stem */}
          <path d="M22 47V6" className="sketch-accent" />
          {/* Opposite Needle Leaves */}
          <path d="M22 38C15 36 10 32 8 28" className="sketch-detail" />
          <path d="M22 38C29 36 34 32 36 28" className="sketch-detail" />
          <path d="M22 28C14 26 10 21 9 17" className="sketch-detail" />
          <path d="M22 28C30 26 34 21 35 17" className="sketch-detail" />
          <path d="M22 18C16 16 13 12 12 8" className="sketch-detail" />
          <path d="M22 18C28 16 31 12 32 8" className="sketch-detail" />
          <path d="M22 8C20 6 21 4 22 3C23 4 24 6 22 8Z" className="sketch-outline" />
        </svg>
      )
    },
    {
      id: 'beet-sketch',
      top: '86%',
      left: '87%',
      width: 42,
      height: 50,
      animClass: 'dance-flutter',
      duration: '11.5s',
      delay: '2.8s',
      icon: (
        <svg viewBox="0 0 46 54" fill="none" className="sketch-svg" shapeRendering="geometricPrecision">
          {/* Botanical Bulb Silhouette */}
          <path
            d="M23 15C14 15 8 23 8 32C8 40 17 46 22 51C22.5 51.5 23.5 51.5 24 51C29 46 38 40 38 32C38 23 32 15 23 15Z"
            className="sketch-outline"
          />
          {/* Slender Taproot Tail */}
          <path d="M23 51C23 53 24 55 25 56" className="sketch-accent" />
          {/* Crown Leaf Stems */}
          <path d="M20 15C18 10 16 6 12 4M23 15C23 8 24 4 25 2M26 15C28 10 30 6 34 4" className="sketch-detail" />
          {/* Natural Soil Striation Rings */}
          <path d="M12 28C16 30 30 30 34 28" className="sketch-detail" />
          <path d="M14 36C17 38 29 38 32 36" className="sketch-detail" />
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
          transform: `translate3d(${mouseOffset.x * 0.35}px, ${mouseOffset.y * 0.25}px, 0)`,
          WebkitTransform: `translate3d(${mouseOffset.x * 0.35}px, ${mouseOffset.y * 0.25}px, 0)`
        }}
      />
      <div
        className="ambient-glow glow-mid"
        style={{
          transform: `translate3d(${-mouseOffset.x * 0.3}px, ${-mouseOffset.y * 0.3}px, 0)`,
          WebkitTransform: `translate3d(${-mouseOffset.x * 0.3}px, ${-mouseOffset.y * 0.3}px, 0)`
        }}
      />
      <div
        className="ambient-glow glow-bottom"
        style={{
          transform: `translate3d(${mouseOffset.x * 0.25}px, ${-mouseOffset.y * 0.2}px, 0)`,
          WebkitTransform: `translate3d(${mouseOffset.x * 0.25}px, ${-mouseOffset.y * 0.2}px, 0)`
        }}
      />

      {/* Dancing Botanical Sketch Elements Floating Across the 1st Section Canvas */}
      {sketchItems.map((item) => (
        <div
          key={item.id}
          className={`dancing-sketch-pod ${item.animClass}`}
          style={{
            top: item.top,
            left: item.left,
            width: `${item.width}px`,
            height: `${item.height}px`,
            animationDuration: item.duration,
            WebkitAnimationDuration: item.duration,
            animationDelay: item.delay,
            WebkitAnimationDelay: item.delay,
            transform: `translate3d(${mouseOffset.x * 0.45}px, ${mouseOffset.y * 0.35}px, 0)`,
            WebkitTransform: `translate3d(${mouseOffset.x * 0.45}px, ${mouseOffset.y * 0.35}px, 0)`
          }}
        >
          <div className="sketch-body">
            {item.icon}
          </div>
        </div>
      ))}

      <style>{`
        .dancing-fruits-system {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
        }

        /* Ambient Glow Layers - Mac/Safari GPU Accelerated */
        .ambient-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(100px);
          -webkit-filter: blur(100px);
          opacity: 0.16;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          will-change: transform;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), -webkit-transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .glow-top {
          top: -80px;
          right: -80px;
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, rgba(222, 200, 154, 0.3) 0%, transparent 70%);
        }

        .glow-mid {
          top: 40%;
          left: -100px;
          width: 540px;
          height: 540px;
          background: radial-gradient(circle, rgba(42, 126, 75, 0.15) 0%, transparent 70%);
        }

        .glow-bottom {
          bottom: -60px;
          right: 8%;
          width: 480px;
          height: 480px;
          background: radial-gradient(circle, rgba(194, 120, 3, 0.15) 0%, transparent 70%);
        }

        /* Base Dancing Sketch Pod - Fully Monochromatic Theme Matching */
        .dancing-sketch-pod {
          position: absolute;
          pointer-events: auto;
          -webkit-perspective: 800px;
          perspective: 800px;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          will-change: transform;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
          opacity: 0.54;
        }

        .sketch-body {
          width: 100%;
          height: 100%;
          -webkit-transform-style: preserve-3d;
          transform-style: preserve-3d;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), -webkit-transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease;
          cursor: pointer;
          filter: drop-shadow(0 4px 10px rgba(22, 70, 46, 0.08));
          -webkit-filter: drop-shadow(0 4px 10px rgba(22, 70, 46, 0.08));
        }

        .sketch-svg {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }

        /* Pure Botanical Sketch Stroke Definitions (No Colors / Strict Theme Match) */
        .sketch-outline {
          stroke: rgba(22, 70, 46, 0.72);
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          vector-effect: non-scaling-stroke;
        }

        .sketch-accent {
          stroke: rgba(22, 70, 46, 0.65);
          stroke-width: 1.35;
          stroke-linecap: round;
          stroke-linejoin: round;
          vector-effect: non-scaling-stroke;
        }

        .sketch-detail {
          stroke: rgba(22, 70, 46, 0.44);
          stroke-width: 1.05;
          stroke-linecap: round;
          stroke-linejoin: round;
          vector-effect: non-scaling-stroke;
        }

        .sketch-guide {
          stroke: rgba(22, 70, 46, 0.32);
          stroke-width: 0.9;
          stroke-dasharray: 2.5 2;
          stroke-linecap: round;
          vector-effect: non-scaling-stroke;
        }

        .sketch-fine {
          stroke: rgba(22, 70, 46, 0.28);
          stroke-width: 0.8;
          stroke-linecap: round;
          vector-effect: non-scaling-stroke;
        }

        .sketch-stipple {
          fill: rgba(22, 70, 46, 0.45);
        }

        /* Interactive Hover: Crisp Lift & Ink Deepening */
        .dancing-sketch-pod:hover {
          opacity: 0.92;
          z-index: 10;
        }

        .dancing-sketch-pod:hover .sketch-body {
          -webkit-transform: scale(1.2) rotateY(180deg) translateY(-6px) !important;
          transform: scale(1.2) rotateY(180deg) translateY(-6px) !important;
          filter: drop-shadow(0 10px 20px rgba(22, 70, 46, 0.16));
          -webkit-filter: drop-shadow(0 10px 20px rgba(22, 70, 46, 0.16));
        }

        .dancing-sketch-pod:hover .sketch-outline {
          stroke: rgba(22, 70, 46, 0.95);
        }

        .dancing-sketch-pod:hover .sketch-accent {
          stroke: rgba(22, 70, 46, 0.85);
        }

        /* =====================================================================
           DANCING & TRAVELING ANIMATIONS: WEB-KIT & MAC SAFARI OPTIMIZED
           ===================================================================== */

        /* 1. Dance Waltz */
        .dance-waltz {
          -webkit-animation: animDanceWaltz ease-in-out infinite alternate;
          animation: animDanceWaltz ease-in-out infinite alternate;
        }
        @-webkit-keyframes animDanceWaltz {
          0% {
            -webkit-transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          25% {
            -webkit-transform: translate3d(36px, -24px, 0) rotate(12deg) scale(1.06);
          }
          50% {
            -webkit-transform: translate3d(-26px, -45px, 0) rotate(-8deg) scale(0.96);
          }
          75% {
            -webkit-transform: translate3d(40px, -18px, 0) rotate(16deg) scale(1.04);
          }
          100% {
            -webkit-transform: translate3d(-16px, 30px, 0) rotate(-10deg) scale(0.98);
          }
        }
        @keyframes animDanceWaltz {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate3d(36px, -24px, 0) rotate(12deg) scale(1.06);
          }
          50% {
            transform: translate3d(-26px, -45px, 0) rotate(-8deg) scale(0.96);
          }
          75% {
            transform: translate3d(40px, -18px, 0) rotate(16deg) scale(1.04);
          }
          100% {
            transform: translate3d(-16px, 30px, 0) rotate(-10deg) scale(0.98);
          }
        }

        /* 2. Dance Spin & Sway */
        .dance-spin-sway {
          -webkit-animation: animDanceSpinSway ease-in-out infinite alternate;
          animation: animDanceSpinSway ease-in-out infinite alternate;
        }
        @-webkit-keyframes animDanceSpinSway {
          0% {
            -webkit-transform: translate3d(0, 0, 0) rotate(0deg) scale(0.96);
          }
          30% {
            -webkit-transform: translate3d(-40px, -32px, 0) rotate(-18deg) scale(1.08);
          }
          60% {
            -webkit-transform: translate3d(30px, -52px, 0) rotate(14deg) scale(0.95);
          }
          100% {
            -webkit-transform: translate3d(-22px, 26px, 0) rotate(-12deg) scale(1.03);
          }
        }
        @keyframes animDanceSpinSway {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(0.96);
          }
          30% {
            transform: translate3d(-40px, -32px, 0) rotate(-18deg) scale(1.08);
          }
          60% {
            transform: translate3d(30px, -52px, 0) rotate(14deg) scale(0.95);
          }
          100% {
            transform: translate3d(-22px, 26px, 0) rotate(-12deg) scale(1.03);
          }
        }

        /* 3. Dance Flutter */
        .dance-flutter {
          -webkit-animation: animDanceFlutter ease-in-out infinite alternate;
          animation: animDanceFlutter ease-in-out infinite alternate;
        }
        @-webkit-keyframes animDanceFlutter {
          0% {
            -webkit-transform: translate3d(0, 0, 0) rotate(0deg);
          }
          20% {
            -webkit-transform: translate3d(30px, -20px, 0) rotate(14deg) scale(1.05);
          }
          40% {
            -webkit-transform: translate3d(-30px, -38px, 0) rotate(-16deg) scale(0.96);
          }
          65% {
            -webkit-transform: translate3d(36px, -50px, 0) rotate(20deg) scale(1.07);
          }
          85% {
            -webkit-transform: translate3d(-20px, -22px, 0) rotate(-8deg) scale(1);
          }
          100% {
            -webkit-transform: translate3d(10px, 22px, 0) rotate(6deg) scale(0.97);
          }
        }
        @keyframes animDanceFlutter {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          20% {
            transform: translate3d(30px, -20px, 0) rotate(14deg) scale(1.05);
          }
          40% {
            transform: translate3d(-30px, -38px, 0) rotate(-16deg) scale(0.96);
          }
          65% {
            transform: translate3d(36px, -50px, 0) rotate(20deg) scale(1.07);
          }
          85% {
            transform: translate3d(-20px, -22px, 0) rotate(-8deg) scale(1);
          }
          100% {
            transform: translate3d(10px, 22px, 0) rotate(6deg) scale(0.97);
          }
        }

        /* 4. Dance Bounce & Bob */
        .dance-bounce-bob {
          -webkit-animation: animDanceBounceBob ease-in-out infinite alternate;
          animation: animDanceBounceBob ease-in-out infinite alternate;
        }
        @-webkit-keyframes animDanceBounceBob {
          0% {
            -webkit-transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          25% {
            -webkit-transform: translate3d(-26px, -40px, 0) rotate(-14deg) scale(1.08);
          }
          50% {
            -webkit-transform: translate3d(34px, -22px, 0) rotate(18deg) scale(0.94);
          }
          75% {
            -webkit-transform: translate3d(-18px, -55px, 0) rotate(-10deg) scale(1.05);
          }
          100% {
            -webkit-transform: translate3d(22px, 16px, 0) rotate(8deg) scale(0.98);
          }
        }
        @keyframes animDanceBounceBob {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate3d(-26px, -40px, 0) rotate(-14deg) scale(1.08);
          }
          50% {
            transform: translate3d(34px, -22px, 0) rotate(18deg) scale(0.94);
          }
          75% {
            transform: translate3d(-18px, -55px, 0) rotate(-10deg) scale(1.05);
          }
          100% {
            transform: translate3d(22px, 16px, 0) rotate(8deg) scale(0.98);
          }
        }

        /* 5. Dance Tilt Swirl */
        .dance-tilt-swirl {
          -webkit-animation: animDanceTiltSwirl ease-in-out infinite alternate;
          animation: animDanceTiltSwirl ease-in-out infinite alternate;
        }
        @-webkit-keyframes animDanceTiltSwirl {
          0% {
            -webkit-transform: translate3d(0, 0, 0) rotate(0deg);
          }
          33% {
            -webkit-transform: translate3d(42px, -28px, 0) rotate(22deg) scale(1.06);
          }
          66% {
            -webkit-transform: translate3d(-30px, -58px, 0) rotate(-18deg) scale(0.95);
          }
          100% {
            -webkit-transform: translate3d(18px, 30px, 0) rotate(10deg) scale(1.02);
          }
        }
        @keyframes animDanceTiltSwirl {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          33% {
            transform: translate3d(42px, -28px, 0) rotate(22deg) scale(1.06);
          }
          66% {
            transform: translate3d(-30px, -58px, 0) rotate(-18deg) scale(0.95);
          }
          100% {
            transform: translate3d(18px, 30px, 0) rotate(10deg) scale(1.02);
          }
        }

        /* 6. Dance Drift & Glide */
        .dance-drift-glide {
          -webkit-animation: animDanceDriftGlide ease-in-out infinite alternate;
          animation: animDanceDriftGlide ease-in-out infinite alternate;
        }
        @-webkit-keyframes animDanceDriftGlide {
          0% {
            -webkit-transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          30% {
            -webkit-transform: translate3d(-45px, -25px, 0) rotate(-13deg) scale(1.06);
          }
          70% {
            -webkit-transform: translate3d(32px, -42px, 0) rotate(17deg) scale(0.96);
          }
          100% {
            -webkit-transform: translate3d(-15px, 24px, 0) rotate(-7deg) scale(1.02);
          }
        }
        @keyframes animDanceDriftGlide {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          30% {
            transform: translate3d(-45px, -25px, 0) rotate(-13deg) scale(1.06);
          }
          70% {
            transform: translate3d(32px, -42px, 0) rotate(17deg) scale(0.96);
          }
          100% {
            transform: translate3d(-15px, 24px, 0) rotate(-7deg) scale(1.02);
          }
        }

        /* Mobile & Tablet Optimization */
        @media (max-width: 768px) {
          .dancing-sketch-pod {
            -webkit-transform: scale(0.72) !important;
            transform: scale(0.72) !important;
            opacity: 0.42;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dancing-sketch-pod,
          .ambient-glow {
            -webkit-animation: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

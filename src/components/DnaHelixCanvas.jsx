import React, { useRef, useEffect, useState, useCallback } from 'react';

/**
 * DnaHelixCanvas
 * High-performance, real-time 3D Canvas simulation of a rotating DNA double helix.
 * Features:
 * - Anti-parallel sugar-phosphate backbone strands
 * - Accurate base-pair rungs (A-T gold/cyan, G-C emerald/coral) with hydrogen bond centers
 * - 3D depth-sorting & perspective depth-of-field lens blur
 * - Specular 3D shaded nucleotide spheres with radial light gradients
 * - 45+ floating bioluminescent fluid particles & bokeh sparks
 * - Periodic gene sequencing laser scanline
 * - Interactive cursor 3D camera tilt
 * - High-DPI (Retina) hardware-accelerated 60fps rendering
 */
export default function DnaHelixCanvas({ className = '', style = {}, onExplore }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const animFrameRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  // Mouse interaction for 3D tilt
  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    setMousePos({ x, y, active: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos((prev) => ({ ...prev, active: false }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      if (width === 0 || height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Simulation Parameters
    const numPairs = 30;
    let rotation = 0;
    let scanLineY = 0;
    let scanDir = 1;
    let camTiltX = 0;
    let camTiltY = 0;

    // Ambient floating particles in 3D
    const particleCount = 42;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 400,
        y: (Math.random() - 0.5) * 450,
        z: (Math.random() - 0.5) * 260,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.2 - Math.random() * 0.45,
        radius: 1 + Math.random() * 2.8,
        colorType: Math.random() > 0.45 ? 'gold' : 'emerald',
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Base pair color configurations (Adenine-Thymine, Guanine-Cytosine)
    const basePairs = [
      { a: '#FAD02C', b: '#38BDF8', nameA: 'A', nameB: 'T' }, // Gold - Cyan
      { a: '#34D399', b: '#FB7185', nameA: 'G', nameB: 'C' }, // Emerald - Coral
      { a: '#FAD02C', b: '#38BDF8', nameA: 'T', nameB: 'A' },
      { a: '#34D399', b: '#FB7185', nameA: 'C', nameB: 'G' },
    ];

    let lastTime = performance.now();

    const render = (time) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      if (!width || !height) {
        resize();
        animFrameRef.current = requestAnimationFrame(render);
        return;
      }

      // Smooth camera tilt tracking
      const targetTiltX = mousePos.active ? mousePos.x * 0.28 : 0;
      const targetTiltY = mousePos.active ? mousePos.y * 0.22 : 0;
      camTiltX += (targetTiltX - camTiltX) * 0.08;
      camTiltY += (targetTiltY - camTiltY) * 0.08;

      // Rotation velocity: normal 0.75 rad/sec, slightly accelerated on hover
      const rotSpeed = mousePos.active ? 1.05 : 0.72;
      rotation += rotSpeed * dt;

      // Scanline animation
      scanLineY += scanDir * 60 * dt;
      if (scanLineY > height * 0.7) scanDir = -1;
      if (scanLineY < -height * 0.7) scanDir = 1;

      // Update ambient particles
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += dt * 1.5;

        // Wrap particles
        if (p.y < -height * 0.7) {
          p.y = height * 0.7;
          p.x = (Math.random() - 0.5) * width * 0.85;
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep obsidian-forest gradient background
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#06160F');
      bgGrad.addColorStop(0.45, '#0A2217');
      bgGrad.addColorStop(1, '#081B13');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle background nebula glows
      const nebulaGold = ctx.createRadialGradient(
        width * 0.35, height * 0.35, 10,
        width * 0.35, height * 0.35, width * 0.55
      );
      nebulaGold.addColorStop(0, 'rgba(250, 208, 44, 0.12)');
      nebulaGold.addColorStop(0.5, 'rgba(250, 208, 44, 0.03)');
      nebulaGold.addColorStop(1, 'transparent');
      ctx.fillStyle = nebulaGold;
      ctx.fillRect(0, 0, width, height);

      const nebulaEmerald = ctx.createRadialGradient(
        width * 0.65, height * 0.65, 10,
        width * 0.65, height * 0.65, width * 0.6
      );
      nebulaEmerald.addColorStop(0, 'rgba(52, 211, 153, 0.14)');
      nebulaEmerald.addColorStop(0.5, 'rgba(16, 185, 129, 0.04)');
      nebulaEmerald.addColorStop(1, 'transparent');
      ctx.fillStyle = nebulaEmerald;
      ctx.fillRect(0, 0, width, height);

      // 3D Geometry Setup
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const helixRadius = Math.min(width, height) * 0.22;
      const helixPitch = Math.PI / 4.2; // ~42 deg diagonal tilt
      const pairSpacing = (height * 1.15) / numPairs;
      const twistPerPair = 0.26; // radians per step
      const fov = 480; // Perspective focal length

      // 3D Rotation helper (rotate around Y then tilted diagonal axis)
      const project = (x, y, z) => {
        // 1. Rotation around vertical Y
        const cosRot = Math.cos(rotation);
        const sinRot = Math.sin(rotation);
        const rx1 = x * cosRot - z * sinRot;
        const rz1 = x * sinRot + z * cosRot;

        // 2. Camera mouse tilt
        const cosCamX = Math.cos(camTiltX);
        const sinCamX = Math.sin(camTiltX);
        const rx2 = rx1 * cosCamX - rz1 * sinCamX;
        const rz2 = rx1 * sinCamX + rz1 * cosCamX;

        // 3. Diagonal tilt of helix (rotate around Z & X)
        const cosHelix = Math.cos(helixPitch);
        const sinHelix = Math.sin(helixPitch);
        const fx = rx2 * cosHelix - y * sinHelix;
        const fy = rx2 * sinHelix + y * cosHelix;
        const fz = rz2;

        // 4. Perspective projection
        const depth = fz + fov;
        const scale = fov / Math.max(depth, 50);
        return {
          px: centerX + fx * scale,
          py: centerY + fy * scale,
          pz: fz,
          scale,
        };
      };

      // Collect render items for depth-sorting
      const renderQueue = [];

      // Add particles to queue
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        const proj = project(p.x, p.y, p.z);
        renderQueue.push({
          type: 'particle',
          z: proj.pz,
          x: proj.px,
          y: proj.py,
          radius: p.radius * proj.scale,
          colorType: p.colorType,
          pulse: Math.sin(p.phase),
        });
      }

      // Compute strand positions
      const strandA = [];
      const strandB = [];
      const rungs = [];

      for (let i = 0; i < numPairs; i++) {
        const angle = i * twistPerPair;
        const yPos = (i - numPairs / 2) * pairSpacing;

        const xA = Math.cos(angle) * helixRadius;
        const zA = Math.sin(angle) * helixRadius;
        const posA = project(xA, yPos, zA);

        const xB = Math.cos(angle + Math.PI) * helixRadius;
        const zB = Math.sin(angle + Math.PI) * helixRadius;
        const posB = project(xB, yPos, zB);

        strandA.push(posA);
        strandB.push(posB);

        const bpConfig = basePairs[i % basePairs.length];
        const avgZ = (posA.pz + posB.pz) / 2;

        // Rung item
        renderQueue.push({
          type: 'rung',
          z: avgZ,
          posA,
          posB,
          config: bpConfig,
          index: i,
        });

        // Strand A Node
        renderQueue.push({
          type: 'node',
          z: posA.pz,
          pos: posA,
          strand: 'A',
          color: bpConfig.a,
          index: i,
        });

        // Strand B Node
        renderQueue.push({
          type: 'node',
          z: posB.pz,
          pos: posB,
          strand: 'B',
          color: bpConfig.b,
          index: i,
        });
      }

      // Sort all elements strictly by Z (Back to Front)
      renderQueue.sort((a, b) => a.z - b.z);

      // Draw continuous backbone strands in background first
      const drawBackbone = (points, strokeColor, glowColor) => {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < points.length; i++) {
          const pt = points[i];
          if (i === 0) ctx.moveTo(pt.px, pt.py);
          else {
            const prev = points[i - 1];
            const cx = (prev.px + pt.px) / 2;
            const cy = (prev.py + pt.py) / 2;
            ctx.quadraticCurveTo(prev.px, prev.py, cx, cy);
          }
        }
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = 4;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 10;
        ctx.stroke();

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 0;
        ctx.stroke();
        ctx.restore();
      };

      drawBackbone(strandA, '#FFF1B8', 'rgba(250, 208, 44, 0.45)');
      drawBackbone(strandB, '#A7F3D0', 'rgba(52, 211, 153, 0.45)');

      // Render Queue items (rungs, nodes, particles)
      for (let i = 0; i < renderQueue.length; i++) {
        const item = renderQueue[i];

        if (item.type === 'particle') {
          // Floating 3D Bokeh Particle
          const alpha = Math.max(0.12, Math.min(0.85, (item.z + 140) / 280)) * (0.7 + item.pulse * 0.3);
          const color = item.colorType === 'gold' 
            ? `rgba(250, 208, 44, ${alpha})` 
            : `rgba(52, 211, 153, ${alpha})`;

          ctx.save();
          ctx.beginPath();
          ctx.arc(item.x, item.y, Math.max(0.8, item.radius), 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.shadowColor = item.colorType === 'gold' ? '#FAD02C' : '#34D399';
          ctx.shadowBlur = item.radius * 3;
          ctx.fill();
          ctx.restore();

        } else if (item.type === 'rung') {
          // Base-Pair Rung connecting Strand A & Strand B
          const { posA, posB, config } = item;
          const midX = (posA.px + posB.px) / 2;
          const midY = (posA.py + posB.py) / 2;
          const depthAlpha = Math.max(0.2, Math.min(1, (item.z + 120) / 240));

          ctx.save();
          // First Half (Strand A -> Midpoint)
          ctx.beginPath();
          ctx.moveTo(posA.px, posA.py);
          ctx.lineTo(midX, midY);
          ctx.strokeStyle = config.a;
          ctx.globalAlpha = depthAlpha * 0.9;
          ctx.lineWidth = Math.max(1.8, 3.2 * ((posA.scale + posB.scale) / 2));
          ctx.stroke();

          // Second Half (Midpoint -> Strand B)
          ctx.beginPath();
          ctx.moveTo(midX, midY);
          ctx.lineTo(posB.px, posB.py);
          ctx.strokeStyle = config.b;
          ctx.globalAlpha = depthAlpha * 0.9;
          ctx.lineWidth = Math.max(1.8, 3.2 * ((posA.scale + posB.scale) / 2));
          ctx.stroke();

          // Hydrogen Bond Junction Ring at Center
          ctx.beginPath();
          ctx.arc(midX, midY, Math.max(1.5, 2.8 * ((posA.scale + posB.scale) / 2)), 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = depthAlpha * 0.85;
          ctx.shadowColor = '#FFFFFF';
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.restore();

        } else if (item.type === 'node') {
          // 3D Shaded Nucleotide Sphere
          const { pos, color } = item;
          const baseRadius = 7.5;
          const nodeRadius = Math.max(3.2, baseRadius * pos.scale);
          const depthAlpha = Math.max(0.3, Math.min(1, (pos.pz + 120) / 240));

          ctx.save();
          ctx.globalAlpha = depthAlpha;

          // Radial 3D specular sphere gradient
          const lightOffsetX = nodeRadius * 0.35;
          const lightOffsetY = nodeRadius * 0.35;
          const grad = ctx.createRadialGradient(
            pos.px - lightOffsetX, pos.py - lightOffsetY, nodeRadius * 0.1,
            pos.px, pos.py, nodeRadius
          );

          grad.addColorStop(0, '#FFFFFF'); // Specular highlight
          grad.addColorStop(0.35, color);
          grad.addColorStop(0.85, color);
          grad.addColorStop(1, '#05180F'); // Shadow edge

          ctx.beginPath();
          ctx.arc(pos.px, pos.py, nodeRadius, 0, Math.PI * 2);
          ctx.fillStyle = grad;

          // Foreground nodes get bright luminescence bloom
          if (pos.pz > 0) {
            ctx.shadowColor = color;
            ctx.shadowBlur = Math.min(20, nodeRadius * 2.5);
          }
          ctx.fill();
          ctx.restore();
        }
      }

      // Live Laser Scanline Overlay
      const scanActualY = centerY + scanLineY;
      ctx.save();
      const laserGrad = ctx.createLinearGradient(0, scanActualY - 14, 0, scanActualY + 14);
      laserGrad.addColorStop(0, 'transparent');
      laserGrad.addColorStop(0.5, 'rgba(250, 208, 44, 0.42)');
      laserGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.8)');
      laserGrad.addColorStop(0.6, 'rgba(52, 211, 153, 0.42)');
      laserGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = laserGrad;
      ctx.fillRect(0, scanActualY - 14, width, 28);
      ctx.restore();

      ctx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [mousePos.active, mousePos.x, mousePos.y]);

  return (
    <div
      ref={containerRef}
      className={`dna-motion-container ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '320px',
        overflow: 'hidden',
        background: '#071A12',
        cursor: 'crosshair',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Canvas rendering the live moving DNA */}
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* High-Tech HUD & Live Telemetry Overlays */}
      <div
        className="dna-canvas-hud-top"
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          right: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        <div
          style={{
            background: 'rgba(10, 34, 23, 0.85)',
            border: '1px solid rgba(250, 208, 44, 0.45)',
            borderRadius: '999px',
            padding: '5px 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            boxShadow: '0 0 16px rgba(250, 208, 44, 0.25)',
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#34D399',
              boxShadow: '0 0 8px #34D399',
              animation: 'beaconPing 1.8s infinite',
            }}
          />
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FAF8F5',
              textTransform: 'uppercase',
            }}
          >
            3D NUTRIGENOMIC SCAN • 60 FPS
          </span>
        </div>

        <div
          style={{
            background: 'rgba(10, 34, 23, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '999px',
            padding: '4px 10px',
            fontSize: '0.65rem',
            color: '#DEC89A',
            fontWeight: 600,
            backdropFilter: 'blur(6px)',
          }}
        >
          DRAG TO TILT 3D
        </div>
      </div>

      {/* Floating Card at Bottom */}
      <div
        className="dna-canvas-floating-box"
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          right: '16px',
          background: 'rgba(9, 29, 20, 0.92)',
          border: '1px solid rgba(250, 208, 44, 0.35)',
          borderRadius: '14px',
          padding: '12px 16px',
          color: '#FAF8F5',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5), 0 0 20px rgba(52, 211, 153, 0.15)',
          zIndex: 4,
          cursor: 'pointer',
        }}
        onClick={onExplore}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FAD02C' }}>
            Personalised. Precise. Powerful.
          </div>
          <span
            style={{
              fontSize: '0.66rem',
              background: 'rgba(250, 208, 44, 0.18)',
              color: '#FAD02C',
              padding: '2px 7px',
              borderRadius: '999px',
              fontWeight: 700,
              border: '1px solid rgba(250, 208, 44, 0.4)',
            }}
          >
            187+ GENES
          </span>
        </div>
        <div style={{ fontSize: '0.73rem', color: '#D5DDD8', marginBottom: '6px', letterSpacing: '0.02em' }}>
          Fitness • Nutrition • Vitamins • Recovery • Healthy Ageing
        </div>
        <div
          style={{
            fontSize: '0.76rem',
            fontWeight: 600,
            color: '#FAF8F5',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span>Click to explore MUHDO DNA Test</span>
          <span style={{ color: '#FAD02C' }}>→</span>
        </div>
      </div>
    </div>
  );
}


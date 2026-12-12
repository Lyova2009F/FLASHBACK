import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export type BackgroundMode =
  | 'constellation'
  | 'topography'
  | 'orbital'
  | 'flow-field';

export function pickRandomBackgroundMode(
  currentMode?: BackgroundMode
): BackgroundMode {
  const roll = Math.random();
  let picked: BackgroundMode;
  if (roll < 0.62) {
    picked = 'constellation';
  } else if (roll < 0.75) {
    picked = 'topography';
  } else if (roll < 0.88) {
    picked = 'orbital';
  } else {
    picked = 'flow-field';
  }

  if (currentMode && currentMode !== 'constellation' && Math.random() < 0.72) {
    return 'constellation';
  }
  return picked;
}

interface AmbientCanvasBackgroundProps {
  mode: BackgroundMode;
  onModeAutoChange: (nextMode: BackgroundMode) => void;
  pulseSignal: number;
}

export const AmbientCanvasBackground: React.FC<
  AmbientCanvasBackgroundProps
> = ({ mode, onModeAutoChange, pulseSignal }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<BackgroundMode>(mode);
  const onModeAutoChangeRef = useRef(onModeAutoChange);
  const shockwavesRef = useRef<
    { x: number; y: number; radius: number; maxRadius: number; alpha: number }[]
  >([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    onModeAutoChangeRef.current = onModeAutoChange;
  }, [onModeAutoChange]);

  useEffect(() => {
    if (pulseSignal === 0) return;
    shockwavesRef.current.push({
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.45,
      radius: 10,
      maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.8,
      alpha: 0.75,
    });
  }, [pulseSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationFrameId = 0;
    let modeSwitchTime = performance.now();
    const MODE_DURATION_MS = 28000;

    const mouse = { x: width * 0.5, y: height * 0.35, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initModeData();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      shockwavesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 480,
        alpha: 0.72,
      });
      if (shockwavesRef.current.length > 6) {
        shockwavesRef.current.shift();
      }
    };

    interface NodePoint {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      accent: boolean;
      phase: number;
    }
    interface EdgePulse {
      fromIdx: number;
      toIdx: number;
      progress: number;
      speed: number;
    }
    let nodes: NodePoint[] = [];
    let edgePulses: EdgePulse[] = [];

    interface OrbitRing {
      radiusRatio: number;
      speed: number;
      angle: number;
      arcSpan: number;
      accent: boolean;
      lineWidth: number;
      satellites: { offset: number; size: number }[];
    }
    let orbits: OrbitRing[] = [];

    interface FlowParticle {
      x: number;
      y: number;
      trail: { x: number; y: number }[];
      speed: number;
      life: number;
      maxLife: number;
      accent: boolean;
    }
    let flowParticles: FlowParticle[] = [];

    const initModeData = () => {
      const nodeCount = Math.min(
        82,
        Math.max(36, Math.floor((width * height) / 22000))
      );
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 1.7 + 1.1,
        accent: Math.random() < 0.24,
        phase: Math.random() * Math.PI * 2,
      }));
      edgePulses = [];

      orbits = Array.from({ length: 11 }, (_, i) => ({
        radiusRatio: 0.14 + i * 0.08,
        speed: (i % 2 === 0 ? 1 : -1) * (0.00014 + (i % 4) * 0.00007),
        angle: Math.random() * Math.PI * 2,
        arcSpan: Math.PI * (0.45 + Math.random() * 1.15),
        accent: i % 3 === 1,
        lineWidth: i % 3 === 1 ? 1.5 : 1,
        satellites: Array.from(
          { length: 1 + (i % 3) },
          (_, s) => ({
            offset: (s * Math.PI * 2) / (1 + (i % 3)) + Math.random() * 0.6,
            size: i % 3 === 1 ? 2.6 : 1.9,
          })
        ),
      }));

      const particleCount = Math.min(
        90,
        Math.max(42, Math.floor((width * height) / 19000))
      );
      flowParticles = Array.from({ length: particleCount }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          trail: [{ x, y }],
          speed: 0.52 + Math.random() * 0.55,
          life: Math.random() * 200,
          maxLife: 190 + Math.random() * 150,
          accent: Math.random() < 0.25,
        };
      });
    };

    initModeData();

    const applyShockwavePush = (x: number, y: number, strengthScale = 1) => {
      let pushX = 0;
      let pushY = 0;
      for (const sw of shockwavesRef.current) {
        const dx = x - sw.x;
        const dy = y - sw.y;
        const dist = Math.hypot(dx, dy);
        if (Math.abs(dist - sw.radius) < 75 && dist > 1) {
          const force =
            (1 - Math.abs(dist - sw.radius) / 75) *
            1.15 *
            strengthScale *
            sw.alpha;
          pushX += (dx / dist) * force;
          pushY += (dy / dist) * force;
        }
      }
      return { pushX, pushY };
    };

    const drawConstellation = (now: number) => {
      const linkDist = Math.min(215, Math.max(135, width * 0.15));

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        const { pushX, pushY } = applyShockwavePush(n.x, n.y, 0.55);
        n.x += pushX;
        n.y += pushY;

        if (n.x < -25) n.x = width + 25;
        if (n.x > width + 25) n.x = -25;
        if (n.y < -25) n.y = height + 25;
        if (n.y > height + 25) n.y = -25;

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < 220 && d > 1) {
            n.x += (dx / d) * 0.09;
            n.y += (dy / d) * 0.09;
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            let mouseBoost = 1;
            if (mouse.active) {
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const md = Math.hypot(midX - mouse.x, midY - mouse.y);
              if (md < 220) {
                mouseBoost = 1 + (1 - md / 220) * 1.25;
              }
            }
            const strength = Math.min(
              0.52,
              (1 - d / linkDist) * 0.24 * mouseBoost
            );
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(225, 29, 72, ${strength * 1.2})`
                : `rgba(212, 212, 216, ${strength})`;
            ctx.lineWidth = a.accent || b.accent ? 1.15 : 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (edgePulses.length < 11 && Math.random() < 0.0009) {
              edgePulses.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.006 + Math.random() * 0.007,
              });
            }
          }
        }
      }

      for (const n of nodes) {
        const pulse = 0.8 + 0.2 * Math.sin(now * 0.00095 + n.phase);
        if (n.accent) {
          ctx.fillStyle = `rgba(225, 29, 72, ${0.22 * pulse})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(251, 113, 133, ${0.84 * pulse})`;
        } else {
          ctx.fillStyle = `rgba(244, 244, 245, ${0.42 * pulse})`;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = edgePulses.length - 1; i >= 0; i--) {
        const p = edgePulses[i];
        p.progress += p.speed;
        if (p.progress >= 1) {
          edgePulses.splice(i, 1);
          continue;
        }
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;
        ctx.fillStyle = 'rgba(251, 113, 133, 0.25)';
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 241, 242, 0.92)';
        ctx.beginPath();
        ctx.arc(px, py, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawTopography = (now: number) => {
      const lineCount = 18;
      const stepX = 22;
      const timeSec = now * 0.00048;

      for (let i = 0; i < lineCount; i++) {
        const baseY = (height / (lineCount + 1)) * (i + 1);
        const isAccent = i % 4 === 1;
        ctx.strokeStyle = isAccent
          ? 'rgba(225, 29, 72, 0.28)'
          : 'rgba(161, 161, 170, 0.16)';
        ctx.lineWidth = isAccent ? 1.5 : 1;
        ctx.beginPath();

        for (let x = 0; x <= width + stepX; x += stepX) {
          const wave1 = Math.sin(x * 0.0036 + timeSec + i * 0.52) * 42;
          const wave2 = Math.cos(x * 0.0072 - timeSec * 0.8 + i * 0.88) * 18;
          let cursorPull = 0;
          if (mouse.active) {
            const dist = Math.hypot(x - mouse.x, baseY - mouse.y);
            if (dist < 260) {
              cursorPull = ((260 - dist) / 260) * -36;
            }
          }
          let shockOffset = 0;
          for (const sw of shockwavesRef.current) {
            const dist = Math.hypot(x - sw.x, baseY - sw.y);
            const band = 96;
            if (Math.abs(dist - sw.radius) < band) {
              const t = 1 - Math.abs(dist - sw.radius) / band;
              shockOffset += Math.sin(t * Math.PI * 0.5) * 26 * sw.alpha;
            }
          }
          const y = baseY + wave1 + wave2 + cursorPull + shockOffset;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const drawOrbital = (now: number) => {
      const baseDim = Math.max(width, height);
      const centerX =
        width * 0.54 +
        (mouse.active ? (mouse.x - width * 0.5) * 0.04 : 0);
      const centerY =
        height * 0.45 +
        (mouse.active ? (mouse.y - height * 0.5) * 0.04 : 0);

      for (const orb of orbits) {
        orb.angle += orb.speed * 16;
        const r = baseDim * orb.radiusRatio;

        ctx.strokeStyle = orb.accent
          ? 'rgba(225, 29, 72, 0.08)'
          : 'rgba(161, 161, 170, 0.07)';
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = orb.accent
          ? 'rgba(225, 29, 72, 0.34)'
          : 'rgba(228, 228, 231, 0.22)';
        ctx.lineWidth = orb.lineWidth;
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, orb.angle, orb.angle + orb.arcSpan);
        ctx.stroke();

        for (const sat of orb.satellites) {
          const satAngle = orb.angle + sat.offset;
          const sx = centerX + Math.cos(satAngle) * r;
          const sy = centerY + Math.sin(satAngle) * r;

          ctx.fillStyle = orb.accent
            ? 'rgba(225, 29, 72, 0.26)'
            : 'rgba(244, 244, 245, 0.16)';
          ctx.beginPath();
          ctx.arc(sx, sy, sat.size * 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = orb.accent
            ? 'rgba(251, 113, 133, 0.9)'
            : 'rgba(244, 244, 245, 0.75)';
          ctx.beginPath();
          ctx.arc(sx, sy, sat.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const corePulse = 0.5 + 0.5 * Math.sin(now * 0.0014);
      ctx.strokeStyle = `rgba(225, 29, 72, ${0.14 + corePulse * 0.14})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 42 + corePulse * 14, 0, Math.PI * 2);
      ctx.stroke();
    };

    const drawFlowField = (now: number) => {
      const timeSec = now * 0.00022;
      for (const p of flowParticles) {
        const angle =
          Math.sin(p.x * 0.0026 + timeSec) * Math.PI +
          Math.cos(p.y * 0.0026 - timeSec) * Math.PI;

        let vx = Math.cos(angle) * p.speed;
        let vy = Math.sin(angle) * p.speed;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 200 && d > 1) {
            vx += (-dy / d) * 0.5 * (1 - d / 200);
            vy += (dx / d) * 0.5 * (1 - d / 200);
          }
        }

        const { pushX, pushY } = applyShockwavePush(p.x, p.y, 0.65);
        p.x += vx + pushX;
        p.y += vy + pushY;
        p.life += 1;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 24) {
          p.trail.shift();
        }

        if (p.trail.length > 1) {
          const lifeAlpha = Math.sin((p.life / p.maxLife) * Math.PI);
          ctx.strokeStyle = p.accent
            ? `rgba(225, 29, 72, ${0.4 * lifeAlpha})`
            : `rgba(212, 212, 216, ${0.24 * lifeAlpha})`;
          ctx.lineWidth = p.accent ? 1.7 : 1.15;
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let k = 1; k < p.trail.length; k++) {
            ctx.lineTo(p.trail[k].x, p.trail[k].y);
          }
          ctx.stroke();

          ctx.fillStyle = p.accent
            ? `rgba(251, 113, 133, ${0.78 * lifeAlpha})`
            : `rgba(244, 244, 245, ${0.5 * lifeAlpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.accent ? 1.8 : 1.2, 0, Math.PI * 2);
          ctx.fill();
        }

        if (
          p.life >= p.maxLife ||
          p.x < -20 ||
          p.x > width + 20 ||
          p.y < -20 ||
          p.y > height + 20
        ) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
          p.trail = [{ x: p.x, y: p.y }];
          p.life = 0;
        }
      }
    };

    const drawShockwaves = () => {
      const isTopography = modeRef.current === 'topography';
      const expandSpeed = isTopography ? 2.2 : 2.8;

      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const sw = shockwavesRef.current[i];
        sw.radius += expandSpeed;
        sw.alpha *= 0.986;
        if (sw.radius >= sw.maxRadius || sw.alpha < 0.02) {
          shockwavesRef.current.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(225, 29, 72, ${sw.alpha * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(244, 244, 245, ${sw.alpha * 0.18})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, Math.max(2, sw.radius * 0.72), 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderFrame = (now: number) => {
      if (now - modeSwitchTime > MODE_DURATION_MS) {
        const nextMode = pickRandomBackgroundMode(modeRef.current);
        modeRef.current = nextMode;
        modeSwitchTime = now;
        onModeAutoChangeRef.current(nextMode);
      }

      ctx.clearRect(0, 0, width, height);

      const active = modeRef.current;
      if (active === 'constellation') {
        drawConstellation(now);
      } else if (active === 'topography') {
        drawTopography(now);
      } else if (active === 'orbital') {
        drawOrbital(now);
      } else {
        drawFlowField(now);
      }

      drawShockwaves();

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('pointerdown', handlePointerDown);

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090B]"
    >
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_45%,rgba(9,9,11,0.55)_100%)]" />
    </div>
  );
};

interface SplashLoaderProps {
  brandWordmark: string;
  authorName: string;
  onComplete: () => void;
}

const SPLASH_DURATION_MS = 4000;

export const SplashLoader: React.FC<SplashLoaderProps> = ({
  brandWordmark,
  authorName,
  onComplete,
}) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [canSkip, setCanSkip] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const skipTimer = window.setTimeout(() => setCanSkip(true), 600);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / SPLASH_DURATION_MS);
      const eased =
        rawT < 0.5
          ? 4 * rawT * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      setProgress(Math.round(eased * 100));

      if (rawT < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(skipTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;
    const startTime = performance.now();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface StarParticle {
      angle: number;
      radius: number;
      baseRadius: number;
      angularSpeed: number;
      size: number;
      accent: boolean;
    }

    const maxR = Math.hypot(width, height) * 0.55;
    const particles: StarParticle[] = Array.from({ length: 110 }, () => {
      const baseRadius = 70 + Math.random() * maxR;
      return {
        angle: Math.random() * Math.PI * 2,
        radius: baseRadius,
        baseRadius,
        angularSpeed:
          (0.004 + Math.random() * 0.009) * (Math.random() < 0.8 ? 1 : -1),
        size: 0.9 + Math.random() * 1.9,
        accent: Math.random() < 0.3,
      };
    });

    const render = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / SPLASH_DURATION_MS);
      const cx = width * 0.5;
      const cy = height * 0.5;

      ctx.fillStyle = 'rgba(9, 9, 11, 0.24)';
      ctx.fillRect(0, 0, width, height);

      const bloomRadius = 190 + Math.sin(t * Math.PI) * 140;
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, bloomRadius);
      grad.addColorStop(0, `rgba(225, 29, 72, ${0.14 + t * 0.14})`);
      grad.addColorStop(0.55, 'rgba(159, 18, 57, 0.05)');
      grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, bloomRadius, 0, Math.PI * 2);
      ctx.fill();

      const pull = t < 0.85 ? 1 - t * 0.52 : 0.55 + (t - 0.85) * 3.8;
      for (const p of particles) {
        p.angle += p.angularSpeed * (1 + t * 1.6);
        const r = p.baseRadius * pull;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r;

        ctx.fillStyle = p.accent
          ? `rgba(251, 113, 133, ${0.35 + t * 0.45})`
          : `rgba(244, 244, 245, ${0.22 + t * 0.38})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const ringRadii = [120, 178, 240];
      ringRadii.forEach((baseR, idx) => {
        const r = baseR * (0.9 + t * 0.16);
        const rot = now * 0.0006 * (idx % 2 === 0 ? 1 : -1.25) + idx;
        ctx.strokeStyle =
          idx === 1
            ? `rgba(225, 29, 72, ${0.35 + t * 0.35})`
            : `rgba(161, 161, 170, ${0.16 + t * 0.2})`;
        ctx.lineWidth = idx === 1 ? 1.6 : 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, rot, rot + Math.PI * (0.75 + idx * 0.2));
        ctx.stroke();
      });

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [visible]);

  const handleSkip = () => {
    setVisible(false);
  };

  const letters = brandWordmark.split('');

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="flashbak-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.045,
            filter: 'blur(10px)',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B] overflow-hidden select-none"
          aria-label="Загрузка студии FLASHBAK"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.72, rotate: -35 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center"
            >
              <div className="flex items-center justify-center overflow-hidden py-2">
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{
                      opacity: 0,
                      y: 34,
                      filter: 'blur(8px)',
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: 'blur(0px)',
                    }}
                    transition={{
                      duration: 0.85,
                      delay: 0.25 + idx * 0.075,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-display font-bold text-white tracking-[0.16em] sm:tracking-[0.22em]"
                    style={{
                      fontSize: 'clamp(2.5rem, 7.5vw, 5.5rem)',
                      lineHeight: 1.05,
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 1.4,
                  delay: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-4 h-[2px] w-48 sm:w-64 origin-center bg-gradient-to-r from-transparent via-[#E11D48] to-transparent"
              />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 1.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-4 text-xs sm:text-sm text-zinc-400 tracking-[0.2em]"
              >
                {authorName}
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 w-56 sm:w-64 space-y-2.5"
            >
              <div className="h-[2px] w-full bg-zinc-800/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E11D48] via-[#FB7185] to-white transition-[width] duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 tabular-nums">
                <span>Загрузка витрины</span>
                <span className="text-zinc-300">{progress}%</span>
              </div>
            </motion.div>
          </div>

          {canSkip && (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              onClick={handleSkip}
              className="fixed bottom-8 right-8 z-20 px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white bg-zinc-900/70 border border-zinc-800 hover:border-zinc-600 rounded-lg backdrop-blur-sm transition-colors"
            >
              Пропустить
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect, useRef } from 'react';
import { floorThemes } from '../theme';

interface AtmosphereProps {
  floor: number;
  interactX: number;
  interactY: number;
  isMoving: boolean;
}

export const Atmosphere: React.FC<AtmosphereProps> = ({ floor, interactX, interactY, isMoving }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);

    const initParticles = () => {
      particlesRef.current = [];
      const isHighPerf = window.innerWidth > 600;
      const count = isHighPerf ? 60 : 40;
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          id: i,
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          baseAlpha: Math.random() * 0.4 + 0.1,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };
    initParticles();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      const theme = floorThemes[floor] || floorThemes[1];
      const time = Date.now() * 0.001;

      const grad = ctx.createRadialGradient(
        width * 0.5, height * 0.4 + Math.sin(time) * 30, 0,
        width * 0.5, height * 0.5, height * 0.9
      );
      grad.addColorStop(0, theme.light || 'rgba(255,255,255,0.05)');
      grad.addColorStop(1, 'transparent');
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      particlesRef.current.forEach((p) => {
        let currentVx = p.vx;
        let currentVy = p.vy;

        if (isMoving) {
          currentVy += 8;
        } else if (floor === 5) {
          const cx = width / 2;
          const cy = height / 2;
          const dx = p.x - cx;
          const dy = p.y - cy;
          currentVx -= dy * 0.0005;
          currentVy += dx * 0.0005;
        } else if (floor === 6) {
          currentVx *= 0.3;
          currentVy *= 0.3;
        } else if (floor === 8) {
          currentVy -= 0.5;
        }

        if (interactX !== -1 && interactY !== -1) {
          const dx = interactX - p.x;
          const dy = interactY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            currentVx -= (dx / dist) * 0.6;
            currentVy -= (dy / dist) * 0.6;
          }
        }

        p.x += currentVx;
        p.y += currentVy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const alpha = p.baseAlpha + Math.sin(time * 1.5 + p.pulseOffset) * 0.2;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        
        ctx.fillStyle = theme.accent || '#ffffff';
        
        if (isMoving) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y - currentVy * 3);
          ctx.strokeStyle = theme.accent;
          ctx.lineWidth = p.size;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        if (floor === 4 && !isMoving && p.id % 2 === 0) {
          particlesRef.current.forEach((p2) => {
            if (p.id < p2.id && p2.id % 2 === 0) {
              const ddx = p.x - p2.x;
              const ddy = p.y - p2.y;
              const dist = Math.sqrt(ddx * ddx + ddy * ddy);
              if (dist < 120) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = theme.accent;
                ctx.globalAlpha = Math.max(0, (1 - dist / 120) * 0.25 * alpha);
                ctx.lineWidth = 0.5;
                ctx.stroke();
              }
            }
          });
        }
      });

      if (interactX !== -1 && interactY !== -1) {
        ctx.globalAlpha = 0.15;
        const interactGrad = ctx.createRadialGradient(interactX, interactY, 0, interactX, interactY, 120);
        interactGrad.addColorStop(0, theme.accent);
        interactGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = interactGrad;
        ctx.beginPath();
        ctx.arc(interactX, interactY, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [floor, interactX, interactY, isMoving]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      style={{ opacity: floor === 0 ? 0 : 1 }}
    />
  );
};

import React, { useEffect, useRef } from 'react';

const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Array<{ x: number; y: number; size: number; speed: number; opacity: number; flicker: number }> = [];
    let galaxies: Array<{ x: number; y: number; size: number; color: string; opacity: number }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initSpace();
    };

    const initSpace = () => {
      stars = [];
      const count = 300;
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5,
          speed: Math.random() * 0.05 + 0.02,
          opacity: Math.random(),
          flicker: Math.random() * 0.05,
        });
      }

      galaxies = [];
      const galaxyColors = ['rgba(139, 92, 246, 0.05)', 'rgba(236, 72, 153, 0.05)', 'rgba(59, 130, 246, 0.05)'];
      for (let i = 0; i < 4; i++) {
        galaxies.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 300 + 200,
          color: galaxyColors[i % galaxyColors.length],
          opacity: Math.random() * 0.5 + 0.5,
        });
      }
    };

    const draw = () => {
      ctx.fillStyle = '#050508';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Galaxies
      galaxies.forEach(g => {
        const gradient = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.size);
        gradient.addColorStop(0, g.color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      // Draw Stars
      ctx.fillStyle = 'white';
      stars.forEach((star) => {
        star.opacity += star.flicker;
        if (star.opacity > 1 || star.opacity < 0.2) star.flicker *= -1;

        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }
      });
      ctx.globalAlpha = 1;
      
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="star-field" />;
};

export default StarField;
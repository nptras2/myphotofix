import React, { useEffect, useRef } from 'react';

export default function ParticleBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particles Setup
    const particles = [];
    const particleCount = Math.min(60, Math.floor((window.innerWidth * window.innerHeight) / 25000));
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -Math.random() * 0.5 - 0.1, // Floating upwards
        opacity: Math.random() * 0.5 + 0.1,
        maxOpacity: Math.random() * 0.4 + 0.3,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulseDir: 1
      });
    }

    // Ambient light beams setup in orange hues
    const beams = [
      { x: canvas.width * 0.2, y: canvas.height * 0.3, radius: 250, color: 'rgba(255, 106, 0, 0.02)', speedX: 0.15, speedY: 0.1 },
      { x: canvas.width * 0.8, y: canvas.height * 0.7, radius: 300, color: 'rgba(255, 123, 26, 0.015)', speedX: -0.1, speedY: -0.12 },
      { x: canvas.width * 0.5, y: canvas.height * 0.5, radius: 400, color: 'rgba(255, 140, 50, 0.015)', speedX: 0.05, speedY: 0.08 }
    ];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGrad.addColorStop(0, '#050505');
      bgGrad.addColorStop(0.5, '#111111');
      bgGrad.addColorStop(1, '#050505');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw light beams
      beams.forEach(beam => {
        beam.x += beam.speedX;
        beam.y += beam.speedY;

        if (beam.x - beam.radius > canvas.width || beam.x + beam.radius < 0) beam.speedX *= -1;
        if (beam.y - beam.radius > canvas.height || beam.y + beam.radius < 0) beam.speedY *= -1;

        const radialGrad = ctx.createRadialGradient(beam.x, beam.y, 0, beam.x, beam.y, beam.radius);
        radialGrad.addColorStop(0, beam.color);
        radialGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');
        
        ctx.fillStyle = radialGrad;
        ctx.beginPath();
        ctx.arc(beam.x, beam.y, beam.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw and update particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 106, 0, ${p.opacity})`;
        ctx.fill();

        // High-performance light bloom halo (no shadowBlur filter overhead)
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 106, 0, ${p.opacity * 0.15})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        p.opacity += p.pulseSpeed * p.pulseDir;
        if (p.opacity >= p.maxOpacity || p.opacity <= 0.1) {
          p.pulseDir *= -1;
        }

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10 || p.x > canvas.width + 10) {
          p.speedX *= -1;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-50 pointer-events-none"
    />
  );
}

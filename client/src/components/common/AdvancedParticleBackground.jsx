import React, { useEffect, useRef } from 'react';

const AdvancedParticleBackground = ({ 
  particleCount = 150,
  speed = 0.5,
  size = { min: 1, max: 4 },
  colors = ['#5568FF', '#FF8A3F', '#22C55E', '#7A8CFF', '#FFBE9D'],
  opacity = 0.6,
  connectionDistance = 120,
  enableMouseInteraction = true,
  className = ""
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  class Particle {
    constructor(canvas) {
      this.canvas = canvas;
      this.reset();
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * speed * 2;
      this.vy = (Math.random() - 0.5) * speed * 2;
      this.originalSize = Math.random() * (size.max - size.min) + size.min;
      this.size = this.originalSize;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.opacity = Math.random() * opacity + 0.2;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.wobblePhase = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.01;
    }

    reset() {
      this.canvas = this.canvas || document.querySelector('canvas');
      if (!this.canvas) return;
      
      this.canvas.width = this.canvas.offsetWidth * devicePixelRatio;
      this.canvas.height = this.canvas.offsetHeight * devicePixelRatio;
      this.ctx = this.canvas.getContext('2d');
      this.ctx.scale(devicePixelRatio, devicePixelRatio);
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Wobble motion
      this.wobblePhase += this.wobbleSpeed;
      const wobbleX = Math.sin(this.wobblePhase) * 0.5;
      const wobbleY = Math.cos(this.wobblePhase * 0.7) * 0.5;
      
      // Pulse effect
      this.pulsePhase += 0.05;
      this.size = this.originalSize * (1 + Math.sin(this.pulsePhase) * 0.3);

      // Mouse interaction
      if (enableMouseInteraction) {
        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = (100 - distance) / 100;
          this.vx -= (dx / distance) * force * 0.01;
          this.vy -= (dy / distance) * force * 0.01;
          this.size = this.originalSize * (1 + force * 0.5);
        }
      }

      // Bounce off edges
      if (this.x < 0 || this.x > this.canvas.width / devicePixelRatio) {
        this.vx *= -1;
      }
      if (this.y < 0 || this.y > this.canvas.height / devicePixelRatio) {
        this.vy *= -1;
      }

      // Keep within bounds
      this.x = Math.max(0, Math.min(this.canvas.width / devicePixelRatio, this.x + wobbleX));
      this.y = Math.max(0, Math.min(this.canvas.height / devicePixelRatio, this.y + wobbleY));
    }

    draw() {
      this.ctx.save();
      
      // Glow effect
      this.ctx.shadowColor = this.color;
      this.ctx.shadowBlur = this.size * 3;
      
      // Gradient fill
      const gradient = this.ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size
      );
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(0.5, this.color + '80');
      gradient.addColorStop(1, this.color + '00');
      
      this.ctx.fillStyle = gradient;
      this.ctx.globalAlpha = this.opacity;
      
      this.ctx.beginPath();
      this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      this.ctx.fill();
      
      this.ctx.restore();
    }

    connect(otherParticle) {
      const dx = this.x - otherParticle.x;
      const dy = this.y - otherParticle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < connectionDistance) {
        this.ctx.save();
        
        const opacity = (1 - distance / connectionDistance) * 0.3;
        this.ctx.globalAlpha = opacity;
        
        // Gradient line
        const gradient = this.ctx.createLinearGradient(
          this.x, this.y,
          otherParticle.x, otherParticle.y
        );
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, otherParticle.color);
        
        this.ctx.strokeStyle = gradient;
        this.ctx.lineWidth = Math.max(0.5, (1 - distance / connectionDistance) * 2);
        
        this.ctx.beginPath();
        this.ctx.moveTo(this.x, this.y);
        this.ctx.lineTo(otherParticle.x, otherParticle.y);
        this.ctx.stroke();
        
        this.ctx.restore();
      }
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas));
      }
      particlesRef.current = particles;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          particles[i].connect(particles[j]);
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left);
      mouseRef.current.y = (e.clientY - rect.top);
    };

    const handleResize = () => {
      resize();
      createParticles();
    };

    resize();
    createParticles();
    animate();

    if (enableMouseInteraction) {
      canvas.addEventListener('mousemove', handleMouseMove);
    }
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
      if (enableMouseInteraction) {
        canvas.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [particleCount, speed, size, colors, opacity, connectionDistance, enableMouseInteraction]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ background: 'transparent' }}
    />
  );
};

export default AdvancedParticleBackground;
'use client';

import React, { useEffect, useRef } from 'react';

const ParticleNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const setCanvasSize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    let mouse = { x: canvas.width / 2, y: canvas.height / 2, radius: 200, isActive: false };

    class Particle {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      density: number;
      color: string;
      vx: number;
      vy: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 2.5 + 1;
        this.density = (Math.random() * 40) + 5;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        
        const colors = [
          'rgba(56, 189, 248, 0.9)', // Cyan
          'rgba(168, 85, 247, 0.9)', // Purple
          'rgba(236, 72, 153, 0.9)', // Pink
          'rgba(59, 130, 246, 0.9)'  // Blue
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        
        // Add a subtle glow to particles
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
      }

      update() {
        // Natural movement
        this.baseX += this.vx;
        this.baseY += this.vy;

        // Bounce off walls for base position
        if (this.baseX < 0 || this.baseX > canvas!.width) this.vx *= -1;
        if (this.baseY < 0 || this.baseY > canvas!.height) this.vy *= -1;

        if (mouse.isActive) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            // Particles are drawn towards the mouse (Growth Engine effect)
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let force = (mouse.radius - distance) / mouse.radius;
            
            let directionX = forceDirectionX * force * (this.density * 0.1);
            let directionY = forceDirectionY * force * (this.density * 0.1);
            
            this.x += directionX;
            this.y += directionY;
          } else {
            // Return to base position
            if (this.x !== this.baseX) {
              let dx = this.x - this.baseX;
              this.x -= dx / 20;
            }
            if (this.y !== this.baseY) {
              let dy = this.y - this.baseY;
              this.y -= dy / 20;
            }
          }
        } else {
           // Return gently to base position
           let dx = this.x - this.baseX;
           let dy = this.y - this.baseY;
           this.x -= dx / 40;
           this.y -= dy / 40;
        }
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = Math.min(100, (canvas.width * canvas.height) / 6000);
      for (let i = 0; i < numberOfParticles; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    const connect = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          let dx = particles[a].x - particles[b].x;
          let dy = particles[a].y - particles[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
            
          if (distance < 120) {
            let opacityValue = 1 - (distance / 120);
            if (!ctx) return;
            ctx.shadowBlur = 0; // Disable shadow for lines to improve performance
            
            // Create a gradient line between the two particles
            let gradient = ctx.createLinearGradient(particles[a].x, particles[a].y, particles[b].x, particles[b].y);
            gradient.addColorStop(0, particles[a].color.replace('0.9)', `${opacityValue * 0.5})`));
            gradient.addColorStop(1, particles[b].color.replace('0.9)', `${opacityValue * 0.5})`));
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
        
        // Also connect to mouse if active
        if (mouse.isActive) {
          let dx = particles[a].x - mouse.x;
          let dy = particles[a].y - mouse.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150) {
            let opacityValue = 1 - (distance / 150);
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacityValue * 0.8})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    };

    init();
    animate();

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      // Only activate if the mouse is within the canvas bounds
      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        mouse.isActive = true;
      } else {
        mouse.isActive = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.isActive = false;
    };

    // Listen on window to capture mouse even when hovering elements above the canvas
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center">
      {/* Central glowing core to signify the "Growth Engine" */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 blur-3xl animate-pulse-slow"></div>
      
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-10 pointer-events-auto"
      />
    </div>
  );
};

export default ParticleNetwork;

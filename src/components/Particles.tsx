import React, { useEffect, useRef } from 'react';

interface Props {
  className?: string;
  color?: string;
  lineColor?: string;
}

export const Particles = ({ 
  className = "fixed inset-0 z-0 pointer-events-none", 
  color = "rgba(251, 191, 36, 0.9)", 
  lineColor = "rgba(251, 191, 36, 0.4)" 
}: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const connectionDistance = 200; 
    const mouseDistance = 250;
    
    let mouse = { x: -1000, y: -1000 };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      
      constructor(w: number, h: number) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        // Larger size for visibility of the complex shape (20px to 28px)
        this.size = Math.random() * 8 + 20; 
      }

      update(w: number, h: number) {
        this.x += this.vx;
        this.y += this.vy;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseDistance) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (mouseDistance - distance) / mouseDistance;
          const repulsionStrength = 5;
          this.x -= forceDirectionX * force * repulsionStrength;
          this.y -= forceDirectionY * force * repulsionStrength;
        }

        if (this.x < 0) this.x = w;
        if (this.x > w) this.x = 0;
        if (this.y < 0) this.y = h;
        if (this.y > h) this.y = 0;
      }

      draw(ctx: CanvasRenderingContext2D) {
        const s = this.size;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = color;
        
        // Draw King Silhouette manually to ensure it looks like a piece, not a dot
        ctx.beginPath();
        
        const w = s * 0.8; // Scale width relative to size
        const h = s;       // Scale height relative to size
        
        // 1. Base (Wide rectangle with flared bottom)
        ctx.moveTo(-w * 0.35, h * 0.35);
        ctx.lineTo(w * 0.35, h * 0.35);
        ctx.lineTo(w * 0.4, h * 0.45); 
        ctx.lineTo(-w * 0.4, h * 0.45);
        ctx.closePath();
        
        // 2. Stem/Body (Curved hourglass shape)
        ctx.moveTo(-w * 0.25, h * 0.35);
        ctx.quadraticCurveTo(-w * 0.1, 0, -w * 0.3, -h * 0.15); // Left curve up
        ctx.lineTo(w * 0.3, -h * 0.15);
        ctx.quadraticCurveTo(w * 0.1, 0, w * 0.25, h * 0.35); // Right curve down
        ctx.closePath();
        
        // 3. Collar (Ring below head)
        ctx.rect(-w * 0.35, -h * 0.2, w * 0.7, h * 0.05);
        
        // 4. Head/Crown part
        ctx.moveTo(-w * 0.3, -h * 0.2);
        ctx.lineTo(-w * 0.2, -h * 0.4); 
        ctx.lineTo(0, -h * 0.3);        // Center dip
        ctx.lineTo(w * 0.2, -h * 0.4);
        ctx.lineTo(w * 0.3, -h * 0.2);
        ctx.closePath();
        
        // 5. The Cross (Crucial for King identification)
        // Vertical part
        ctx.rect(-w * 0.06, -h * 0.55, w * 0.12, h * 0.25);
        // Horizontal part
        ctx.rect(-w * 0.15, -h * 0.48, w * 0.3, h * 0.08);

        ctx.fill();
        ctx.restore();
      }
    }

    const init = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      ctx.scale(dpr, dpr);
      
      // Adjusted density for larger particles
      // One particle per 11000 sq px
      const particleCount = Math.floor((width * height) / 11000);
      
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(width, height));
      }
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0); 
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      particles.forEach((p, index) => {
        p.update(w, h);
        p.draw(ctx);

        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = lineColor;
            ctx.globalAlpha = 1 - (distance / connectionDistance);
            ctx.lineWidth = 1.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    init();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color, lineColor]);

  return <canvas ref={canvasRef} className={className} style={{ width: '100%', height: '100%' }} />;
};

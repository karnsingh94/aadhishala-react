import { useEffect, useRef } from 'react';
import { Sparkles, GraduationCap, BookOpen } from 'lucide-react';

function StarSvg({ className = 'w-5 h-5 text-amber-400' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2l2.39 6.79L21 9.24l-5.1 4.19L17.56 20 12 16.38 6.44 20l1.66-6.57L3 9.24l6.61-.45L12 2z" />
    </svg>
  );
}

function FourPointStar({ className = 'w-4 h-4 text-brand-500' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
    </svg>
  );
}

export default function HeroAnimatedBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.25 - Math.random() * 0.45,
      alpha: 0.14 + Math.random() * 0.25,
      color: i % 3 === 0 ? '#0044cc' : i % 3 === 1 ? '#38bdf8' : '#f59e0b',
    }));

    let t = 0;
    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Smooth flowing background waves (video-like ambient motion)
      ctx.beginPath();
      ctx.moveTo(0, height * 0.72);
      for (let x = 0; x <= width; x += 24) {
        const y =
          height * 0.72 +
          Math.sin(x * 0.004 + t) * 26 +
          Math.cos(x * 0.007 - t * 0.8) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, height * 0.55, width, height);
      grad.addColorStop(0, 'rgba(0, 68, 204, 0.05)');
      grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.06)');
      grad.addColorStop(1, 'rgba(0, 68, 204, 0.03)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Floating glowing particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Live Canvas Motion Layer */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Decorative Twinkling Stars & School Symbols */}
      <div className="absolute top-12 left-[6%] animate-twinkle">
        <StarSvg className="w-6 h-6 text-amber-400/80" />
      </div>
      <div className="absolute top-24 left-[44%] animate-twinkle-delay">
        <FourPointStar className="w-5 h-5 text-brand-500/60" />
      </div>
      <div className="absolute bottom-20 left-[8%] animate-drift">
        <FourPointStar className="w-4 h-4 text-sky-500/70" />
      </div>
      <div className="absolute top-14 right-[8%] animate-twinkle">
        <StarSvg className="w-7 h-7 text-amber-400/75" />
      </div>
      <div className="absolute bottom-14 right-[6%] animate-twinkle-delay">
        <StarSvg className="w-5 h-5 text-brand-500/60" />
      </div>
      <div className="hidden md:block absolute top-1/2 left-[48%] animate-drift">
        <Sparkles className="w-5 h-5 text-amber-500/55" />
      </div>
      <div className="hidden lg:block absolute bottom-10 left-[38%] animate-drift opacity-35">
        <GraduationCap className="w-7 h-7 text-brand-700" />
      </div>
      <div className="hidden lg:block absolute top-16 left-[28%] animate-twinkle-delay opacity-30">
        <BookOpen className="w-5 h-5 text-brand-600" />
      </div>
    </div>
  );
}

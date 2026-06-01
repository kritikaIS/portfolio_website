import { useEffect, useRef } from "react";

const AuroraBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Orb definitions — position as fraction of screen, color, size factor
    const orbs = [
      { xf: 0.15, yf: 0.2,  r: 0.38, color: "120,80,255",  speed: 0.00018, phase: 0 },
      { xf: 0.80, yf: 0.15, r: 0.32, color: "60,130,255",  speed: 0.00022, phase: 1.2 },
      { xf: 0.55, yf: 0.65, r: 0.42, color: "180,60,220",  speed: 0.00015, phase: 2.4 },
      { xf: 0.10, yf: 0.75, r: 0.28, color: "80,200,255",  speed: 0.00020, phase: 3.6 },
      { xf: 0.88, yf: 0.70, r: 0.30, color: "255,80,160",  speed: 0.00017, phase: 4.8 },
    ];

    const draw = (ts) => {
      t = ts;
      const W = canvas.width;
      const H = canvas.height;

      // Deep dark base
      ctx.fillStyle = "#050510";
      ctx.fillRect(0, 0, W, H);

      // Draw aurora orbs
      orbs.forEach((orb) => {
        const drift = Math.sin(t * orb.speed + orb.phase);
        const driftY = Math.cos(t * orb.speed * 0.7 + orb.phase);
        const cx = W * orb.xf + drift * W * 0.06;
        const cy = H * orb.yf + driftY * H * 0.05;
        const radius = Math.min(W, H) * orb.r;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0,   `rgba(${orb.color}, 0.18)`);
        grad.addColorStop(0.4, `rgba(${orb.color}, 0.08)`);
        grad.addColorStop(1,   `rgba(${orb.color}, 0)`);

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // Subtle dot grid
      const gridSize = 40;
      const dotRadius = 0.8;
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      for (let x = gridSize / 2; x < W; x += gridSize) {
        for (let y = gridSize / 2; y < H; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Horizontal aurora streaks
      for (let i = 0; i < 3; i++) {
        const yPos = H * (0.25 + i * 0.28) + Math.sin(t * 0.00012 + i * 2.1) * H * 0.04;
        const grad = ctx.createLinearGradient(0, yPos - 60, 0, yPos + 60);
        const alpha = 0.03 + 0.02 * Math.sin(t * 0.0002 + i);
        grad.addColorStop(0,   "rgba(120,80,255,0)");
        grad.addColorStop(0.5, `rgba(120,80,255,${alpha})`);
        grad.addColorStop(1,   "rgba(120,80,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, yPos - 60, W, 120);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -2,
        pointerEvents: "none",
      }}
    />
  );
};

export default AuroraBackground;

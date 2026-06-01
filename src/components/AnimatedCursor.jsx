import { useEffect, useRef, useState } from "react";

const AnimatedCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailsRef = useRef([]);

  const mouse = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });
  const trails = useRef(Array(8).fill({ x: -200, y: -200 }));

  const [isHover, setIsHover] = useState(false);
  const [isClick, setIsClick] = useState(false);
  const isHoverRef = useRef(false);
  const isClickRef = useRef(false);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const onDown = () => {
      isClickRef.current = true;
      setIsClick(true);
      setTimeout(() => {
        isClickRef.current = false;
        setIsClick(false);
      }, 150);
    };

    const onEnter = () => {
      isHoverRef.current = true;
      setIsHover(true);
    };
    const onLeave = () => {
      isHoverRef.current = false;
      setIsHover(false);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);

    const attachHover = () => {
      const els = document.querySelectorAll(
        "a, button, input, textarea, [role='button'], .cursor-hover"
      );
      els.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
      return els;
    };

    let els = attachHover();

    // Re-attach on DOM changes (e.g. modals opening)
    const observer = new MutationObserver(() => {
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      els = attachHover();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Animation loop
    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      // Dot snaps instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x - 4}px, ${mouse.current.y - 4}px)`;
      }

      // Ring lags behind
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12);

      if (ringRef.current) {
        const scale = isHoverRef.current ? 2.2 : isClickRef.current ? 0.7 : 1;
        ringRef.current.style.transform = `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px) scale(${scale})`;
        ringRef.current.style.opacity = isHoverRef.current ? "0.6" : "0.35";
        ringRef.current.style.borderColor = isHoverRef.current
          ? "#a78bfa"
          : "#ffffff";
      }

      // Trails — each one lags more than the previous
      const newTrails = [...trails.current];
      newTrails[0] = {
        x: lerp(newTrails[0].x, mouse.current.x, 0.35),
        y: lerp(newTrails[0].y, mouse.current.y, 0.35),
      };
      for (let i = 1; i < newTrails.length; i++) {
        newTrails[i] = {
          x: lerp(newTrails[i].x, newTrails[i - 1].x, 0.55),
          y: lerp(newTrails[i].y, newTrails[i - 1].y, 0.55),
        };
      }
      trails.current = newTrails;

      trailsRef.current.forEach((el, i) => {
        if (!el) return;
        const size = 6 - i * 0.6;
        const opacity = (0.25 - i * 0.028).toFixed(3);
        el.style.transform = `translate(${newTrails[i].x - size / 2}px, ${newTrails[i].y - size / 2}px)`;
        el.style.opacity = opacity;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      });

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Trail dots */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailsRef.current[i] = el)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            borderRadius: "50%",
            background: i % 2 === 0 ? "#a78bfa" : "#60a5fa",
            pointerEvents: "none",
            zIndex: 9997,
            transition: "opacity 0.1s",
            mixBlendMode: "screen",
          }}
        />
      ))}

      {/* Lagging ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid #ffffff",
          pointerEvents: "none",
          zIndex: 9998,
          transition: "border-color 0.3s, opacity 0.3s, transform 0.08s ease-out",
          mixBlendMode: "difference",
        }}
      />

      {/* Sharp dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#ffffff",
          pointerEvents: "none",
          zIndex: 9999,
          mixBlendMode: "difference",
        }}
      />
    </>
  );
};

export default AnimatedCursor;

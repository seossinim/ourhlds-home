"use client";
import Contour from "./contour";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

// A continuous projected ribbon field with a separate typographic sculpture.
// The word is a visual interpretation of OUR, not a replacement for the CI.
export default function OurMotion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const progress = useRef({ time: 0, px: 0, py: 0 });
  useEffect(() => {
    const canvas = canvasRef.current,
      art = artRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !art) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 1,
      h = 1,
      frame = 0,
      visible = true,
      last = 0;
    let { time, px, py } = progress.current;
    let tx = 0,
      ty = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const s = Math.min(w, h),
        cx = w * 0.5 + px * s * 0.026,
        cy = h * 0.47 + py * s * 0.02;
      const t = time * 0.00043;
      // Broad satin-like ribbons, each filament follows an analytic curve.
      for (let band = 0; band < 3; band++) {
        for (let k = 0; k < 39; k++) {
          const q = k / 38,
            phase = band * 2.08;
          ctx.beginPath();
          for (let i = 0; i <= 105; i++) {
            const a = (i / 105) * 2 * Math.PI;
            const r =
              s *
              (0.265 +
                0.066 * Math.sin(2 * a + phase + t) +
                0.035 * Math.sin(3 * a - t * 0.7) +
                (q - 0.5) * 0.155);
            const X = Math.cos(a) * r * 1.52;
            const Y = Math.sin(a) * r * 0.92 + Math.sin(a * 2 + phase + t) * s * 0.12;
            const Z = Math.sin(a * 3 + phase + q * 1.15 + t) * s * 0.055;
            const angle = phase * 0.33 - 0.47 + Math.sin(t * 0.35) * 0.19;
            const x = cx + X * Math.cos(angle) - Y * Math.sin(angle) + Z * 0.6;
            const y = cy + X * Math.sin(angle) + Y * Math.cos(angle) + Z * 0.85;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const glow = Math.pow(0.5 + 0.5 * Math.sin(q * 6.283 + t + phase), 4);
          ctx.strokeStyle = `rgba(${Math.round(70 + glow * 133)},${Math.round(148 + glow * 97)},${Math.round(109 + glow * 106)},${0.048 + glow * 0.24})`;
          ctx.lineWidth = 0.55 + glow * 0.45;
          ctx.stroke();
        }
      }
      for (let i = 0; i < 44; i++) {
        const a = i * 2.399963 + t * 0.14,
          r = (0.31 + (i % 9) * 0.027) * s;
        const x = cx + Math.cos(a) * r * 1.12,
          y = cy + Math.sin(a) * r * 0.93;
        ctx.fillStyle = `rgba(180,241,200,${0.13 + (i % 6) * 0.085})`;
        ctx.beginPath();
        ctx.arc(x, y, i % 11 === 0 ? 1.7 : 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      art.style.setProperty("--parallax-x", `${px * 10}px`);
      art.style.setProperty("--parallax-y", `${py * 8}px`);
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(40, now - last) : 16;
      last = now;
      time += dt;
      px += (tx - px) * 0.055;
      py += (ty - py) * 0.055;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !paused && !reduced.matches) frame = requestAnimationFrame(tick);
      else draw();
    };
    const move = (e: PointerEvent) => {
      const r = art.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const reset = () => {
      tx = 0;
      ty = 0;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    const io = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting;
      sync();
    });
    io.observe(art);
    art.addEventListener("pointermove", move, { passive: true });
    art.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      progress.current = { time, px, py };
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      art.removeEventListener("pointermove", move);
      art.removeEventListener("pointerleave", reset);
    };
  }, [paused]);
  return (
    <div ref={artRef} className={`hero-art ${paused ? "motion-paused" : ""}`}>
      <div className="art-grid" aria-hidden="true" />
      <div className="art-orbit" aria-hidden="true" />
      <Contour angle={-13} />
      <canvas ref={canvasRef} aria-hidden="true" />
      <svg
        className="our-sculpture"
        viewBox="0 0 720 420"
        role="img"
        aria-label="OUR, 연결과 가능성을 표현한 입체 타이포그래피"
      >
        <defs>
          <linearGradient id="our-face" x1="0" y1="0" x2=".72" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0" stopColor="#effdf0" />
            <stop offset=".25" stopColor="#c8ddd1" />
            <stop offset=".47" stopColor="#f4fff3" />
            <stop offset=".5" stopColor="#84b79a" />
            <stop offset=".71" stopColor="#254d38" />
            <stop offset="1" stopColor="#b7e2bd" />
          </linearGradient>
          <linearGradient id="our-side" x1="0" y1="0" x2=".7" y2="1">
            <stop stopColor="#1a3425" />
            <stop offset=".6" stopColor="#4b8364" />
            <stop offset="1" stopColor="#10211a" />
          </linearGradient>
          <linearGradient id="our-edge">
            <stop stopColor="#a2d7b3" />
            <stop offset=".55" stopColor="#f3fff2" />
            <stop offset="1" stopColor="#57866c" />
          </linearGradient>
        </defs>
        <g className="sculpture-text" textAnchor="middle" transform="rotate(-11 360 210)">
          {Array.from({ length: 23 }, (_, i) => (
            <text
              key={i}
              x={360 + (23 - i) * 0.75}
              y={268 + (23 - i) * 1.02}
              fill="url(#our-side)"
              stroke="#5a9d7544"
              strokeWidth=".8"
            >
              OUR
            </text>
          ))}
          <text
            x="360"
            y="268"
            fill="url(#our-face)"
            stroke="url(#our-edge)"
            strokeWidth="1.1"
            paintOrder="stroke fill"
          >
            OUR
          </text>
          <text
            className="sculpture-outline"
            x="360"
            y="268"
            fill="none"
            stroke="#e7ffe8"
            strokeOpacity=".19"
            strokeWidth="1"
          >
            OUR
          </text>
        </g>
      </svg>
      <div className="art-caption" aria-hidden="true">
        <span className="art-cross">+</span>
        <span>
          ONE VISION.
          <br />
          ENDLESS POSSIBILITIES.
        </span>
      </div>
      <div className="art-controls">
        <span>OUR / SIGNATURE 01</span>
        <button
          className="motion-control"
          aria-label={paused ? "모션 재생" : "모션 일시정지"}
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          <Icon name={paused ? "play" : "pause"} />
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}

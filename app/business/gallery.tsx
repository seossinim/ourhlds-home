"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { Icon } from "../components/icons";

export type Slide = { src: string; label: string; alt: string; kind?: "wordmark" };

export default function Gallery({ brand, slides, first }: { brand: string; slides: Slide[]; first: boolean }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const start = useRef<[number, number] | null>(null);
  const moved = useRef(false);
  const active = slides[index];
  const count = slides.length;
  const step = (delta: number) => setIndex((i) => (i + count + delta) % count);
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      step(e.key === "ArrowLeft" ? -1 : 1);
    }
  };
  useEffect(() => {
    if (!expanded) return;
    const el = dialog.current;
    const prev = document.documentElement.style.overflow;
    el?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
      el?.close();
    };
  }, [expanded]);
  function begin(e: TouchEvent) {
    moved.current = false;
    start.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
  }
  function end(e: TouchEvent) {
    if (!start.current || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - start.current[0];
    const dy = e.changedTouches[0].clientY - start.current[1];
    start.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      moved.current = true;
      step(dx > 0 ? -1 : 1);
    }
  }
  const touch = {
    onTouchStart: begin,
    onTouchEnd: end,
    onTouchCancel: () => {
      start.current = null;
    },
  };
  const controls = (
    <div className="showcase-controls">
      <button type="button" onClick={() => step(-1)} aria-label="이전 이미지">
        <Icon name="arrow" />
      </button>
      <span className="showcase-count">
        {String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}
      </span>
      <button type="button" onClick={() => step(1)} aria-label="다음 이미지">
        <Icon name="arrow" />
      </button>
    </div>
  );
  return (
    <div className="showcase" role="group" aria-label={brand + " 이미지 갤러리"} onKeyDown={keys}>
      <button
        className="showcase-main"
        type="button"
        ref={trigger}
        {...touch}
        onClick={(e) => {
          if (moved.current && e.detail) {
            moved.current = false;
            return;
          }
          setExpanded(true);
        }}
        aria-haspopup="dialog"
        aria-label={active.label + " 크게 보기"}
      >
        <Image
          key={active.src}
          src={active.src}
          className="showcase-screen"
          data-kind={active.kind}
          alt={active.alt}
          fill
          sizes="(max-width: 920px) 90vw, (max-width: 1440px) 50vw, 680px"
          loading={first ? "eager" : "lazy"}
        />
        <span className="showcase-expand">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
      <div className="showcase-caption">
        <span aria-live="polite" aria-atomic="true">
          {active.label}
        </span>
        {controls}
      </div>
      <div className="showcase-rail" style={{ gridTemplateColumns: "repeat(" + count + ",minmax(0, 1fr))" }}>
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.src}
            aria-label={s.label + " 보기"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <Image src={s.src} data-kind={s.kind} alt="" fill sizes="(max-width: 640px) 20vw, 144px" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="showcase-full"
        aria-label={brand + " 확대 보기"}
        onClose={() => {
          setExpanded(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {expanded && (
          <div className="showcase-panel">
            <div className="showcase-bar">
              <strong>{brand}</strong>
              <button type="button" aria-label="확대 보기 닫기" onClick={() => dialog.current?.close()}>
                <Icon name="close" />
              </button>
            </div>
            <div className="showcase-full-image" {...touch}>
              <Image key={active.src} src={active.src} alt={active.alt} data-kind={active.kind} fill sizes="100vw" unoptimized />
            </div>
            <div className="showcase-caption">
              <span aria-live="polite" aria-atomic="true">
                {active.label}
              </span>
              {controls}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

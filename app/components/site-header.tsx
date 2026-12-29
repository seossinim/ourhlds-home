"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./icons";
export const navigation = [
  { name: "Business", kr: "사업 소개", href: "/business" },
  { name: "Leadership", kr: "대표 · 경영진", href: "/ceo" },
  { name: "PR", kr: "미디어 · 소식", href: "/pr" },
  { name: "History", kr: "기업 연혁", href: "/history" },
  { name: "CI", kr: "기업 아이덴티티", href: "/ci" },
  { name: "Partners", kr: "파트너 · 네트워크", href: "/partners" },
  { name: "IR", kr: "기업 정보", href: "/ir" },
  { name: "Contact", kr: "문의", href: "/contact" },
];
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const bar = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      setScrolled((prev) => (prev ? window.scrollY > 16 : window.scrollY > 48));
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current)
        bar.current.style.transform =
          "scaleX(" + Math.max(0, Math.min(1, window.scrollY / Math.max(distance, 1))) + ")";
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && toggle.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    window.addEventListener("keydown", esc);
    const mq = window.matchMedia("(min-width:1101px)");
    const onResize = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onResize);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", esc);
      mq.removeEventListener("change", onResize);
    };
  }, [path]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        본문 바로가기
      </a>
      <header
        onBlur={(e) => {
          if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        className={`site-header ${path === "/" ? "is-home" : ""} ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      >
        <div className="site-nav-shell">
          <Link href="/" className="site-logo" aria-label="OUR H.L.D.S 홈" onClick={() => setOpen(false)}>
            <Image
              src="/images/ci/our-mark.png"
              alt=""
              width={85}
              height={51}
              className="header-mark"
              unoptimized
              loading="eager"
            />
            <span>
              <strong>OUR H.L.D.S</strong>
              <small>아우어에이치엘디에스</small>
            </span>
          </Link>
          <nav className="site-nav" aria-label="주 메뉴">
            {navigation.slice(0, -1).map((n) => (
              <Link key={n.href} href={n.href} title={n.kr} aria-current={path === n.href ? "page" : undefined}>
                {n.name}
              </Link>
            ))}
          </nav>
          <Link
            className="site-contact"
            href="/contact"
            aria-current={path === "/contact" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Contact <Icon name="diagonal" />
          </Link>
          <button
            ref={toggle}
            className="mobile-toggle"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls={open ? "mobile-navigation" : undefined}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
        {open && (
          <nav id="mobile-navigation" className="mobile-navigation" aria-label="모바일 메뉴">
            <p className="eyebrow">EXPLORE OUR H.L.D.S</p>
            {navigation.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                title={n.kr}
                aria-current={path === n.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="menu-index">0{i + 1}</span>
                <b>{n.name}</b>
                <span>{n.kr}</span>
                <Icon name="diagonal" />
              </Link>
            ))}
            <div className="mobile-menu-bottom">LIFESTYLE BEYOND BORDERS.</div>
          </nav>
        )}
        <span className="reading-progress" ref={bar} aria-hidden="true" />
      </header>
    </>
  );
}

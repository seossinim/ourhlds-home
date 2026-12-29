"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function RevealEffects() {
  const path = usePathname();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in-view", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04 },
    );
    document
      .querySelectorAll(
        "main > section:not(:first-child),.brand-tile,.leader-profile,.inner-page article,.closing-invite",
      )
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [path]);
  return null;
}

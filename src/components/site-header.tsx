"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#om-oss", label: "Om oss" },
  { href: "#konserter", label: "Konserter", focus: "concerts" },
  { href: "#spela-med-oss", label: "Spela med oss", focus: "play" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export function SiteHeader({
  seasonalFocus,
}: {
  seasonalFocus: "play" | "concerts";
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className="site-header wrap" ref={header}>
      <a
        className="site-name"
        href="#toppen"
        aria-label="Eskilstuna Skyttemusikkår – till startsidan"
        onClick={() => setOpen(false)}
      >
        <span className="site-monogram" aria-hidden="true" />
        <span className="site-wordmark" aria-hidden="true" />
      </a>
      <button
        ref={toggle}
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
      >
        <span>{open ? "Stäng" : "Meny"}</span>
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <nav
        id="main-navigation"
        className={open ? "site-nav is-open" : "site-nav"}
        aria-label="Huvudmeny"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={
              "focus" in link && link.focus === seasonalFocus
                ? "nav-featured"
                : ""
            }
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

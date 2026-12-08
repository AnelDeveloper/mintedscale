"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/ecosystem/content";
import { Coin, Wordmark } from "./eco-brand";

/**
 * Sticky header. Which of the two navs shows is decided by CSS at 940px, so
 * the server render is right at every width; script only drives the menu.
 */
export function EcoHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 940px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="eco-header">
      <div className="eco-wrap eco-header__bar">
        <a href="#top" aria-label="MintedScale home" className="eco-home" onClick={close}>
          <Coin />
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="eco-nav">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="eco-nav__cta">
            Get in touch
          </a>
        </nav>

        <button
          type="button"
          className="eco-menu-btn"
          aria-expanded={open}
          aria-controls="eco-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav id="eco-mobile-nav" aria-label="Primary" className="eco-mnav" hidden={!open}>
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
        <a href="#contact" onClick={close}>
          Get in touch
        </a>
      </nav>
    </header>
  );
}

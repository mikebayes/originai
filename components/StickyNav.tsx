"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import NavDropdown from "./NavDropdown";
import NavAccordion from "./NavAccordion";
import { PRIMARY_NAV, NAV_CTA, PRIMARY_CTA } from "@/lib/navigation";

/**
 * Compact sticky nav.
 * Hidden on the hero, slides in once the viewer scrolls past ~70vh
 * (the bottom of the hero). Frosted glass background.
 *
 * Desktop: logo, primary nav and CTA pill.
 * Mobile:  logo, CTA pill and a hamburger that toggles a slide-down
 *          drawer with the nav items and the CTA inside.
 *
 * Structure comes from lib/navigation.ts.
 */
export default function StickyNav() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.7;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-close the drawer if the sticky nav scrolls back out of view
  useEffect(() => {
    if (!visible) setMenuOpen(false);
  }, [visible]);

  // Lock body scroll while drawer is open on mobile
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div
      className={`sticky-nav ${visible ? "is-visible" : ""} ${menuOpen ? "menu-open" : ""}`}
      aria-hidden={!visible}
    >
      <div className="sticky-nav-inner">
        <Link
          className="sticky-nav-logo"
          href="/"
          aria-label="Origin AI home"
          tabIndex={visible ? 0 : -1}
          onClick={closeMenu}
        >
          <Logo />
        </Link>
        <nav className="sticky-nav-links" aria-label="Primary">
          {PRIMARY_NAV.map((item, i) =>
            item.children ? (
              <NavDropdown
                key={item.label}
                item={item}
                alignEnd={i === PRIMARY_NAV.length - 1}
              />
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            )
          )}
        </nav>
        <Link
          href={NAV_CTA.href}
          className="pill pill-primary sticky-nav-cta"
          tabIndex={visible ? 0 : -1}
          onClick={closeMenu}
        >
          {NAV_CTA.label}
        </Link>
        <button
          className="sticky-nav-hamburger"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="sticky-nav-drawer"
          tabIndex={visible ? 0 : -1}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="bar" aria-hidden="true" />
          <span className="bar" aria-hidden="true" />
          <span className="bar" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile drawer. Slides down from below the nav bar. */}
      <div
        id="sticky-nav-drawer"
        className="sticky-nav-drawer"
        aria-hidden={!menuOpen}
      >
        {PRIMARY_NAV.map((item) =>
          item.children ? (
            <NavAccordion
              key={item.label}
              item={item}
              onLinkClick={closeMenu}
            />
          ) : (
            <Link key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          )
        )}
        <Link
          href={PRIMARY_CTA.href}
          className="pill pill-primary sticky-nav-drawer-cta"
          onClick={closeMenu}
        >
          {PRIMARY_CTA.label}
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

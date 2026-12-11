"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import NavDropdown from "./NavDropdown";
import NavAccordion from "./NavAccordion";
import { PRIMARY_NAV, NAV_CTA, PRIMARY_CTA } from "@/lib/navigation";

/**
 * Hero nav.
 * Desktop: logo, primary nav and an understated CTA pill, floating
 *          over the photo.
 * Mobile:  logo, CTA pill and a hamburger. Tapping the hamburger slides
 *          a frosted drawer down with the nav items and the CTA inside.
 *
 * Structure comes from lib/navigation.ts. The drawer auto-closes once
 * the user scrolls past the hero, since the StickyNav takes over there.
 */
export default function HeroNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the drawer once the user scrolls (sticky nav will take over)
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 60) setMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open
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
    <>
      <nav
        className={`hero-nav ${menuOpen ? "menu-open" : ""}`}
        aria-label="Primary"
      >
        <Link
          className="nav-logo"
          href="/"
          aria-label="Origin AI home"
          onClick={closeMenu}
        >
          <Logo />
        </Link>
        <div className="hero-nav-right">
          <div className="nav-links">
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
          </div>
          <Link
            href={NAV_CTA.href}
            className="pill pill-secondary nav-pill hero-nav-cta"
            onClick={closeMenu}
          >
            {NAV_CTA.label}
          </Link>
        </div>
        <button
          className="hero-nav-hamburger"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="hero-nav-drawer"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="bar" aria-hidden="true" />
          <span className="bar" aria-hidden="true" />
          <span className="bar" aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile slide-down drawer. Hidden by CSS on desktop. */}
      <div
        id="hero-nav-drawer"
        className={`hero-nav-drawer ${menuOpen ? "is-open" : ""}`}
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
          className="pill pill-primary hero-nav-drawer-cta"
          onClick={closeMenu}
        >
          {PRIMARY_CTA.label}
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}

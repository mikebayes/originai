"use client";

import { useState } from "react";
import Link from "next/link";
import type { NavItem } from "@/lib/navigation";

/**
 * Desktop hover dropdown for a primary nav item with children.
 *
 * Hovering or focusing the parent reveals a panel with the child
 * pages, each with a one-line description. Clicking the parent label
 * still navigates to its own page.
 *
 * Generic version of the former Services-only dropdown. It keeps the
 * `nav-services-*` class names so the existing styling in
 * styles/hero.css applies unchanged. Used in both HeroNav and
 * StickyNav. Mobile uses NavAccordion instead.
 */
type Props = {
  item: NavItem;
  /** Anchor the panel to the right edge of the trigger instead of
   *  centring it. Used for the last item so the panel stays on screen. */
  alignEnd?: boolean;
};

export default function NavDropdown({ item, alignEnd }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div
      className={`nav-services ${alignEnd ? "nav-services--end" : ""} ${
        isOpen ? "is-open" : ""
      }`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={close}
      onFocus={() => setIsOpen(true)}
      onBlur={(e) => {
        // Close only when focus leaves the entire dropdown subtree
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          close();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <Link
        href={item.href}
        className="nav-services-trigger"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={close}
      >
        {item.label}
        <span className="nav-services-chevron" aria-hidden="true">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path
              d="M1 1L5 5L9 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </Link>

      <div className="nav-services-panel" aria-hidden={!isOpen}>
        {item.overviewLabel && (
          <>
            <Link
              href={item.href}
              className="nav-services-overview"
              tabIndex={isOpen ? 0 : -1}
              onClick={close}
            >
              <span>{item.overviewLabel}</span>
              <span className="nav-services-overview-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <div className="nav-services-divider" aria-hidden="true" />
          </>
        )}

        {item.children?.map((child) => (
          <Link
            key={child.label}
            href={child.href}
            className="nav-services-item"
            tabIndex={isOpen ? 0 : -1}
            onClick={close}
          >
            <span className="nav-services-item-title">{child.label}</span>
            {child.desc && (
              <span className="nav-services-item-desc">{child.desc}</span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

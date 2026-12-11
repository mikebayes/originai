"use client";

import { useId, useState } from "react";
import Link from "next/link";
import type { NavItem } from "@/lib/navigation";

/**
 * Mobile accordion for a primary nav item with children.
 *
 * Tapping the label navigates to the parent page. Tapping the chevron
 * expands the child links. Generic version of the former Services-only
 * accordion. It keeps the `nav-services-mobile-*` class names so the
 * existing styling in styles/hero.css applies unchanged.
 */
type Props = {
  item: NavItem;
  onLinkClick?: () => void;
};

export default function NavAccordion({ item, onLinkClick }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  const handleSubLinkClick = () => {
    setIsOpen(false);
    onLinkClick?.();
  };

  return (
    <div className={`nav-services-mobile ${isOpen ? "is-open" : ""}`}>
      <div className="nav-services-mobile-row">
        <Link
          href={item.href}
          className="nav-services-mobile-main"
          onClick={onLinkClick}
        >
          {item.label}
        </Link>
        <button
          type="button"
          className="nav-services-mobile-toggle"
          aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label} menu`}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="nav-services-chevron" aria-hidden="true">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
      <div
        id={panelId}
        className="nav-services-mobile-sub"
        aria-hidden={!isOpen}
      >
        {/* A single inner wrapper is required for the
            grid-template-rows 0fr to 1fr collapse to reach zero height. */}
        <div className="nav-services-mobile-sub-inner">
          {item.overviewLabel && (
            <Link
              href={item.href}
              className="nav-services-mobile-overview"
              tabIndex={isOpen ? 0 : -1}
              onClick={handleSubLinkClick}
            >
              <span>{item.overviewLabel}</span>
              <span
                className="nav-services-mobile-overview-arrow"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          )}
          {item.children?.map((child) => (
            <Link
              key={child.label}
              href={child.href}
              tabIndex={isOpen ? 0 : -1}
              onClick={handleSubLinkClick}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

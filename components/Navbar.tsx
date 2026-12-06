"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export interface NavbarProps {
  brandName?: string;
  subtitle?: string;
}

const links = [
  ["Venues", "/venues"],
  ["The plan", "/dashboard"],
  ["Guests", "/guests"],
  ["Vendors", "/vendors"],
  ["Budget", "/budget"],
  ["Checklist", "/checklist"],
  ["RSVP", "/rsvp"],
] as const;

export function Navbar({
  brandName = "EVER AFTER",
  subtitle = "DESTINATION WEDDINGS",
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-nav">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        {brandName}
        <span className="brand-mark">{subtitle}</span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link
            href={href}
            key={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={isActive(href) ? "text-[#d47e6c] underline underline-offset-8" : ""}
          >
            {label}
          </Link>
        ))}
      </nav>

      <Link className="nav-cta" href="/dashboard">
        Start planning <ArrowUpRight size={14} />
      </Link>

      <button
        type="button"
        className="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <Link
              href={href}
              key={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={isActive(href) ? "font-semibold text-[#d47e6c]" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link href="/dashboard" onClick={() => setOpen(false)}>
            Start planning ↗
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

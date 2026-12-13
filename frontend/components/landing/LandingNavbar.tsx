"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { BandageMark } from "@/components/layout/AppShell";

const NAV_LINKS = [
  { href: "#platform", label: "Platform" },
  { href: "#technology", label: "Technology" },
  { href: "#research", label: "Research" },
  { href: "#features", label: "Features" },
  { href: "#about", label: "About" },
] as const;

export function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9E5DF] bg-[#F8F7F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2"
        >
          <BandageMark size={28} />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight text-[#242424]">
              WoundTrack Edge
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-wider text-[#707070] sm:block">
              Medical AI Research
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#707070] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-150 hover:text-[#242424]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="inline-flex min-h-[40px] items-center rounded-[8px] px-3.5 text-sm font-medium text-[#242424] transition-colors duration-150 hover:bg-[#EFECE6]"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] bg-[#350D18] px-4 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#4A1423]"
          >
            <span>Launch Platform</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] text-[#242424] md:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#E9E5DF] bg-[#FFFFFF] px-4 py-4 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-sm font-medium text-[#242424] hover:bg-[#F8F7F4]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E9E5DF] pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] text-sm font-semibold text-[#242424]"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#350D18] text-sm font-semibold text-[#FFFFFF]"
            >
              <span>Launch Platform</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Service Areas", href: "#service-areas" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/98 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.6)] py-2"
          : "bg-gradient-to-b from-black/80 to-transparent py-4"
      }`}
    >
      {/* Top bar */}
      <div className="bg-[#c8a44a] text-[#0a0a0a] text-xs font-semibold tracking-wide">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center py-1.5 gap-1">
          <span className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            (248) 230-8858
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            MON–FRI: 9AM–6PM &nbsp;|&nbsp; SAT–SUN: Appointments Only
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">
        {/* Logo */}
        <Link href="#home" className="flex-shrink-0">
          <Image
            src="https://prestigeprotectivefilm.com/wp-content/uploads/al_opt_content/IMAGE/prestigeprotectivefilm.com/wp-content/uploads/2024/04/prestige-protective-films-logo-edited.png.bv_resized_desktop.png.bv.webp?bv_host=prestigeprotectivefilm.com"
            alt="Prestige Protective Films Logo"
            width={180}
            height={60}
            className="h-12 w-auto object-contain"
            unoptimized
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-gray-300 hover:text-[#c8a44a] font-semibold text-sm uppercase tracking-wider px-3 py-2 transition-colors duration-200 group"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              {link.label}
              <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#c8a44a] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <a
          href="tel:2482308858"
          className="hidden lg:flex items-center gap-2 btn-gold text-sm"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          Call Now
        </a>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/98 backdrop-blur-md border-t border-[#c8a44a]/20 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-300 hover:text-[#c8a44a] font-semibold text-sm uppercase tracking-wider py-3 border-b border-white/5 transition-colors"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              {link.label}
            </Link>
          ))}
          <a href="tel:2482308858" className="btn-gold mt-4 text-center w-full block">
            Call (248) 230-8858
          </a>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState } from "react";
import Container from "../shared/Container";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between">

          <a href="/">
            <img
              src="/images/logo.svg"
              alt="The Lab Sneaker Cleaning"
              className="h-12 w-auto md:h-16"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-12 md:flex">
            <a href="/our-work" className="transition hover:text-[#00ADE4]">
              Our Work
            </a>

            <a href="/book" className="transition hover:text-[#00ADE4]">
              Book Your Clean
            </a>

            <a href="/contact" className="transition hover:text-[#00ADE4]">
              Contact Us
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="flex flex-col gap-1 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="h-0.5 w-6 bg-black"></span>
            <span className="h-0.5 w-6 bg-black"></span>
            <span className="h-0.5 w-6 bg-black"></span>
          </button>

        </div>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <div className="flex flex-col py-4">

            <a
              href="/"
              className="px-6 py-4 text-lg hover:bg-gray-50"
            >
              Home
            </a>

            <a
              href="/our-work"
              className="px-6 py-4 text-lg hover:bg-gray-50"
            >
              Our Work
            </a>

            <a
              href="/book"
              className="px-6 py-4 text-lg hover:bg-gray-50"
            >
              Book Your Clean
            </a>

            <a
              href="/contact"
              className="px-6 py-4 text-lg hover:bg-gray-50"
            >
              Contact Us
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}
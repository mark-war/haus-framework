"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/team", label: "Agents" },
    { href: "/news", label: "News" },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
      if (window.innerWidth >= 768) setIsOpen(false); // close mobile menu on desktop
    };

    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">


        {/* Desktop links */}
        {/* Desktop links */}
        {!isMobile && (
          <div className="md:flex gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium ${
                  pathname === link.href
                    ? "bg-blue-50 text-blue-600 rounded-md px-3 py-2"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md px-3 py-2 transition-colors duration-200"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* Hamburger button (mobile only) */}
        {isMobile && (
          <button
            className="flex items-center text-gray-700 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isOpen
                    ? "M6 18L18 6M6 6l12 12" // X icon when open
                    : "M4 6h16M4 12h16M4 18h16" // Hamburger icon when closed
                }
              />
            </svg>
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {isMobile && (
        <div
          className={`md:hidden bg-white shadow-lg rounded-b-lg px-4 pb-4 transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)} // close menu on click
              className={`block py-3 font-medium text-gray-700 hover:text-blue-600 border-b last:border-b-0 transition-colors duration-200 ${
                pathname === link.href ? "text-blue-600" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

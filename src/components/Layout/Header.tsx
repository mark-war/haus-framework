"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface HeaderProps {
  isTransparent?: boolean; // true for homepage
}

export default function Header({ isTransparent = false }: HeaderProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mainLinks = [
    { href: "/properties", label: "Buy" },
    { href: "/team", label: "Agents" },
    { href: "/news", label: "News" },
  ];

  const moreLinks = [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  // Detect scroll & resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Dynamic header styles
  const isTransparentHeader = isTransparent && !scrolled;

  const headerBg = isTransparentHeader
    ? "bg-transparent" // Transparent at top
    : "bg-white shadow-md"; // Solid color when scrolled

  const linkColor = isTransparentHeader ? "text-white" : "text-gray-700";
  const logoColor = isTransparentHeader ? "text-white" : "text-blue-600";
  const activeLinkColor = isTransparentHeader
    ? "text-yellow-300"
    : "text-blue-600";

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-colors duration-500 ${headerBg}`}
    >
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={`text-2xl font-bold tracking-tight ${logoColor}`}
        >
          Haus Framework
        </Link>

        {/* Desktop links */}
        {!isMobile && (
          <div className="flex items-center gap-8">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium border-b-2 pb-1 transition-all ${
                  pathname === link.href
                    ? `${activeLinkColor} border-current`
                    : `${linkColor} hover:text-blue-600 hover:border-blue-600 border-transparent`
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`font-medium flex items-center gap-1 ${linkColor} hover:text-blue-600 transition-colors`}
              >
                More
                <svg
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg w-40 py-2">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      onClick={() => setDropdownOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile menu button */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`${linkColor} focus:outline-none`}
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        )}
      </nav>

      {/* Mobile menu */}
      {isMobile && menuOpen && (
        <div className="bg-white border-t border-gray-200 shadow-lg px-6 pb-4">
          {[...mainLinks, { label: "More", submenu: moreLinks }].map((item) =>
            "submenu" in item ? (
              <div key={item.label} className="py-2">
                <div className="font-semibold text-gray-700">{item.label}</div>
                {item.submenu.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMenuOpen(false)}
                    className="block pl-4 py-2 text-gray-600 hover:text-blue-600"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-3 font-medium text-gray-700 hover:text-blue-600 ${
                  pathname === item.href ? "text-blue-600" : ""
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
}

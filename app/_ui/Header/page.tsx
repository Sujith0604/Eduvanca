"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

type NavItem = {
  title: string;
  path: string; // Should be in format "#section-id"
  icon: React.ReactNode;
};

type HeaderProps = {
  items: NavItem[];
};

const Header = ({ items }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(items[0].path);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Set up intersection observer to track active section
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: "0px 0px -50% 0px",
      }
    );

    // Observe all sections
    items.forEach((item) => {
      const section = document.getElementById(item.path.replace("#", ""));
      if (section) observerRef.current?.observe(section);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [items]);

  // Handle scroll for header background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (path: string) => {
    const sectionId = path.replace("#", "");
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-blue-600"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection(items[0].path)}
              className="flex items-center"
            >
              <Image
                src="https://eduvanca.com/Eduvanca_logo.png"
                alt="Eduvanca Logo"
                width={140}
                height={100}
                className="h-10 w-auto rounded-[50%] transition-transform duration-300 hover:scale-105"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <ul className="ml-10 flex items-center space-x-8">
              {items.map((item) => (
                <li key={item.title}>
                  <button
                    onClick={() => scrollToSection(item.path)}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item.path
                        ? "bg-blue-700 text-white"
                        : scrolled
                        ? "text-blue-600 hover:bg-blue-50"
                        : "text-white hover:bg-blue-500"
                    }`}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${
                scrolled ? "text-blue-600" : "text-white"
              } hover:bg-blue-500 hover:text-white focus:outline-none`}
            >
              {/* Hamburger icon */}
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-3">
            <ul className="px-2 pt-2 space-y-1">
              {items.map((item) => (
                <li key={item.title}>
                  <button
                    onClick={() => scrollToSection(item.path)}
                    className={`flex items-center w-full px-3 py-2 rounded-md text-base font-medium ${
                      activeSection === item.path
                        ? "bg-blue-700 text-white"
                        : scrolled
                        ? "text-blue-600 hover:bg-blue-50"
                        : "text-white hover:bg-blue-500"
                    }`}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

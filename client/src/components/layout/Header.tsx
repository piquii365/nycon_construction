import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, HardHat } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/materials", label: "Materials" },
    { path: "/shops", label: "Shops" },
    { path: "/boq", label: "BOQ" },
    { path: "/consultation", label: "Consultation" },
    { path: "/pricing", label: "Pricing" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className="w-full border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="app-container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <HardHat size={28} className="text-[var(--cta)]" />
          <span
            className="text-lg font-semibold"
            style={{ color: "var(--text)" }}
          >
            NyCon
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium ${
                isActive(link.path) ? "text-[var(--cta)]" : "text-[var(--text)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="py-2"
              >
                <span
                  className={`block ${
                    isActive(link.path)
                      ? "text-[var(--cta)]"
                      : "text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

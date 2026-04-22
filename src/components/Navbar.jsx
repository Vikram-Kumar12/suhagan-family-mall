import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);


  return (
    <>
      <div className="nav-root">

        {/* ─── Main Navbar ─── */}
        <nav className={`navbar ${scrolled ? "scrolled" : "transparent"}`}>
          {/* Announcement bar */}
          <div className="top-bar ">
            ✦ New Bridal Collection 2025 Arrived &nbsp;|&nbsp; Visit Us in
            Jamshedpur ✦
          </div>

          <div className="nav-inner">
            {/* Logo */}
            <a className="logo" href="#home">
              <span className="logo-title">Suhagan</span>
              <span className="logo-sub">The Family Mall</span>
            </a>

            {/* Desktop Links */}
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li
                  key={link.label}
                  className={`nav-link-item ${activeLink === link.label ? "active" : ""}`}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  onClick={() => setActiveLink(link.label)}
                >
                  <a
                    href={link.href}
                    className="nav-link-text"
                    style={{ display: "block" }}
                  >
                    {link.label}
                  </a>
                  <AnimatePresence>
                    {(hoveredLink === link.label ||
                      activeLink === link.label) && (
                      <motion.div
                        className="nav-underline"
                        layoutId="nav-underline"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        exit={{ scaleX: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      />
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            {/* Right Actions */}
            <div className="nav-actions">
              <a
                href="https://wa.me/917761021957"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-btn"
              >
                <svg
                  className="whatsapp-icon"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                WhatsApp Us
              </a>

              {/* Hamburger */}
              <button
                className="hamburger"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <span className="ham-line" style={{ width: "26px" }} />
                <span className="ham-line" style={{ width: "18px" }} />
                <span className="ham-line" style={{ width: "22px" }} />
              </button>
            </div>
          </div>

          {/* Scroll Progress Bar */}
          {scrolled && <ScrollProgressBar />}
        </nav>

        {/* ─── Mobile Full-Screen Menu ─── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Dark background */}
              <motion.div
                className="mobile-menu-bg"
                initial={{ scaleY: 0, transformOrigin: "top" }}
                animate={{ scaleY: 1 }}
                exit={{ scaleY: 0, transformOrigin: "top" }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              />

              <div className="mobile-menu-inner">
                {/* Header */}
                <div className="mobile-header">
                  <span className="mobile-logo-title">Suhagan</span>
                  <button
                    className="close-btn"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    ×
                  </button>
                </div>

                <div className="mobile-divider" />

                {/* Nav Links */}
                <nav className="mobile-links">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      className="mobile-link"
                      onClick={() => {
                        setActiveLink(link.label);
                        setMenuOpen(false);
                      }}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.15 + i * 0.07,
                        duration: 0.4,
                        ease: "easeOut",
                      }}
                    >
                      <span className="mobile-link-label">{link.label}</span>
                      <span className="mobile-link-arrow">→</span>
                    </motion.a>
                  ))}
                </nav>

                {/* Footer */}
                <div className="mobile-footer">
                  <a
                    href="https://wa.me/917761021957"
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-wa-btn"
                    onClick={() => setMenuOpen(false)}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                    WhatsApp Us Now
                  </a>
                  <p className="mobile-store-info mt-20">
                    Jamshedpur, Jharkhand · Open 10am – 9pm
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}

// Scroll Progress Component
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div className="scroll-progress" style={{ width: `${progress}%` }} />;
}

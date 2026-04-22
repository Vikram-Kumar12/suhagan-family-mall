import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ─── Real links ───────────────────────────────────────────────────
const WA_LINK = "https://wa.me/917761021957";
const PHONE   = "+91 77610 21957";
const INSTA   = "https://www.instagram.com/suhagan___/";
const FB      = "https://www.facebook.com/suhagan.familymall/";

const NAV_LINKS = [
  { label: "Home",        href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery",     href: "#gallery" },
  { label: "About Us",    href: "#about" },
  { label: "Reviews",     href: "#reviews" },
  { label: "Contact",     href: "#contact" },
];

const COLLECTIONS = [
  "Bridal Wear",
  "Sarees",
  "Lehengas",
  "Kids Wear",
  "Men's Wear",
];

// ─── Main Footer ─────────────────────────────────────────────────
export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --brand-red:    #B11226;
          --brand-orange: #F36C21;
          --bg-dark:      #0d0205;
          --text-dark:    #1A1A1A;
          --text-muted:   #555555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ─── Footer wrapper ─── */
        .ft-footer {
          background: #080103;
          font-family: 'Montserrat', sans-serif;
          overflow: hidden;
          position: relative;
        }

        /* ─── Large brand watermark ─── */
        .ft-watermark {
          position: absolute;
          bottom: 60px;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(80px, 14vw, 200px);
          font-weight: 600;
          color: rgba(255,255,255,0.018);
          white-space: nowrap;
          pointer-events: none;
          letter-spacing: 8px;
          user-select: none;
          z-index: 0;
        }

        /* ─── Top CTA banner ─── */
        .ft-cta-banner {
          position: relative;
          z-index: 1;
          padding: 72px 6vw;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          flex-wrap: wrap;
        }

        .ft-cta-left {}

        .ft-cta-tag {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3.5px;
          text-transform: uppercase;
          color: var(--brand-orange);
          margin-bottom: 12px;
        }

        .ft-cta-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(32px, 5vw, 68px);
          font-weight: 300;
          color: white;
          line-height: 0.95;
          letter-spacing: -0.5px;
        }

        .ft-cta-headline em {
          font-style: italic;
          color: rgba(255,255,255,0.35);
        }

        .ft-cta-right {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
        }

        .ft-wa-big {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 16px 36px;
          background: var(--brand-red);
          color: white;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .ft-wa-big::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.1);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
        }

        .ft-wa-big:hover::after { transform: translateX(0); }
        .ft-wa-big:hover {
          box-shadow: 0 8px 32px rgba(177,18,38,0.4);
        }

        .ft-phone-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: rgba(255,255,255,0.4);
          text-decoration: none;
          letter-spacing: 0.5px;
          transition: color 0.3s ease;
        }

        .ft-phone-link:hover { color: rgba(255,255,255,0.8); }

        /* ─── Main grid ─── */
        .ft-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.2fr;
          gap: 0;
          padding: 64px 6vw;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .ft-col {
          padding-right: 40px;
        }

        .ft-col:last-child { padding-right: 0; }

        /* Brand col */
        .ft-brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 34px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: white;
          line-height: 1;
          margin-bottom: 4px;
        }

        .ft-brand-sub {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 3.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          margin-bottom: 20px;
        }

        .ft-brand-desc {
          font-size: 12.5px;
          font-weight: 300;
          color: rgba(255,255,255,0.35);
          line-height: 1.8;
          margin-bottom: 28px;
          max-width: 280px;
        }

        /* Social icons */
        .ft-socials {
          display: flex;
          gap: 10px;
        }

        .ft-social {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .ft-social:hover {
          border-color: var(--brand-orange);
          color: var(--brand-orange);
          background: rgba(243,108,33,0.08);
        }

        /* Col headers */
        .ft-col-title {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 24px;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        /* Links */
        .ft-links {
          display: flex;
          flex-direction: column;
          gap: 0;
          list-style: none;
        }

        .ft-link-item a {
          display: block;
          font-size: 12.5px;
          font-weight: 400;
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          padding: 7px 0;
          letter-spacing: 0.3px;
          transition: all 0.25s ease;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          position: relative;
          padding-left: 0;
        }

        .ft-link-item a::before {
          content: '—';
          position: absolute;
          left: -16px;
          opacity: 0;
          color: var(--brand-orange);
          transition: all 0.25s ease;
        }

        .ft-link-item a:hover {
          color: rgba(255,255,255,0.85);
          padding-left: 16px;
        }

        .ft-link-item a:hover::before { opacity: 1; }

        /* Store info col */
        .ft-store-info {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ft-store-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .ft-store-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.22);
        }

        .ft-store-val {
          font-size: 12.5px;
          color: rgba(255,255,255,0.55);
          font-weight: 300;
          letter-spacing: 0.3px;
          line-height: 1.5;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        a.ft-store-val:hover { color: var(--brand-orange); }

        .ft-store-val.phone {
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,0.75);
          letter-spacing: 0.5px;
        }

        /* ─── Bottom bar ─── */
        .ft-bottom {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 22px 6vw;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ft-copy {
          font-size: 10.5px;
          color: rgba(255,255,255,0.2);
          letter-spacing: 0.5px;
          font-weight: 300;
        }

        .ft-copy span {
          color: var(--brand-red);
          font-weight: 500;
        }

        .ft-bottom-links {
          display: flex;
          gap: 24px;
        }

        .ft-bottom-link {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.18);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .ft-bottom-link:hover { color: rgba(255,255,255,0.5); }

        /* Scroll to top */
        .ft-scroll-top {
          width: 40px;
          height: 40px;
          border: 1px solid rgba(255,255,255,0.1);
          background: none;
          color: rgba(255,255,255,0.35);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .ft-scroll-top:hover {
          border-color: var(--brand-red);
          color: var(--brand-red);
          background: rgba(177,18,38,0.08);
        }

        /* Red accent line top of footer */
        .ft-top-accent {
          height: 2px;
          background: linear-gradient(90deg, var(--brand-red), var(--brand-orange), transparent);
        }

        /* ─── Floating WhatsApp button ─── */
        .ft-float-wa {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 999;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #25D366;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(37,211,102,0.4);
          transition: all 0.3s ease;
        }

        .ft-float-wa:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 32px rgba(37,211,102,0.55);
        }

        .ft-float-tooltip {
          position: absolute;
          right: 64px;
          top: 50%;
          transform: translateY(-50%);
          background: #0d0205;
          color: white;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          white-space: nowrap;
          padding: 7px 14px;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .ft-float-wa:hover .ft-float-tooltip { opacity: 1; }

        /* ─── Responsive ─── */
        @media (max-width: 900px) {
          .ft-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
          .ft-col { padding-right: 0; }
        }

        @media (max-width: 600px) {
          .ft-grid { grid-template-columns: 1fr; padding: 48px 20px; }
          .ft-cta-banner { padding: 52px 20px; flex-direction: column; align-items: flex-start; }
          .ft-cta-right { width: 100%; }
          .ft-wa-big { width: 100%; justify-content: center; }
          .ft-bottom { flex-direction: column; align-items: flex-start; padding: 20px; }
          .ft-bottom-links { flex-wrap: wrap; gap: 16px; }
          .ft-float-wa { bottom: 20px; right: 20px; width: 50px; height: 50px; }
        }
      `}</style>

      <footer className="ft-footer" ref={ref}>

        {/* Red accent top line */}
        <div className="ft-top-accent" />

        {/* Large watermark */}
        <div className="ft-watermark" aria-hidden="true">SUHAGAN</div>

        {/* ─── Top CTA Banner ─── */}
        <motion.div
          className="ft-cta-banner"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ft-cta-left">
            <p className="ft-cta-tag">Ready to Shop?</p>
            <h2 className="ft-cta-headline">
              Your Perfect Outfit <br />
              <em>Awaits You.</em>
            </h2>
          </div>

          <div className="ft-cta-right">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="ft-wa-big">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Chat on WhatsApp
            </a>
            <a href={`tel:${PHONE}`} className="ft-phone-link">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.66A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006.94 6.94l1.41-1.41a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              {PHONE}
            </a>
          </div>
        </motion.div>

        {/* ─── Main Grid ─── */}
        <motion.div
          className="ft-grid"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {/* Brand */}
          <div className="ft-col">
            <p className="ft-brand-name">Suhagan</p>
            <p className="ft-brand-sub">The Family Mall</p>
            <p className="ft-brand-desc">
              Jamshedpur's most-loved destination for bridal and family fashion.
              Where every thread carries a story and every occasion becomes a memory.
            </p>
            <div className="ft-socials">
              <a href={INSTA} target="_blank" rel="noreferrer" className="ft-social" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href={FB} target="_blank" rel="noreferrer" className="ft-social" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="ft-social" aria-label="WhatsApp">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="ft-col">
            <p className="ft-col-title">Quick Links</p>
            <ul className="ft-links">
              {NAV_LINKS.map((l) => (
                <li className="ft-link-item" key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="ft-col">
            <p className="ft-col-title">Collections</p>
            <ul className="ft-links">
              {COLLECTIONS.map((c) => (
                <li className="ft-link-item" key={c}>
                  <a href="#collections">{c}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Info */}
          <div className="ft-col">
            <p className="ft-col-title">Store Info</p>
            <div className="ft-store-info">
              <div className="ft-store-item">
                <span className="ft-store-label">Phone</span>
                <a href={`tel:${PHONE}`} className="ft-store-val phone">{PHONE}</a>
              </div>
              <div className="ft-store-item">
                <span className="ft-store-label">WhatsApp</span>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="ft-store-val">
                  Chat with us →
                </a>
              </div>
              <div className="ft-store-item">
                <span className="ft-store-label">Instagram</span>
                <a href={INSTA} target="_blank" rel="noreferrer" className="ft-store-val">
                  @suhagan___
                </a>
              </div>
              <div className="ft-store-item">
                <span className="ft-store-label">Facebook</span>
                <a href={FB} target="_blank" rel="noreferrer" className="ft-store-val">
                  suhagan.familymall
                </a>
              </div>
              <div className="ft-store-item">
                <span className="ft-store-label">Location</span>
                <span className="ft-store-val">Jamshedpur, Jharkhand</span>
              </div>
              <div className="ft-store-item">
                <span className="ft-store-label">Hours</span>
                <span className="ft-store-val">Mon–Sat: 10AM – 9PM<br />Sun: 11AM – 8PM</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─── Bottom Bar ─── */}
        <div className="ft-bottom">
          <p className="ft-copy">
            © {new Date().getFullYear()} <span>Suhagan The Family Mall</span>. All rights reserved. · Jamshedpur, Jharkhand.
          </p>
          <div className="ft-bottom-links">
            <a href="#home" className="ft-bottom-link">Privacy</a>
            <a href="#home" className="ft-bottom-link">Terms</a>
            <a href="#home" className="ft-bottom-link">Sitemap</a>
          </div>
          <button className="ft-scroll-top" onClick={scrollTop} aria-label="Scroll to top">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>
        </div>

      </footer>

      {/* ─── Floating WhatsApp Button ─── */}
      <a href={WA_LINK} target="_blank" rel="noreferrer" className="ft-float-wa" aria-label="WhatsApp">
        <span className="ft-float-tooltip">Chat with us</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </a>
    </>
  );
}
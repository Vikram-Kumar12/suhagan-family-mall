import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// ─── Real contact details ─────────────────────────────────────────
const PHONE    = "+91 77610 21957";
const WA_LINK  = "https://wa.me/917761021957";
const INSTA    = "https://www.instagram.com/suhagan___/";
const FB       = "https://www.facebook.com/suhagan.familymall/";
const ADDRESS  = "Suhagan The Family Mall, Jamshedpur, Jharkhand, India";
const MAPS_URL = "https://maps.google.com/?q=Suhagan+Family+Mall+Jamshedpur";
const HOURS    = [
  { days: "Monday – Saturday", time: "10:00 AM – 9:00 PM" },
  { days: "Sunday",            time: "11:00 AM – 8:00 PM" },
  { days: "Public Holidays",   time: "11:00 AM – 8:00 PM" },
];

// ─── Info Card ────────────────────────────────────────────────────
function InfoCard({ icon, label, value, href, delay, inView }) {
  const inner = (
    <motion.div
      className="ct-info-card"
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="ct-info-icon">{icon}</span>
      <div>
        <p className="ct-info-label">{label}</p>
        <p className="ct-info-value">{value}</p>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
        {inner}
      </a>
    );
  }
  return inner;
}

// ─── WhatsApp Quick Message ───────────────────────────────────────
function QuickMessage() {
  const [msg, setMsg] = useState("");
  const messages = [
    "I'd like to enquire about bridal wear",
    "I'm looking for sarees for a function",
    "What are your latest lehenga designs?",
    "I need kids ethnic wear for Diwali",
  ];

  const send = (text) => {
    const encoded = encodeURIComponent(text || msg || "Hello! I'd like to know more about your collections.");
    window.open(`${WA_LINK}?text=${encoded}`, "_blank");
  };

  return (
    <div className="ct-wa-box">
      <div className="ct-wa-header">
        <div className="ct-wa-dot" />
        <span className="ct-wa-label">Quick WhatsApp Message</span>
      </div>

      <p className="ct-wa-hint">Tap a quick message or type your own:</p>

      <div className="ct-quick-msgs">
        {messages.map((m) => (
          <button key={m} className="ct-quick-chip" onClick={() => send(m)}>
            {m}
          </button>
        ))}
      </div>

      <div className="ct-wa-input-row">
        <input
          className="ct-wa-input"
          type="text"
          placeholder="Or type a custom message..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="ct-wa-send" onClick={() => send()} aria-label="Send">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── Hours Table ──────────────────────────────────────────────────
function HoursTable({ inView }) {
  return (
    <motion.div
      className="ct-hours"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.5, duration: 0.7 }}
    >
      <p className="ct-hours-title">Store Hours</p>
      {HOURS.map((h, i) => (
        <div className="ct-hours-row" key={i}>
          <span className="ct-hours-day">{h.days}</span>
          <span className="ct-hours-time">{h.time}</span>
        </div>
      ))}
      <div className="ct-open-badge">
        <span className="ct-open-dot" />
        Open Today
      </div>
    </motion.div>
  );
}

// ─── Map Embed ────────────────────────────────────────────────────
function MapEmbed() {
  return (
    <div className="ct-map-wrap">
      <iframe
        title="Suhagan Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14717.25!2d86.2029!3d22.8046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e31c6e000001%3A0x1!2sJamshedpur%2C+Jharkhand!5e0!3m2!1sen!2sin!4v1"
        width="100%"
        height="100%"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noreferrer"
        className="ct-map-overlay"
      >
        <span className="ct-map-pin">📍</span>
        <span className="ct-map-open-text">Open in Maps →</span>
      </a>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────
export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --brand-red:    #B11226;
          --brand-orange: #F36C21;
          --bg:           #FFFFFF;
          --bg-dark:      #0d0205;
          --text-dark:    #1A1A1A;
          --text-muted:   #555555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ─── Section ─── */
        .ct-section {
          background: var(--bg-dark);
          font-family: 'Montserrat', sans-serif;
          overflow: hidden;
        }

        /* ─── Top split: left info + right map ─── */
        .ct-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 620px;
        }

        /* Left panel */
        .ct-left {
          padding: 90px 6vw;
          background: var(--bg-dark);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0;
        }

        .ct-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 22px;
        }

        .ct-eyebrow-line {
          width: 36px; height: 1px;
          background: var(--brand-orange);
          flex-shrink: 0;
        }

        .ct-eyebrow-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--brand-orange);
        }

        .ct-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 4.5vw, 62px);
          font-weight: 300;
          color: #fff;
          line-height: 1.0;
          letter-spacing: -0.5px;
          margin-bottom: 14px;
        }

        .ct-headline em {
          font-style: italic;
          color: rgba(255,255,255,0.45);
        }

        .ct-subtext {
          font-size: 13px;
          font-weight: 300;
          color: rgba(255,255,255,0.4);
          line-height: 1.7;
          margin-bottom: 48px;
          max-width: 380px;
        }

        /* Info cards */
        .ct-info-cards {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-bottom: 40px;
        }

        .ct-info-card {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 18px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: background 0.2s ease;
          cursor: default;
        }

        a .ct-info-card {
          cursor: pointer;
        }

        a:hover .ct-info-card {
          padding-left: 8px;
          transition: padding 0.3s ease;
        }

        a:hover .ct-info-value {
          color: var(--brand-orange) !important;
        }

        .ct-info-icon {
          font-size: 20px;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          flex-shrink: 0;
        }

        .ct-info-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          margin-bottom: 4px;
        }

        .ct-info-value {
          font-size: 13.5px;
          font-weight: 400;
          color: rgba(255,255,255,0.85);
          transition: color 0.3s ease;
          letter-spacing: 0.3px;
        }

        /* Social row */
        .ct-socials {
          display: flex;
          gap: 12px;
          margin-top: 4px;
        }

        .ct-social-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 18px;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.6);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .ct-social-btn:hover {
          border-color: var(--brand-orange);
          color: var(--brand-orange);
          background: rgba(243,108,33,0.06);
        }

        /* Right panel: map */
        .ct-right {
          position: relative;
          background: #1a0a0d;
        }

        .ct-map-wrap {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .ct-map-overlay {
          position: absolute;
          bottom: 20px;
          left: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          background: var(--brand-red);
          color: white;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 0.3s ease;
          z-index: 2;
        }

        .ct-map-overlay:hover { background: #8f0e1e; }
        .ct-map-pin { font-size: 14px; }

        /* ─── WhatsApp box ─── */
        .ct-wa-section {
          background: #120508;
          padding: 72px 6vw;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: start;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        .ct-wa-box {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          padding: 32px;
        }

        .ct-wa-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .ct-wa-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #25D366;
          animation: waPulse 2s infinite;
        }

        @keyframes waPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(37,211,102,0.4); }
          50%       { opacity: 0.8; box-shadow: 0 0 0 6px rgba(37,211,102,0); }
        }

        .ct-wa-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #25D366;
        }

        .ct-wa-hint {
          font-size: 12px;
          color: rgba(255,255,255,0.35);
          margin-bottom: 18px;
          font-weight: 300;
          line-height: 1.5;
        }

        .ct-quick-msgs {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .ct-quick-chip {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.65);
          font-family: 'Montserrat', sans-serif;
          font-size: 11.5px;
          font-weight: 400;
          padding: 10px 14px;
          text-align: left;
          cursor: pointer;
          transition: all 0.25s ease;
          letter-spacing: 0.2px;
        }

        .ct-quick-chip:hover {
          border-color: #25D366;
          color: white;
          background: rgba(37,211,102,0.06);
          padding-left: 20px;
        }

        .ct-wa-input-row {
          display: flex;
          gap: 8px;
        }

        .ct-wa-input {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          font-family: 'Montserrat', sans-serif;
          font-size: 12px;
          padding: 10px 14px;
          outline: none;
          transition: border-color 0.3s ease;
        }

        .ct-wa-input::placeholder { color: rgba(255,255,255,0.25); }
        .ct-wa-input:focus { border-color: #25D366; }

        .ct-wa-send {
          width: 44px;
          height: 44px;
          background: #25D366;
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
          flex-shrink: 0;
        }

        .ct-wa-send:hover { background: #1da851; }

        /* ─── Hours ─── */
        .ct-hours {
          padding: 32px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.02);
        }

        .ct-hours-title {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--brand-orange);
          margin-bottom: 24px;
        }

        .ct-hours-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 13px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          gap: 16px;
        }

        .ct-hours-row:last-of-type { border-bottom: none; }

        .ct-hours-day {
          font-size: 12px;
          font-weight: 400;
          color: rgba(255,255,255,0.55);
          letter-spacing: 0.3px;
        }

        .ct-hours-time {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          letter-spacing: 0.3px;
          white-space: nowrap;
        }

        .ct-open-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #25D366;
        }

        .ct-open-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #25D366;
          animation: waPulse 2s infinite;
        }

        /* ─── Responsive ─── */
        @media (max-width: 900px) {
          .ct-top { grid-template-columns: 1fr; }
          .ct-right { height: 340px; position: relative; }
          .ct-left { padding: 64px 24px; }
          .ct-wa-section { grid-template-columns: 1fr; gap: 32px; padding: 56px 24px; }
        }

        @media (max-width: 480px) {
          .ct-socials { flex-direction: column; }
          .ct-headline { font-size: 34px; }
        }
      `}</style>

      <section className="ct-section" id="contact" ref={ref}>

        {/* ─── Top: Info + Map ─── */}
        <div className="ct-top">

          {/* Left info */}
          <div className="ct-left">
            <motion.div
              className="ct-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <span className="ct-eyebrow-line" />
              <span className="ct-eyebrow-text">Get In Touch</span>
            </motion.div>

            <motion.h2
              className="ct-headline"
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Visit Us <br />
              <em>in Jamshedpur.</em>
            </motion.h2>

            <motion.p
              className="ct-subtext"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.28, duration: 0.7 }}
            >
              We'd love to welcome you to our store. Walk in anytime, or reach us on
              WhatsApp for a quick query — we respond fast.
            </motion.p>

            {/* Info cards */}
            <div className="ct-info-cards">
              <InfoCard
                icon="📞"
                label="Call / WhatsApp"
                value={PHONE}
                href={WA_LINK}
                delay={0.35}
                inView={inView}
              />
              <InfoCard
                icon="📍"
                label="Store Address"
                value={ADDRESS}
                href={MAPS_URL}
                delay={0.45}
                inView={inView}
              />
              <InfoCard
                icon="🕙"
                label="Open Hours"
                value="Mon–Sat 10AM–9PM · Sun 11AM–8PM"
                delay={0.55}
                inView={inView}
              />
            </div>

            {/* Social buttons */}
            <motion.div
              className="ct-socials"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              <a href={INSTA} target="_blank" rel="noreferrer" className="ct-social-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </a>

              <a href={FB} target="_blank" rel="noreferrer" className="ct-social-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
            </motion.div>
          </div>

          {/* Right: map */}
          <div className="ct-right">
            <MapEmbed />
          </div>
        </div>

        {/* ─── WhatsApp + Hours ─── */}
        <div className="ct-wa-section">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
          >
            <QuickMessage />
          </motion.div>

          <HoursTable inView={true} />
        </div>

      </section>
    </>
  );
}
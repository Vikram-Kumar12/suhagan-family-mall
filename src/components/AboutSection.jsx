import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

// ─── Trust Pillars ───────────────────────────────────────────────
const PILLARS = [
  {
    number: "01",
    title: "Unmatched Quality",
    desc: "Every fabric is hand-selected from India's finest weavers. We settle for nothing less than premium.",
  },
  {
    number: "02",
    title: "Fair Pricing",
    desc: "Luxury doesn't have to break the bank. We bring you the best value without compromising on craft.",
  },
  {
    number: "03",
    title: "Family-First Service",
    desc: "From bridal consultations to kids' fits — our staff treats every customer like family.",
  },
];

// ─── Collage images ───────────────────────────────────────────────
const COLLAGE = [
  {
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=80",
    alt: "Bridal collection",
    style: { gridColumn: "1 / 3", gridRow: "1 / 3" },
  },
  {
    src: "https://images.unsplash.com/photo-1771654104164-6c52b5280eb5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Saree draping",
    style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
  },
  {
    src: "https://images.unsplash.com/photo-1762709413447-15781dbc08f7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Men's fashion",
    style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
  },
  {
    src: "https://images.unsplash.com/photo-1560506840-ec148e82a604?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Kids ethnic",
    style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
  },
  {
    src: "https://images.unsplash.com/photo-1767790693650-fba384391d8e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Lehenga",
    style: { gridColumn: "2 / 4", gridRow: "3 / 4" },
  },
];

// ─── Pillar Card ─────────────────────────────────────────────────
function PillarCard({ pillar, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="abt-pillar"
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="abt-pillar-num">{pillar.number}</span>
      <div className="abt-pillar-divider" />
      <h3 className="abt-pillar-title">{pillar.title}</h3>
      <p className="abt-pillar-desc">{pillar.desc}</p>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────
export default function AboutSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const collageRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const collageInView = useInView(collageRef, { once: true, margin: "-80px" });

  // Subtle parallax on collage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const collageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --brand-red: #B11226;
          --brand-orange: #F36C21;
          --bg: #FFFFFF;
          --bg-soft: #F8F8F8;
          --text-dark: #1A1A1A;
          --text-muted: #555555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ─── Section ─── */
        .abt-section {
          background: var(--bg);
          font-family: 'Montserrat', sans-serif;
          overflow: hidden;
        }

        /* ─── Top band: full-bleed red strip ─── */
        .abt-band {
          background: var(--brand-red);
          padding: 20px 6vw;
          display: flex;
          align-items: center;
          gap: 48px;
          overflow: hidden;
        }

        .abt-band-track {
          display: flex;
          gap: 48px;
          animation: bandScroll 18s linear infinite;
          flex-shrink: 0;
          white-space: nowrap;
        }

        @keyframes bandScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .abt-band-item {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-shrink: 0;
        }

        .abt-band-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          flex-shrink: 0;
        }

        .abt-band-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.85);
        }

        /* ─── Main content ─── */
        .abt-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          min-height: 600px;
        }

        /* Left: story text */
        .abt-left {
          padding: 90px 6vw 90px 6vw;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .abt-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }

        .abt-eyebrow-line {
          width: 36px;
          height: 1px;
          background: var(--brand-orange);
          flex-shrink: 0;
        }

        .abt-eyebrow-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--brand-orange);
        }

        .abt-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 4.5vw, 62px);
          font-weight: 300;
          color: var(--text-dark);
          line-height: 1.0;
          letter-spacing: -0.5px;
          margin-bottom: 28px;
        }

        .abt-headline strong {
          font-weight: 600;
          color: var(--brand-red);
          display: block;
        }

        .abt-headline em {
          font-style: italic;
          color: var(--text-muted);
        }

        .abt-story {
          font-size: 14px;
          font-weight: 300;
          color: var(--text-muted);
          line-height: 1.9;
          margin-bottom: 16px;
          max-width: 440px;
        }

        .abt-story span {
          color: var(--text-dark);
          font-weight: 500;
        }

        .abt-since {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 32px;
        }

        .abt-since-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 52px;
          font-weight: 300;
          color: var(--brand-red);
          line-height: 1;
          opacity: 0.18;
        }

        .abt-since-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* Right: collage */
        .abt-right {
          position: relative;
          background: var(--bg-soft);
          overflow: hidden;
        }

        .abt-collage-wrap {
          position: absolute;
          inset: 24px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: repeat(3, 1fr);
          gap: 8px;
          will-change: transform;
        }

        .abt-collage-item {
          overflow: hidden;
          position: relative;
        }

        .abt-collage-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .abt-collage-item:hover .abt-collage-img {
          transform: scale(1.05);
        }

        /* Decorative red accent on collage */
        .abt-collage-accent {
          position: absolute;
          bottom: 24px;
          right: 24px;
          width: 64px;
          height: 64px;
          border: 2px solid var(--brand-red);
          opacity: 0.25;
          pointer-events: none;
          z-index: 2;
        }

        /* ─── Pillars ─── */
        .abt-pillars-wrap {
          background: var(--bg-soft);
          padding: 80px 6vw;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .abt-pillars-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 48px;
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .abt-pillars-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(0,0,0,0.08);
        }

        .abt-pillars {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
        }

        .abt-pillar {
          padding: 36px 40px 36px 0;
          border-right: 1px solid rgba(0,0,0,0.08);
          padding-right: 40px;
        }

        .abt-pillar:first-child { padding-left: 0; }
        .abt-pillar:last-child { border-right: none; padding-right: 0; }
        .abt-pillar:not(:first-child) { padding-left: 40px; }

        .abt-pillar-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 13px;
          font-weight: 400;
          color: var(--brand-red);
          letter-spacing: 2px;
          opacity: 0.6;
        }

        .abt-pillar-divider {
          width: 24px;
          height: 1px;
          background: var(--brand-orange);
          margin: 14px 0;
        }

        .abt-pillar-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 600;
          color: var(--text-dark);
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .abt-pillar-desc {
          font-size: 12.5px;
          font-weight: 300;
          color: var(--text-muted);
          line-height: 1.8;
        }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .abt-left { padding: 70px 4vw; }
        }

        @media (max-width: 768px) {
          .abt-body { grid-template-columns: 1fr; }

          .abt-right {
            height: 380px;
            order: -1;
          }

          .abt-left { padding: 60px 20px; }

          .abt-pillars {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .abt-pillar {
            border-right: none;
            border-bottom: 1px solid rgba(0,0,0,0.08);
            padding: 28px 0 !important;
          }

          .abt-pillar:last-child { border-bottom: none; }
          .abt-pillars-wrap { padding: 60px 20px; }
        }
      `}</style>

      <section className="abt-section" id="about" ref={sectionRef}>

        {/* ─── Scrolling band ─── */}
        <div className="abt-band" aria-hidden="true">
          {/* Doubled for seamless loop */}
          {[0, 1].map((pass) => (
            <div className="abt-band-track" key={pass}>
              {["Premium Fabrics", "Bridal Specialists", "15+ Years", "Jamshedpur's Finest", "Family Fashion", "Trusted by 10,000+ Families"].map((t) => (
                <div className="abt-band-item" key={t}>
                  <div className="abt-band-dot" />
                  <span className="abt-band-text">{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* ─── Main body ─── */}
        <div className="abt-body">

          {/* Left: story */}
          <div className="abt-left" ref={headerRef}>
            <motion.div
              className="abt-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <span className="abt-eyebrow-line" />
              <span className="abt-eyebrow-text">Our Story</span>
            </motion.div>

            <motion.h2
              className="abt-headline"
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Where <em>Tradition</em> <br />
              Meets <strong>Elegance.</strong>
            </motion.h2>

            <motion.p
              className="abt-story"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Born in the heart of <span>Jamshedpur</span>, Suhagan began as a small dream —
              to give every family access to clothing that feels as special as the moments they dress for.
            </motion.p>

            <motion.p
              className="abt-story"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.42, duration: 0.7 }}
            >
              Over <span>15 years</span>, we've grown into Jharkhand's most loved family mall —
              curating bridal lehengas, silk sarees, kids ethnic wear and men's sherwanis
              under one roof, with <span>prices that respect your budget</span>.
            </motion.p>

            <motion.div
              className="abt-since"
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <span className="abt-since-num">2009</span>
              <span className="abt-since-label">Est. in<br />Jamshedpur</span>
            </motion.div>
          </div>

          {/* Right: collage */}
          <div className="abt-right" ref={collageRef}>
            <motion.div
              className="abt-collage-wrap"
              style={{ y: collageY }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={collageInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {COLLAGE.map((img, i) => (
                <motion.div
                  key={i}
                  className="abt-collage-item"
                  style={img.style}
                  initial={{ opacity: 0 }}
                  animate={collageInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
                >
                  <img src={img.src} alt={img.alt} className="abt-collage-img" loading="lazy" />
                </motion.div>
              ))}
            </motion.div>
            <div className="abt-collage-accent" />
          </div>
        </div>

        {/* ─── Trust Pillars ─── */}
        <div className="abt-pillars-wrap">
          <p className="abt-pillars-label">Why Families Choose Us</p>
          <div className="abt-pillars">
            {PILLARS.map((p, i) => (
              <PillarCard key={p.number} pillar={p} index={i} />
            ))}
          </div>
        </div>

      </section>
    </>
  );
}
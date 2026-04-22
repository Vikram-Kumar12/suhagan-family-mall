import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// ─── Data ───────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "bridal", label: "Bridal Wear" },
  { id: "sarees", label: "Sarees" },
  { id: "lehengas", label: "Lehengas" },
  { id: "kids", label: "Kids Wear" },
  { id: "mens", label: "Men's Wear" },
];

const ITEMS = [
  {
    id: 1, category: "bridal", size: "tall",
    title: "Royal Bridal Lehenga",
    tag: "New Arrival",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
  },
  {
    id: 2, category: "sarees", size: "wide",
    title: "Banarasi Silk Saree",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1647403784864-ac3c73155b4a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3, category: "lehengas", size: "square",
    title: "Festive Lehenga Choli",
    tag: "Festival Pick",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85",
  },
  {
    id: 4, category: "mens", size: "square",
    title: "Sherwani Collection",
    tag: "Groom's Special",
    img: "https://images.unsplash.com/photo-1762709413447-15781dbc08f7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5, category: "kids", size: "tall",
    title: "Kids Ethnic Wear",
    tag: "Cute & Comfy",
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80",
  },
  {
    id: 6, category: "bridal", size: "wide",
    title: "Bridal Dupatta Set",
    tag: "Exclusive",
    img: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&q=80",
  },
  {
    id: 7, category: "sarees", size: "square",
    title: "Chiffon Party Saree",
    tag: "Trending",
    img: "https://images.unsplash.com/flagged/photo-1565293859496-47a9e90fbc78?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8, category: "lehengas", size: "tall",
    title: "Designer Lehenga",
    tag: "Limited",
    img: "https://images.unsplash.com/photo-1767955694884-d4bf352c23c2?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 9, category: "mens", size: "square",
    title: "Kurta Pajama Set",
    tag: "Classic",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────
function getGridClass(size) {
  if (size === "tall") return "item-tall";
  if (size === "wide") return "item-wide";
  return "item-square";
}

// ─── Section Header ───────────────────────────────────────────────
function SectionHeader({ eyebrow, title, accent, subtitle }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="col-section-header">
      <motion.div
        className="col-eyebrow"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <span className="col-eyebrow-line" />
        <span className="col-eyebrow-text">{eyebrow}</span>
      </motion.div>

      <motion.h2
        className="col-title"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}{" "}
        <span className="col-title-accent">{accent}</span>
      </motion.h2>

      <motion.p
        className="col-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
      >
        {subtitle}
      </motion.p>
    </div>
  );
}

// ─── Single Card ─────────────────────────────────────────────────
function CollectionCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className={`col-card ${getGridClass(item.size)}`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <motion.div
        className="col-card-img-wrap"
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
      >
        <img
          src={item.img}
          alt={item.title}
          className="col-card-img w-full h-full object-contain md:object-cover block"
          // width: 100%;
          // height: 100%;
          // object-fit: cover;
          // display: block;
          loading="lazy"
        />
      </motion.div>

      {/* Dark overlay on hover */}
      <motion.div
        className="col-card-overlay"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      />

      {/* Tag */}
      <div className="col-card-tag">{item.tag}</div>

      {/* Info reveal */}
      <motion.div
        className="col-card-info"
        animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <p className="col-card-category">
          {CATEGORIES.find((c) => c.id === item.category)?.label}
        </p>
        <h3 className="col-card-title">{item.title}</h3>
        <a
          href="https://wa.me/917761021957"
          target="_blank"
          rel="noreferrer"
          className="col-card-cta"
          onClick={(e) => e.stopPropagation()}
        >
          Enquire Now →
        </a>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────
export default function CollectionsSection() {
  const [active, setActive] = useState("all");

  const filtered = active === "all"
    ? ITEMS
    : ITEMS.filter((i) => i.category === active);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --brand-red: #B11226;
          --brand-orange: #F36C21;
          --bg: #F8F8F8;
          --text-dark: #1A1A1A;
          --text-muted: #555555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ─── Section wrapper ─── */
        .col-section {
          background: var(--bg);
          padding: 100px 6vw 120px;
          font-family: 'Montserrat', sans-serif;
          overflow: hidden;
        }

        /* ─── Header ─── */
        .col-section-header {
          max-width: 600px;
          margin-bottom: 56px;
        }

        .col-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }

        .col-eyebrow-line {
          width: 36px;
          height: 1px;
          background: var(--brand-orange);
          flex-shrink: 0;
        }

        .col-eyebrow-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--brand-orange);
        }

        .col-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(38px, 5.5vw, 72px);
          font-weight: 300;
          color: var(--text-dark);
          line-height: 0.95;
          letter-spacing: -0.5px;
          margin-bottom: 18px;
        }

        .col-title-accent {
          color: var(--brand-red);
          font-style: italic;
        }

        .col-subtitle {
          font-size: 13px;
          font-weight: 300;
          color: var(--text-muted);
          letter-spacing: 0.5px;
          line-height: 1.7;
          max-width: 420px;
        }

        /* ─── Filter tabs ─── */
        .col-filters {
          display: flex;
          align-items: center;
          gap: 0;
          margin-bottom: 48px;
          border-bottom: 1px solid rgba(0,0,0,0.08);
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .col-filters::-webkit-scrollbar { display: none; }

        .col-filter-btn {
          position: relative;
          padding: 12px 22px;
          font-family: 'Montserrat', sans-serif;
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-muted);
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.3s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .col-filter-btn:hover { color: var(--text-dark); }
        .col-filter-btn.active { color: var(--brand-red); }

        .col-filter-indicator {
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--brand-red);
        }

        /* ─── Masonry Grid ─── */
        .col-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          grid-auto-rows: 80px;
          gap: 16px;
        }

        /* Tall: 2 cols × 6 rows = portrait */
        .item-tall {
          grid-column: span 3;
          grid-row: span 6;
        }

        /* Wide: 4 cols × 4 rows = landscape */
        .item-wide {
          grid-column: span 5;
          grid-row: span 4;
        }

        /* Square: 3 cols × 4 rows */
        .item-square {
          grid-column: span 4;
          grid-row: span 4;
        }

        /* ─── Cards ─── */
        .col-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          background: #e8e0d8;
        }

        .col-card-img-wrap {
          position: absolute;
          inset: 0;
          will-change: transform;
        }

        // .col-card-img {
        //   width: 100%;
        //   height: 100%;
        //   object-fit: cover;
        //   display: block;
        // }

        .col-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(10,2,5,0.85) 0%,
            rgba(10,2,5,0.3) 50%,
            transparent 100%
          );
          pointer-events: none;
        }

        .col-card-tag {
          position: absolute;
          top: 16px;
          left: 16px;
          font-size: 8.5px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: white;
          background: var(--brand-red);
          padding: 5px 10px;
          z-index: 2;
        }

        .col-card-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px 18px;
          z-index: 3;
        }

        .col-card-category {
          font-size: 8.5px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--brand-orange);
          margin-bottom: 5px;
        }

        .col-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(16px, 2vw, 22px);
          font-weight: 400;
          color: white;
          line-height: 1.2;
          margin-bottom: 12px;
        }

        .col-card-cta {
          display: inline-block;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: white;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.4);
          padding-bottom: 2px;
          transition: border-color 0.3s ease, color 0.3s ease;
        }

        .col-card-cta:hover {
          color: var(--brand-orange);
          border-color: var(--brand-orange);
        }

        /* ─── Bottom CTA strip ─── */
        .col-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 60px;
          padding-top: 32px;
          border-top: 1px solid rgba(0,0,0,0.08);
          flex-wrap: wrap;
          gap: 20px;
        }

        .col-bottom-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 300;
          font-style: italic;
          color: var(--text-muted);
        }

        .col-bottom-text span {
          color: var(--text-dark);
          font-style: normal;
          font-weight: 600;
        }

        .col-visit-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 32px;
          background: var(--text-dark);
          color: white;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .col-visit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--brand-red);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
          z-index: 0;
        }

        .col-visit-btn:hover::after { transform: translateX(0); }
        .col-visit-btn span { position: relative; z-index: 1; }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .col-section { padding: 80px 4vw 100px; }

          .item-tall  { grid-column: span 4; grid-row: span 5; }
          .item-wide  { grid-column: span 6; grid-row: span 4; }
          .item-square{ grid-column: span 6; grid-row: span 4; }
        }

        @media (max-width: 768px) {
          .col-section { padding: 64px 20px 80px; }

          .col-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 200px;
            gap: 12px;
          }

          .item-tall, .item-wide, .item-square {
            grid-column: span 1;
            grid-row: span 1;
          }

          .item-tall { grid-row: span 2; }
        }

        @media (max-width: 480px) {
          .col-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 240px;
          }

          .item-tall { grid-row: span 1; }
          .col-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <section className="col-section" id="collections">

        {/* Header */}
        <SectionHeader
          eyebrow="Our Collections"
          title="Dressed for Every"
          accent="Celebration."
          subtitle="From grand bridal ensembles to festive ethnic wear — curated for the modern Indian family."
        />

        {/* Filter Tabs */}
        <div className="col-filters" role="tablist">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`col-filter-btn ${active === cat.id ? "active" : ""}`}
              onClick={() => setActive(cat.id)}
              role="tab"
              aria-selected={active === cat.id}
            >
              {cat.label}
              {active === cat.id && (
                <motion.div
                  className="col-filter-indicator"
                  layoutId="filter-indicator"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="col-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((item, i) => (
              <CollectionCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom strip */}
        <motion.div
          className="col-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="col-bottom-text">
            Can't find what you're looking for?{" "}
            <span>Visit our store.</span>
          </p>
          <a href="#contact" className="col-visit-btn">
            <span>Find Our Store</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

      </section>
    </>
  );
}
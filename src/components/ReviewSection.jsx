import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";

// ─── Reviews Data ─────────────────────────────────────────────────
const REVIEWS = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Jamshedpur",
    rating: 5,
    tag: "Bridal Shopping",
    text: "Found my dream bridal lehenga here. The collection is massive and the staff was incredibly patient throughout our 3-hour visit. Couldn't have asked for a better experience!",
    avatar: "PS",
    color: "#B11226",
  },
  {
    id: 2,
    name: "Ramesh Gupta",
    location: "Dhanbad",
    rating: 5,
    tag: "Men's Wear",
    text: "Bought a sherwani for my son's wedding. The quality is outstanding and pricing is very fair. Staff helped us pick the perfect fit. Highly recommend Suhagan!",
    avatar: "RG",
    color: "#F36C21",
  },
  {
    id: 3,
    name: "Sunita Devi",
    location: "Jamshedpur",
    rating: 5,
    tag: "Saree Collection",
    text: "Great collection and price range. I've been shopping here for 5 years and it only keeps getting better. The Banarasi silk sarees are absolutely stunning.",
    avatar: "SD",
    color: "#7B4E8A",
  },
  {
    id: 4,
    name: "Anjali Singh",
    location: "Bokaro",
    rating: 5,
    tag: "Kids Wear",
    text: "Bought ethnic outfits for my two kids for Diwali. The fabric quality is amazing and my kids absolutely loved the designs. Very affordable too!",
    avatar: "AS",
    color: "#1A6B4A",
  },
  {
    id: 5,
    name: "Meena Agarwal",
    location: "Jamshedpur",
    rating: 5,
    tag: "Bridal Shopping",
    text: "Friendly staff and a beautiful store. They helped me coordinate the entire bridal look — lehenga, dupatta, and accessories. Felt like a true bridal experience.",
    avatar: "MA",
    color: "#B11226",
  },
  {
    id: 6,
    name: "Vikash Kumar",
    location: "Ranchi",
    rating: 4,
    tag: "Family Shopping",
    text: "One-stop shop for the whole family. Got outfits for everyone from grandfather to grandchildren. The variety is unmatched in the region.",
    avatar: "VK",
    color: "#C47A2B",
  },
  {
    id: 7,
    name: "Pooja Mehta",
    location: "Jamshedpur",
    rating: 5,
    tag: "Lehengas",
    text: "Great for bridal shopping. The lehenga I bought received so many compliments. Staff is knowledgeable and never pushy. Will definitely return!",
    avatar: "PM",
    color: "#2B6CB0",
  },
  {
    id: 8,
    name: "Deepa Rani",
    location: "Seraikela",
    rating: 5,
    tag: "Saree Collection",
    text: "Visited during the festive season and was blown away by the variety. The silk sarees are priced much better than city malls. A hidden gem!",
    avatar: "DR",
    color: "#1A6B4A",
  },
];

// ─── Star Rating ─────────────────────────────────────────────────
function Stars({ count }) {
  return (
    <div className="rev-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? "star filled" : "star"}>★</span>
      ))}
    </div>
  );
}

// ─── Review Card ──────────────────────────────────────────────────
function ReviewCard({ review, style = {} }) {
  return (
    <div className="rev-card" style={style}>
      {/* Quote mark */}
      <span className="rev-quote">"</span>

      {/* Tag + stars */}
      <div className="rev-card-top">
        <span className="rev-tag">{review.tag}</span>
        <Stars count={review.rating} />
      </div>

      {/* Text */}
      <p className="rev-text">{review.text}</p>

      {/* Author */}
      <div className="rev-author">
        <div className="rev-avatar" style={{ background: review.color }}>
          {review.avatar}
        </div>
        <div>
          <p className="rev-name">{review.name}</p>
          <p className="rev-location">📍 {review.location}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Auto-Scroll Marquee Row ──────────────────────────────────────
function MarqueeRow({ reviews, direction = 1, speed = 40 }) {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const posRef = useRef(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);

  // Clone for seamless loop
  const doubled = [...reviews, ...reviews];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const halfWidth = track.scrollWidth / 2;

    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        posRef.current += speed * direction * delta;
        if (direction > 0 && posRef.current >= halfWidth) posRef.current -= halfWidth;
        if (direction < 0 && posRef.current <= -halfWidth) posRef.current += halfWidth;
        track.style.transform = `translateX(${-posRef.current}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused, speed, direction]);

  return (
    <div
      className="rev-marquee-window"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="rev-marquee-track" ref={trackRef}>
        {doubled.map((review, i) => (
          <ReviewCard key={`${review.id}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}

// ─── Featured Review (large) ─────────────────────────────────────
function FeaturedReview() {
  const [active, setActive] = useState(0);
  const featured = REVIEWS.slice(0, 3);

  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % featured.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="rev-featured">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="rev-featured-inner"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="rev-featured-quote">"</div>
          <p className="rev-featured-text">{featured[active].text}</p>
          <div className="rev-featured-author">
            <div className="rev-avatar lg" style={{ background: featured[active].color }}>
              {featured[active].avatar}
            </div>
            <div>
              <Stars count={featured[active].rating} />
              <p className="rev-name">{featured[active].name}</p>
              <p className="rev-location">📍 {featured[active].location} · {featured[active].tag}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="rev-dots">
        {featured.map((_, i) => (
          <button
            key={i}
            className={`rev-dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
            aria-label={`Review ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────
export default function ReviewsSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const row1 = REVIEWS.slice(0, 4);
  const row2 = REVIEWS.slice(4, 8);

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

        /* ─── Section ─── */
        .rev-section {
          background: var(--bg);
          padding: 100px 0 0;
          font-family: 'Montserrat', sans-serif;
          overflow: hidden;
        }

        /* ─── Header ─── */
        .rev-header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
          padding: 0 6vw 72px;
        }

        .rev-header-left {}

        .rev-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }

        .rev-eyebrow-line {
          width: 36px; height: 1px;
          background: var(--brand-orange);
          flex-shrink: 0;
        }

        .rev-eyebrow-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--brand-orange);
        }

        .rev-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 5vw, 66px);
          font-weight: 300;
          color: var(--text-dark);
          line-height: 0.95;
          letter-spacing: -0.5px;
        }

        .rev-title em {
          font-style: italic;
          color: var(--brand-red);
        }

        /* ─── Featured review ─── */
        .rev-featured {
          background: white;
          border: 1px solid rgba(0,0,0,0.07);
          padding: 36px;
          position: relative;
          overflow: hidden;
        }

        .rev-featured::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 100%;
          background: var(--brand-red);
        }

        .rev-featured-inner {}

        .rev-featured-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 96px;
          line-height: 0.6;
          color: var(--brand-red);
          opacity: 0.12;
          margin-bottom: 16px;
          display: block;
        }

        .rev-featured-text {
          font-size: 15px;
          font-weight: 300;
          color: var(--text-dark);
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 24px;
        }

        .rev-featured-author {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .rev-dots {
          display: flex;
          gap: 8px;
          margin-top: 24px;
        }

        .rev-dot {
          width: 20px;
          height: 2px;
          background: rgba(0,0,0,0.12);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }

        .rev-dot.active {
          background: var(--brand-red);
          width: 36px;
        }

        /* ─── Summary stats ─── */
        .rev-stats {
          display: flex;
          gap: 0;
          padding: 0 6vw;
          margin-bottom: 56px;
          border-top: 1px solid rgba(0,0,0,0.06);
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .rev-stat {
          flex: 1;
          padding: 28px 0;
          text-align: center;
          border-right: 1px solid rgba(0,0,0,0.06);
        }

        .rev-stat:last-child { border-right: none; }

        .rev-stat-val {
          font-family: 'Cormorant Garamond', serif;
          font-size: 40px;
          font-weight: 300;
          color: var(--brand-red);
          line-height: 1;
          display: block;
        }

        .rev-stat-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-top: 6px;
          display: block;
        }

        /* ─── Marquee ─── */
        .rev-marquee-window {
          overflow: hidden;
          margin-bottom: 16px;
          cursor: grab;
        }

        .rev-marquee-window:active { cursor: grabbing; }

        .rev-marquee-track {
          display: flex;
          gap: 20px;
          will-change: transform;
          padding: 8px 0;
        }

        /* ─── Card ─── */
        .rev-card {
          flex-shrink: 0;
          width: 320px;
          background: white;
          border: 1px solid rgba(0,0,0,0.07);
          padding: 28px;
          position: relative;
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .rev-card:hover {
          box-shadow: 0 12px 40px rgba(0,0,0,0.09);
          transform: translateY(-3px);
        }

        .rev-quote {
          position: absolute;
          top: 16px;
          right: 20px;
          font-family: 'Cormorant Garamond', serif;
          font-size: 64px;
          line-height: 1;
          color: var(--brand-red);
          opacity: 0.08;
          pointer-events: none;
        }

        .rev-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .rev-tag {
          font-size: 8.5px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: white;
          background: var(--brand-red);
          padding: 4px 9px;
        }

        .rev-stars { display: flex; gap: 2px; }

        .star {
          font-size: 13px;
          color: rgba(0,0,0,0.12);
        }

        .star.filled { color: #F59E0B; }

        .rev-text {
          font-size: 13px;
          font-weight: 300;
          color: var(--text-muted);
          line-height: 1.75;
          margin-bottom: 20px;
        }

        .rev-author {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .rev-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
          color: white;
          flex-shrink: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .rev-avatar.lg {
          width: 46px;
          height: 46px;
          font-size: 14px;
        }

        .rev-name {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-dark);
          letter-spacing: 0.3px;
          margin-bottom: 3px;
        }

        .rev-location {
          font-size: 10.5px;
          font-weight: 400;
          color: var(--text-muted);
        }

        /* ─── Bottom CTA ─── */
        .rev-bottom {
          background: var(--brand-red);
          padding: 56px 6vw;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
          margin-top: 72px;
        }

        .rev-bottom-left {}

        .rev-bottom-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.55);
          margin-bottom: 10px;
        }

        .rev-bottom-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(28px, 4vw, 52px);
          font-weight: 300;
          color: white;
          line-height: 1.1;
        }

        .rev-bottom-headline em {
          font-style: italic;
          opacity: 0.65;
        }

        .rev-bottom-ctas {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }

        .rev-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 32px;
          background: white;
          color: var(--brand-red);
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .rev-wa-btn:hover {
          background: var(--text-dark);
          color: white;
        }

        .rev-visit-link {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.25);
          padding-bottom: 2px;
          transition: color 0.3s ease;
        }

        .rev-visit-link:hover { color: white; }

        /* ─── Responsive ─── */
        @media (max-width: 768px) {
          .rev-section { padding: 72px 0 0; }
          .rev-header { grid-template-columns: 1fr; padding: 0 20px 48px; }
          .rev-stats { padding: 0 20px; }
          .rev-stat-val { font-size: 32px; }
          .rev-bottom { padding: 48px 20px; flex-direction: column; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .rev-stats { flex-wrap: wrap; }
          .rev-stat { flex: 1 1 50%; border-right: none; border-bottom: 1px solid rgba(0,0,0,0.06); }
          .rev-card { width: 280px; }
        }
      `}</style>

      <section className="rev-section" id="reviews">

        {/* ─── Header ─── */}
        <div className="rev-header" ref={headerRef}>
          {/* Left */}
          <div className="rev-header-left">
            <motion.div
              className="rev-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <span className="rev-eyebrow-line" />
              <span className="rev-eyebrow-text">Customer Reviews</span>
            </motion.div>

            <motion.h2
              className="rev-title"
              initial={{ opacity: 0, y: 36 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Words From <br />
              Our <em>Families.</em>
            </motion.h2>
          </div>

          {/* Right: featured rotating review */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            <FeaturedReview />
          </motion.div>
        </div>

        {/* ─── Rating Stats ─── */}
        <motion.div
          className="rev-stats"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {[
            { val: "4.9★", label: "Avg Rating" },
            { val: "10K+", label: "Happy Customers" },
            { val: "98%", label: "Recommend Us" },
            { val: "15+", label: "Years Trusted" },
          ].map((s) => (
            <div className="rev-stat" key={s.label}>
              <span className="rev-stat-val">{s.val}</span>
              <span className="rev-stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* ─── Marquee Row 1 (left →) ─── */}
        <MarqueeRow reviews={row1} direction={1} speed={38} />

        {/* ─── Marquee Row 2 (← right) ─── */}
        {/* <MarqueeRow reviews={row2} direction={-1} speed={34} /> */}

        {/* ─── Bottom CTA ─── */}
        <motion.div
          className="rev-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <div className="rev-bottom-left">
            <p className="rev-bottom-label">Ready to Experience It Yourself?</p>
            <h3 className="rev-bottom-headline">
              Come Visit <em>Suhagan</em> <br />
              in Jamshedpur.
            </h3>
          </div>
          <div className="rev-bottom-ctas">
            <a
              href="https://wa.me/917761021957"
              target="_blank"
              rel="noreferrer"
              className="rev-wa-btn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              WhatsApp Us
            </a>
            <a href="#contact" className="rev-visit-link">Find Our Store →</a>
          </div>
        </motion.div>

      </section>
    </>
  );
}
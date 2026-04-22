import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

// ─── Placeholder video & images (swap with real media later) ───
const HERO_VIDEO = "./videos/home_section02.mp4"; // replace with real
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1800&q=80", // Indian bridal
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1800&q=80", // saree
  "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1800&q=80", // lehenga
];

const STATS = [
  { value: "500+", label: "Bridal Outfits" },
  { value: "15+", label: "Years of Trust" },
  { value: "10K+", label: "Happy Families" },
];

// Word-by-word split animation
function SplitText({ text, delay = 0, className = "" }) {
  const words = text.split(" ");
  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", marginRight: "0.25em" }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: delay + i * 0.08,
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [useVideo, setUseVideo] = useState(true);

  // Parallax
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 160]);
  const textY = useTransform(scrollY, [0, 700], [0, 90]);
  const overlayOpacity = useTransform(scrollY, [0, 400], [0, 0.6]);

  // Auto-cycle fallback images
  useEffect(() => {
    if (useVideo) return;
    const t = setInterval(() => {
      setCurrentSlide((p) => (p + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(t);
  }, [useVideo]);

  // Muted autoplay
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => setUseVideo(false));
    }
  }, []);

  // Scroll down helper
  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --brand-red: #B11226;
          --brand-orange: #F36C21;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ─── Hero wrapper ─── */
        .hero {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 600px;
          overflow: hidden;
          background: #0a0205;
          font-family: 'Montserrat', sans-serif;
        }

        /* ─── Background layer ─── */
        .hero-bg {
          position: absolute;
          inset: 0;
          will-change: transform;
        }

        .hero-video {
        filter: contrast(1.05) brightness(1.02);
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 1.2s ease;
        }
        .hero-video.loaded { opacity: 1; }

        .hero-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: opacity 1.2s ease;
        }

        /* ─── Gradient overlays ─── */
        .overlay-base {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(5,1,3,0.25) 0%,
            rgba(5,1,3,0.45) 40%,
            rgba(5,1,3,0.72) 80%,
            rgba(5,1,3,0.92) 100%
          );
          z-index: 2;
        }

        .overlay-left {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(5,1,3,0.55) 0%,
            transparent 60%
          );
          z-index: 2;
        }

        /* grain texture */
        .overlay-grain {
          position: absolute;
          inset: 0;
          z-index: 3;
          opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 128px 128px;
          pointer-events: none;
        }

        /* red edge vignette */
        .overlay-vignette {
          position: absolute;
          inset: 0;
          z-index: 2;
          box-shadow: inset 0 0 120px rgba(177,18,38,0.12);
          pointer-events: none;
        }

        /* ─── Content ─── */
        .hero-content {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 6vw 7vh;
        }

        /* eyebrow */
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }

        .eyebrow-line {
          width: 40px;
          height: 1px;
          background: var(--brand-orange);
        }

        .eyebrow-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--brand-orange);
        }

        /* headline */
        .hero-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(52px, 8.5vw, 130px);
          font-weight: 300;
          color: #fff;
          line-height: 0.92;
          letter-spacing: -1px;
          margin-bottom: 6px;
        }

        .hero-headline-italic {
          font-style: italic;
          color: rgba(255,255,255,0.88);
        }

        .hero-headline-accent {
          color: var(--brand-red);
          font-weight: 600;
          font-style: normal;
        }

        /* sub */
        .hero-subtext {
          font-size: clamp(12px, 1.4vw, 15px);
          font-weight: 300;
          letter-spacing: 2.5px;
          color: rgba(255,255,255,0.55);
          text-transform: uppercase;
          margin-top: 18px;
          margin-bottom: 36px;
          max-width: 480px;
        }

        /* CTAs */
        .hero-ctas {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .cta-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 36px;
          background: var(--brand-red);
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.3s ease;
        }

        .cta-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.12);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .cta-primary:hover::after { transform: translateX(0); }
        .cta-primary:hover {
          box-shadow: 0 8px 30px rgba(177,18,38,0.45);
        }

        .cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          background: transparent;
          color: rgba(255,255,255,0.8);
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          border: 1px solid rgba(255,255,255,0.25);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .cta-secondary:hover {
          border-color: rgba(255,255,255,0.6);
          color: #fff;
          background: rgba(255,255,255,0.05);
        }

        /* ─── Stats bar ─── */
        .hero-stats {
          position: absolute;
          bottom: 0;
          right: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          padding: 0 6vw 7vh;
          gap: 24px;
        }

        .stat-item {
          text-align: right;
        }

        .stat-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 38px;
          font-weight: 300;
          color: #fff;
          line-height: 1;
          letter-spacing: -0.5px;
        }

        .stat-label {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-top: 3px;
        }

        .stat-divider {
          width: 1px;
          height: 40px;
          background: rgba(255,255,255,0.12);
          align-self: flex-end;
        }

        /* ─── Scroll cue ─── */
        .scroll-cue {
          position: absolute;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          opacity: 0.5;
          transition: opacity 0.3s ease;
        }

        .scroll-cue:hover { opacity: 0.9; }

        .scroll-cue-text {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: white;
          writing-mode: vertical-lr;
          transform: rotate(180deg);
        }

        .scroll-cue-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, rgba(255,255,255,0.6), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 0.6; }
          50% { transform: scaleY(0.6); opacity: 0.2; }
        }

        /* ─── Slide indicator dots ─── */
        .slide-dots {
          position: absolute;
          top: 50%;
          right: 32px;
          transform: translateY(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .slide-dot {
          width: 2px;
          height: 24px;
          background: rgba(255,255,255,0.2);
          cursor: pointer;
          transition: all 0.4s ease;
          border: none;
          padding: 0;
        }

        .slide-dot.active {
          background: var(--brand-red);
          height: 36px;
        }

        /* ─── Category pills ─── */
        .hero-categories {
          position: absolute;
          top: 50%;
          right: 80px;
          transform: translateY(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .category-pill {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          cursor: pointer;
          transition: color 0.3s ease;
          writing-mode: vertical-lr;
          text-orientation: mixed;
          transform: rotate(180deg);
          white-space: nowrap;
        }

        .category-pill:hover { color: rgba(255,255,255,0.8); }

        /* ─── Responsive ─── */
        @media (max-width: 768px) {
          .hero-content { padding: 0 24px 80px; }
          .hero-stats { display: none; }
          .hero-categories { display: none; }
          .slide-dots { right: 16px; }
          .hero-subtext { letter-spacing: 1.5px; font-size: 11px; }
          .hero-ctas { gap: 14px; }
          .cta-primary, .cta-secondary { padding: 13px 24px; font-size: 10px; }
        }

        @media (max-width: 480px) {
          .hero-headline { letter-spacing: -0.5px; }
          .scroll-cue { display: none; }
        }
      `}</style>

      <section className="hero" ref={containerRef} id="home">

        {/* ─── Background ─── */}
        <motion.div className="hero-bg" style={{ y: bgY }}>
          {useVideo ? (
            <video
              ref={videoRef}
              className={`hero-video ${videoLoaded ? "loaded" : ""}`}
              src={HERO_VIDEO}
              autoPlay
              muted
              loop
              playsInline
              onCanPlay={() => setVideoLoaded(true)}
              onError={() => setUseVideo(false)}
            />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                className="hero-slide"
                style={{ backgroundImage: `url(${HERO_IMAGES[currentSlide]})` }}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </AnimatePresence>
          )}
        </motion.div>

        {/* ─── Overlays ─── */}
        <div className="overlay-base" />
        <div className="overlay-left" />
        <div className="overlay-grain" />
        <div className="overlay-vignette" />
        <motion.div
          style={{
            position: "absolute", inset: 0, zIndex: 2,
            background: "rgba(5,1,3,1)",
            opacity: overlayOpacity,
            pointerEvents: "none",
          }}
        />

        {/* ─── Main Content ─── */}
        <motion.div className="hero-content" style={{ y: textY }}>

          {/* Eyebrow */}
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          >
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Jamshedpur's Premier Fashion Destination</span>
          </motion.div>

          {/* Headline */}
          <div className="hero-headline">
            <div>
              <SplitText text="Elegant" delay={0.5} />
              {" "}
              <span className="hero-headline-italic">
                <SplitText text="Fashion" delay={0.65} />
              </span>
            </div>
            <div>
              <SplitText text="for Every" delay={0.85} />
            </div>
            <div>
              <span className="hero-headline-accent">
                <SplitText text="Occasion." delay={1.05} />
              </span>
            </div>
          </div>

          {/* Subtext */}
          <motion.p
            className="hero-subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.9, ease: "easeOut" }}
          >
            Bridal Wear · Sarees · Lehengas · Kids · Men's
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.75, duration: 0.8, ease: "easeOut" }}
          >
            <a href="#collections" className="cta-primary">
              Explore Collections
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href="https://wa.me/917761021957"
              target="_blank"
              rel="noreferrer"
              className="cta-secondary"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>

        {/* ─── Stats (desktop right side) ─── */}
        <div className="hero-stats">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-item"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8 + i * 0.15, duration: 0.7, ease: "easeOut" }}
            >
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              {i < STATS.length - 1 && (
                <div className="stat-divider" style={{ marginTop: "20px", marginLeft: "auto" }} />
              )}
            </motion.div>
          ))}
        </div>

        {/* ─── Slide dots (only for image fallback) ─── */}
        {!useVideo && (
          <div className="slide-dots">
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                className={`slide-dot ${i === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* ─── Scroll cue ─── */}
        {/* <motion.div
          className="scroll-cue"
          onClick={scrollDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <div className="scroll-cue-line" />
          <span className="scroll-cue-text">Scroll</span>
        </motion.div> */}

      </section>
    </>
  );
}
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// ─── Media Data ──────────────────────────────────────────────────
// Replace src values with your real images/videos
const GALLERY_ITEMS = [
  {
    id: 1, type: "image", span: "tall",
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85",
    title: "Bridal Splendour", label: "Bridal Wear",
  },
  {
    id: 2, type: "video", span: "wide",
    src: "./videos/home_section02.mp4",
    poster: "https://images.unsplash.com/photo-1757085231450-41e56920ca84?q=80&w=1033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Saree Stories", label: "Sarees",
  },
  {
    id: 3, type: "image", span: "square",
    src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85",
    title: "Festive Lehenga", label: "Lehengas",
  },
  {
    id: 4, type: "image", span: "square",
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85",
    title: "Men's Elegance", label: "Men's Wear",
  },
  {
    id: 5, type: "image", span: "square",
    src: "https://images.unsplash.com/photo-1647403784864-ac3c73155b4a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Silk Drapes", label: "Sarees",
  },
  {
    id: 6, type: "video", span: "tall",
    src: "./videos/home_section.mp4",
    poster: "https://images.unsplash.com/photo-1716177489592-1b929674bc78?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Shop Video", label: "Details",
  },
  {
    id: 7, type: "image", span: "wide",
    src: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=900&q=85",
    title: "Bridal Ensemble", label: "Bridal Wear",
  },
  {
    id: 8, type: "image", span: "square",
    src: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&q=85",
    title: "Little Stars", label: "Kids Wear",
  },
  {
    id: 9, type: "image", span: "square",
    src: "https://images.unsplash.com/photo-1762709413447-15781dbc08f7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Royal Sherwani", label: "Men's Wear",
  },
];

// ─── Play Icon SVG ────────────────────────────────────────────────
function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

// ─── Close Icon ───────────────────────────────────────────────────
function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

// ─── Arrow Icon ───────────────────────────────────────────────────
function ArrowIcon({ dir = "right" }) {
  return (
    <svg
      width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5"
      style={{ transform: dir === "left" ? "rotate(180deg)" : "none" }}
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

// ─── Gallery Card ─────────────────────────────────────────────────
function GalleryCard({ item, index, onOpen }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [hovered, setHovered] = useState(false);

  // Autoplay video on hover
  useEffect(() => {
    if (!videoRef.current) return;
    if (hovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [hovered]);

  return (
    <motion.div
      ref={ref}
      className={`gal-card gal-${item.span}`}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: (index % 4) * 0.1,
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(item)}
    >
      {/* Media */}
      <motion.div
        className="gal-media-wrap"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        {item.type === "video" ? (
          <video
            ref={videoRef}
            className="gal-media"
            src={item.src}
            poster={item.poster}
            muted
            loop
            playsInline
            preload="none"
          />
        ) : (
          <img
            src={item.src}
            alt={item.title}
            className="gal-media"
            loading="lazy"
          />
        )}
      </motion.div>

      {/* Gradient overlay */}
      <div className="gal-gradient" />

      {/* Video badge */}
      {item.type === "video" && (
        <motion.div
          className="gal-video-badge"
          animate={{ opacity: hovered ? 0 : 1, scale: hovered ? 0.85 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <PlayIcon />
        </motion.div>
      )}

      {/* Hover info */}
      <motion.div
        className="gal-info"
        animate={{ y: hovered ? 0 : 14, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
      >
        <span className="gal-label">{item.label}</span>
        <h3 className="gal-title">{item.title}</h3>
        <span className="gal-open-hint">
          {item.type === "video" ? "▶ Play Video" : "⊕ View Full"}
        </span>
      </motion.div>

      {/* Corner accent */}
      <motion.div
        className="gal-corner-tl"
        animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="gal-corner-br"
        animate={{ opacity: hovered ? 1 : 0, scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
      />
    </motion.div>
  );
}

// ─── Fullscreen Modal ─────────────────────────────────────────────
function GalleryModal({ item, items, onClose, onNavigate }) {
  const videoRef = useRef(null);

  // Keyboard nav
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onNavigate]);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Autoplay video in modal
  useEffect(() => {
    if (item.type === "video" && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [item]);

  const currentIndex = items.findIndex((i) => i.id === item.id);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      {/* Panel */}
      <motion.div
        className="modal-panel"
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.93, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Media */}
        <div className="modal-media-wrap">
          {item.type === "video" ? (
            <video
              ref={videoRef}
              className="modal-media"
              src={item.src}
              poster={item.poster}
              controls
              muted
              loop
              playsInline
            />
          ) : (
            <img src={item.src} alt={item.title} className="modal-media" />
          )}

          {/* Top bar */}
          <div className="modal-topbar">
            <div className="modal-counter">
              <span className="modal-counter-cur">{String(currentIndex + 1).padStart(2, "0")}</span>
              <span className="modal-counter-sep"> / </span>
              <span className="modal-counter-tot">{String(items.length).padStart(2, "0")}</span>
            </div>
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <CloseIcon />
            </button>
          </div>

          {/* Nav arrows */}
          <button
            className="modal-arrow modal-arrow-left"
            onClick={() => onNavigate(-1)}
            aria-label="Previous"
          >
            <ArrowIcon dir="left" />
          </button>
          <button
            className="modal-arrow modal-arrow-right"
            onClick={() => onNavigate(1)}
            aria-label="Next"
          >
            <ArrowIcon dir="right" />
          </button>
        </div>

        {/* Info strip */}
        <div className="modal-info">
          <div>
            <p className="modal-info-label">{item.label}</p>
            <h3 className="modal-info-title">{item.title}</h3>
          </div>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="modal-wa-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.057a.75.75 0 00.918.918l5.199-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.677-.497-5.218-1.367l-.374-.216-3.876 1.1 1.1-3.876-.216-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Enquire on WhatsApp
          </a>
        </div>

        {/* Thumbnail strip */}
        <div className="modal-thumbs">
          {items.map((it, i) => (
            <button
              key={it.id}
              className={`modal-thumb ${it.id === item.id ? "active" : ""}`}
              onClick={() => onNavigate(i - currentIndex)}
              aria-label={it.title}
            >
              <img
                src={it.type === "video" ? it.poster : it.src}
                alt={it.title}
                loading="lazy"
              />
              {it.type === "video" && (
                <span className="thumb-play"><PlayIcon /></span>
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────
export default function GallerySection() {
  const [selected, setSelected] = useState(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const openModal = useCallback((item) => setSelected(item), []);
  const closeModal = useCallback(() => setSelected(null), []);

  const navigate = useCallback((dir) => {
    setSelected((prev) => {
      const idx = GALLERY_ITEMS.findIndex((i) => i.id === prev.id);
      const next = (idx + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      return GALLERY_ITEMS[next];
    });
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --brand-red: #B11226;
          --brand-orange: #F36C21;
          --bg-dark: #0d0205;
          --text-dark: #1A1A1A;
          --text-muted: #555555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ─── Section ─── */
        .gal-section {
          background: var(--bg-dark);
          padding: 100px 6vw 120px;
          font-family: 'Montserrat', sans-serif;
          overflow: hidden;
        }

        /* ─── Header ─── */
        .gal-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 56px;
          gap: 24px;
          flex-wrap: wrap;
        }

        .gal-header-left { max-width: 560px; }

        .gal-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }

        .gal-eyebrow-line {
          width: 36px;
          height: 1px;
          background: var(--brand-orange);
          flex-shrink: 0;
        }

        .gal-eyebrow-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--brand-orange);
        }

        .gal-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 5.5vw, 72px);
          font-weight: 300;
          color: #fff;
          line-height: 0.95;
          letter-spacing: -0.5px;
        }

        .gal-title em {
          font-style: italic;
          color: rgba(255,255,255,0.5);
        }

        .gal-header-right {
          font-size: 12px;
          font-weight: 300;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.5px;
          line-height: 1.7;
          max-width: 280px;
          text-align: right;
        }

        /* ─── Grid ─── */
        .gal-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          grid-auto-rows: 72px;
          gap: 12px;
        }

        .gal-tall   { grid-column: span 3; grid-row: span 7; }
        .gal-wide   { grid-column: span 6; grid-row: span 4; }
        .gal-square { grid-column: span 3; grid-row: span 4; }

        /* ─── Cards ─── */
        .gal-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          background: #1a0a0d;
        }

        .gal-media-wrap {
          position: absolute;
          inset: 0;
          will-change: transform;
        }

        .gal-media {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .gal-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(5,1,3,0.9) 0%,
            rgba(5,1,3,0.2) 50%,
            transparent 100%
          );
          pointer-events: none;
          z-index: 1;
        }

        .gal-video-badge {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 3;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(177,18,38,0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(4px);
        }

        .gal-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 16px 16px 20px;
          z-index: 4;
        }

        .gal-label {
          display: block;
          font-size: 8px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--brand-orange);
          margin-bottom: 4px;
        }

        .gal-title-card {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(14px, 1.8vw, 20px);
          font-weight: 400;
          color: white;
          line-height: 1.2;
          margin-bottom: 8px;
        }

        .gal-open-hint {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }

        /* corner accents */
        .gal-corner-tl {
          position: absolute;
          top: 10px; left: 10px;
          width: 20px; height: 1.5px;
          background: var(--brand-red);
          z-index: 5;
          transform-origin: left;
        }

        .gal-corner-br {
          position: absolute;
          bottom: 10px; right: 10px;
          width: 1.5px; height: 20px;
          background: var(--brand-red);
          z-index: 5;
          transform-origin: bottom;
        }

        /* ─── Bottom strip ─── */
        .gal-bottom {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 64px;
          flex-wrap: wrap;
        }

        .gal-bottom-line {
          flex: 1;
          max-width: 120px;
          height: 1px;
          background: rgba(255,255,255,0.1);
        }

        .gal-bottom-text {
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }

        .gal-count-badge {
          padding: 6px 14px;
          border: 1px solid rgba(177,18,38,0.4);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--brand-red);
        }

        /* ─── Modal ─── */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(5,1,3,0.92);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-panel {
          width: 100%;
          max-width: 900px;
          background: #120508;
          border: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-height: 92vh;
        }

        .modal-media-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16/10;
          background: #0a0205;
          overflow: hidden;
          flex-shrink: 0;
        }

        .modal-media {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .modal-topbar {
          position: absolute;
          top: 0; left: 0; right: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: linear-gradient(to bottom, rgba(5,1,3,0.7), transparent);
          z-index: 5;
        }

        .modal-counter {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 2px;
        }

        .modal-counter-cur { color: white; }
        .modal-counter-sep { color: rgba(255,255,255,0.3); margin: 0 4px; }
        .modal-counter-tot { color: rgba(255,255,255,0.3); }

        .modal-close {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.7);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modal-close:hover {
          background: var(--brand-red);
          border-color: var(--brand-red);
          color: white;
        }

        .modal-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.7);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
          z-index: 5;
        }

        .modal-arrow:hover {
          background: var(--brand-red);
          border-color: var(--brand-red);
          color: white;
        }

        .modal-arrow-left  { left: 16px; }
        .modal-arrow-right { right: 16px; }

        .modal-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 24px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          gap: 16px;
          flex-wrap: wrap;
        }

        .modal-info-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--brand-orange);
          margin-bottom: 4px;
        }

        .modal-info-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 400;
          color: white;
        }

        .modal-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          background: var(--brand-red);
          color: white;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 0.3s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .modal-wa-btn:hover { background: #8f0e1e; }

        /* Thumbnail strip */
        .modal-thumbs {
          display: flex;
          gap: 8px;
          padding: 14px 20px;
          overflow-x: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(177,18,38,0.4) transparent;
        }

        .modal-thumbs::-webkit-scrollbar { height: 3px; }
        .modal-thumbs::-webkit-scrollbar-thumb { background: rgba(177,18,38,0.4); }

        .modal-thumb {
          position: relative;
          flex-shrink: 0;
          width: 68px;
          height: 52px;
          overflow: hidden;
          border: 2px solid transparent;
          cursor: pointer;
          padding: 0;
          background: none;
          transition: border-color 0.25s ease;
          opacity: 0.5;
        }

        .modal-thumb.active {
          border-color: var(--brand-red);
          opacity: 1;
        }

        .modal-thumb:hover { opacity: 0.85; }

        .modal-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .thumb-play {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(177,18,38,0.6);
        }

        .thumb-play svg { width: 12px; height: 12px; }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .gal-section { padding: 80px 4vw 100px; }
          .gal-tall   { grid-column: span 4; grid-row: span 6; }
          .gal-wide   { grid-column: span 8; grid-row: span 4; }
          .gal-square { grid-column: span 4; grid-row: span 4; }
        }

        @media (max-width: 768px) {
          .gal-section { padding: 64px 20px 80px; }
          .gal-header { flex-direction: column; align-items: flex-start; }
          .gal-header-right { text-align: left; max-width: 100%; }

          .gal-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 180px;
            gap: 10px;
          }

          .gal-tall, .gal-wide, .gal-square {
            grid-column: span 1;
            grid-row: span 1;
          }
          .gal-tall { grid-row: span 2; }

          .modal-panel { max-height: 95vh; }
          .modal-media-wrap { aspect-ratio: 4/3; }
          .modal-arrow { display: none; }
        }

        @media (max-width: 480px) {
          .gal-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 220px;
          }
          .gal-tall { grid-row: span 1; }
        }
      `}</style>

      <section className="gal-section" id="gallery">

        {/* ─── Header ─── */}
        <div ref={headerRef} className="gal-header">
          <div className="gal-header-left">
            <motion.div
              className="gal-eyebrow"
              initial={{ opacity: 0, x: -24 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="gal-eyebrow-line" />
              <span className="gal-eyebrow-text">Visual Showcase</span>
            </motion.div>

            <motion.h2
              className="gal-title"
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Every Thread <br />
              <em>Tells a Story.</em>
            </motion.h2>
          </div>

          <motion.p
            className="gal-header-right"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          >
            Browse our curated mix of photos and videos from our latest collections.
            Click any item to view in full detail.
          </motion.p>
        </div>

        {/* ─── Grid ─── */}
        <div className="gal-grid">
          {GALLERY_ITEMS.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} onOpen={openModal} />
          ))}
        </div>

        {/* ─── Bottom strip ─── */}
        <motion.div
          className="gal-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="gal-bottom-line" />
          <span className="gal-bottom-text">50+ Images · 20 Videos</span>
          <div className="gal-count-badge">Full Collection In Store</div>
          <div className="gal-bottom-line" />
        </motion.div>
      </section>

      {/* ─── Modal ─── */}
      <AnimatePresence>
        {selected && (
          <GalleryModal
            item={selected}
            items={GALLERY_ITEMS}
            onClose={closeModal}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </>
  );
}
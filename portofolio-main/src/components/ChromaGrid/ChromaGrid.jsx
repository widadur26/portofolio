import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { VscLinkExternal } from "react-icons/vsc";
import "./ChromaGrid.css";

// Terima `onItemClick` di props
export const ChromaGrid = ({
  items,
  onItemClick, // Fungsi handler dari App.jsx
  className = "",
  radius = 300,
  columns = 3,
  rows = 2,
  damping = 0.45,
  fadeOut = 0.6,
  ease = "power3.out",
}) => {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  // Gunakan `items` yang di-pass dari App.jsx, bukan data demo
  const data = items?.length ? items : [];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, "--x", "px");
    setY.current = gsap.quickSetter(el, "--y", "px");
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x, y) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true,
    });
  };

  const handleMove = (e) => {
    const r = rootRef.current.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`}
      style={
        {
          "--r": `${radius}px`,
          "--cols": columns,
          "--rows": rows,
        }
      }
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {data.map((c, i) => (
        <article
          key={i}
          className="chroma-card edge-glow-soft"
          onMouseMove={handleCardMove}
          // Panggil `onItemClick` saat kartu diklik dan kirim datanya
          onClick={() => onItemClick(c)}
          style={
            {
              "--card-border": c.borderColor || "transparent",
              cursor: "pointer", // Selalu pointer karena akan membuka modal
            }
          }
        >
          <div className="chroma-mockup-container">
            {/* Interior stays black — violet bloom only lives on the card corners */}
            <div className="mockup-background-box">
              {/* Meta bar */}
              <div className="mockup-meta">
                <span className="mockup-index">{String(c.id).padStart(2, "0")}</span>
                <span className="mockup-live">
                  <span className="mockup-dot" />
                  Preview
                </span>
              </div>

              {/* Device Mockup */}
              <div className="device-mockup">
                <div className="device-screen">
                  <img src={c.image} alt={c.title} loading="lazy" />
                </div>
                <div className="device-stand">
                  <div className="apple-logo">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05 1.79-3.48 1.79-1.42 0-1.89-.87-3.57-.87-1.68 0-2.2 0-3.58.87-1.42 0-2.45-.82-3.46-1.79C1.1 18.17.15 14.88.15 12c0-3.9 2.5-5.95 4.95-5.95 1.25 0 2.25.75 3.35.75.95 0 2.15-.85 3.55-.85 1.15 0 2.1.45 2.85 1.15-.55.35-1.55 1.15-1.55 3.05 0 2.1 1.75 3.15 2.35 3.5-.15.5-.35.95-.6 1.4-.2.35-.45.75-.7 1.15.2.1.4.2.6.28.35.15.75.3 1.1.4.3.1.6.2.9.25-.1.35-.2.7-.35 1.05-.2.4-.4.8-.65 1.2zM12.05 4.9c0-1.15.55-2.25 1.35-3.05.75-.75 1.85-1.35 3-1.35.15 1.25-.5 2.45-1.35 3.15-.8.75-1.95 1.25-3 1.25z"/></svg>
                  </div>
                </div>
              </div>

              {/* Large Tech Logos */}
              {c.techStack && (
                <div className="mockup-tech-stack">
                  {c.techStack.map((logo, index) => (
                    <img key={index} src={logo} alt="tech" className="tech-icon-large" />
                  ))}
                </div>
              )}
            </div>
          </div>

          <footer className="chroma-info">
            <div className="chroma-info-head">
              <h3 className="name">{c.title}</h3>
              <span className="chroma-arrow" aria-hidden="true">
                <VscLinkExternal size={15} />
              </span>
            </div>
            <p className="role">{c.subtitle}</p>
            <span className="chroma-view">
              View case study
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </footer>
        </article>
      ))}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
};

export default ChromaGrid;

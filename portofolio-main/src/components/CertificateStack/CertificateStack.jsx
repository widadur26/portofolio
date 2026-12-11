import { useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { listSertifikat } from "../../data";
import "./CertificateStack.css";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Grid sertifikat dengan animasi "tumpuk":
 * semua kartu awalnya menumpuk jadi satu tumpukan di tengah (sedikit
 * miring berjenjang), lalu terbagi ke posisinya masing-masing saat
 * section masuk ke layar.
 */
const CertificateStack = () => {
  const gridRef = useRef(null);
  const playedRef = useRef(false);
  const [failed, setFailed] = useState({}); // gambar yang gagal dimuat → placeholder

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(".cert-card"));
    if (!cards.length || prefersReducedMotion()) return;

    // Ukur dari posisi asli (belum di-transform) supaya dx/dy benar.
    const measure = () => {
      const g = grid.getBoundingClientRect();
      const cx = g.left + g.width / 2;
      const cy = g.top + g.height / 2;
      const mid = (cards.length - 1) / 2;
      return cards.map((card, i) => {
        const r = card.getBoundingClientRect();
        return {
          dx: cx - (r.left + r.width / 2),
          dy: cy - (r.top + r.height / 2),
          rot: (i - mid) * -5,
        };
      });
    };

    let offsets = measure();

    const stack = () => {
      offsets.forEach(({ dx, dy, rot }, i) => {
        gsap.set(cards[i], {
          x: dx,
          y: dy,
          rotation: rot,
          scale: 0.8,
          opacity: 0,
          transformOrigin: "50% 60%",
        });
      });
    };
    stack();

    // Kalau di-resize sebelum animasi jalan, ukur ulang dari posisi normal.
    const onResize = () => {
      if (playedRef.current) return;
      gsap.set(cards, { clearProps: "transform,opacity" });
      offsets = measure();
      stack();
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        window.removeEventListener("resize", onResize);
        playedRef.current = true;

        const tl = gsap.timeline({
          // rapikan transform inline selesai animasi supaya hover CSS jalan
          onComplete: () => gsap.set(cards, { clearProps: "transform,opacity" }),
        });

        offsets.forEach((_offset, i) => {
          tl.to(
            cards[i],
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
            },
            i * 0.09
          );
        });
      },
      { threshold: 0.2 }
    );
    io.observe(grid);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      gsap.killTweensOf(cards);
    };
  }, []);

  return (
    <div className="cert-grid" ref={gridRef}>
      {listSertifikat.map((c, i) => (
        <article className="cert-card edge-glow-soft" key={c.id} style={{ "--i": i }}>
          <div className="cert-frame">
            {c.img && !failed[c.id] ? (
              <img
                src={c.img}
                alt={c.title}
                loading="lazy"
                onError={() => setFailed((f) => ({ ...f, [c.id]: true }))}
              />
            ) : (
              <div className="cert-empty">
                <svg
                  viewBox="0 0 24 24"
                  width="30"
                  height="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4.5" width="18" height="15" rx="2" />
                  <circle cx="8.5" cy="10" r="1.6" />
                  <path d="M21 15.5l-4.5-4.5L11 17l-2.5-2.5L3 19.5" />
                </svg>
                <span className="cert-empty-label">Tempat gambar sertifikat</span>
                <code className="cert-path">
                  public/assets/sertifikat/{c.file}
                </code>
              </div>
            )}
          </div>

          <div className="cert-meta">
            <div>
              <h3 className="cert-title">{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
            </div>
            <span className="cert-no">{String(i + 1).padStart(2, "0")}</span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default CertificateStack;

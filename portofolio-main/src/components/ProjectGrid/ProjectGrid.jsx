import { FiArrowUpRight } from "react-icons/fi";

/**
 * Daftar proyek bergaya editorial:
 * gambar penuh, label kategori, nomor urut, dan ikon teknologi.
 * Klik kartu → membuka ProjectModal (onItemClick).
 */
const ProjectGrid = ({ items = [], onItemClick }) => {
  const total = String(items.length).padStart(2, "0");

  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onItemClick?.(p)}
          className="group block w-full cursor-pointer text-left focus:outline-none"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-delay={(i % 3) * 120}
          data-aos-once="true"
        >
          {/* Gambar */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.02] transition-colors duration-500 group-hover:border-white/[0.16] group-focus-visible:border-violet-400/50">
            <div className="aspect-[16/10] overflow-hidden bg-[#0b0a10]">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover object-center saturate-[0.92] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:saturate-100"
              />
            </div>

            {/* Hint klik */}
            <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/70 via-black/0 to-transparent pb-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Open project
              </span>
            </div>

            <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] tracking-[0.18em] text-white/75 backdrop-blur-sm">
              {String(i + 1).padStart(2, "0")} / {total}
            </span>

            {p.tag && (
              <span className="absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/55 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-sm">
                {p.tag}
              </span>
            )}
          </div>

          {/* Keterangan */}
          <div className="mt-4 flex items-start justify-between gap-3 border-t border-white/[0.07] pt-3">
            <div className="min-w-0">
              <h3 className="text-base font-medium leading-snug text-white transition-colors duration-300 group-hover:text-violet-200">
                {p.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">
                {p.subtitle}
              </p>
            </div>
            <FiArrowUpRight
              size={17}
              className="mt-1 shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
            />
          </div>

          {p.techStack?.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              {p.techStack.map((logo, idx) => (
                <img
                  key={idx}
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 object-contain opacity-45 transition-opacity duration-300 group-hover:opacity-90"
                />
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default ProjectGrid;

import "remixicon/fonts/remixicon.css";
import Dock from "./Dock/Dock";
import {
  VscHome,
  VscArchive,
  VscAccount,
  VscMail,
  VscArrowUp,
  VscLinkExternal,
  VscVerified,
} from "react-icons/vsc";

const EMAIL = "Widadur24@students.unugha.id";
const WHATSAPP = "https://wa.me/6288213407868";

const goTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Footer = () => {
  const items = [
    { icon: <VscHome size={18} />, label: "Home", onClick: () => goTo("home") },
    { icon: <VscAccount size={18} />, label: "About Me", onClick: () => goTo("about") },
    { icon: <VscArchive size={18} />, label: "Project", onClick: () => goTo("project") },
    { icon: <VscVerified size={18} />, label: "Certificate", onClick: () => goTo("certificate") },
    { icon: <VscMail size={18} />, label: "Contact", onClick: () => goTo("contact") },
  ];

  const links = [
    { label: "Home", onClick: () => goTo("home") },
    { label: "About Me", onClick: () => goTo("about") },
    { label: "Project", onClick: () => goTo("project") },
    { label: "Certificate", onClick: () => goTo("certificate") },
    { label: "Contact", onClick: () => goTo("contact") },
  ];

  const socials = [
    { icon: "ri-instagram-fill", href: "https://www.instagram.com/widdcally/", label: "Instagram" },
    { icon: "ri-tiktok-fill", href: "https://www.tiktok.com/@me.zhyeeen", label: "TikTok" },
    { icon: "ri-whatsapp-fill", href: WHATSAPP, label: "WhatsApp" },
    { icon: "ri-mail-fill", href: `mailto:${EMAIL}`, label: "Email" },
  ];

  return (
    <footer className="mt-32 relative z-10 w-full max-w-7xl mx-auto px-1 pb-10">
      {/* Garis pemisah bercahaya yang menyusur */}
      <div className="rule w-full" />

      {/* ================= CTA ================= */}
      <div
        className="edge-glow relative mt-12 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#0b0912] via-[#0d0b16] to-[#141024] p-8 md:p-12"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
      >
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-zinc-500">
              Available for freelance
            </span>

            <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-[1.15] tracking-tight text-white">
              Let&apos;s build something together.
            </h2>

            <p className="mt-4 max-w-lg text-base/loose text-zinc-400">
              Have a project in mind, a collaboration, or just want to say hi?
              My inbox is always open.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            {/* hitam — aksi utama sekunder */}
            <a
              href={`mailto:${EMAIL}`}
              className="btn-ghost group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-zinc-300 hover:text-white"
            >
              {EMAIL}
              <VscLinkExternal
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            {/* ungu — satu aksi utama */}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="btn-accent inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
            >
              <i className="ri-whatsapp-fill text-lg leading-none" />
            </a>
          </div>
        </div>
      </div>

      {/* ================= Kolom ================= */}
      <div className="mt-14 grid gap-10 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-5" data-aos="fade-up" data-aos-duration="900" data-aos-once="true">
          <h3 className="text-2xl font-bold">Portofolio</h3>
          <p className="mt-3 max-w-sm text-sm/loose text-zinc-400">
            Full-stack developer crafting modern, high-performance digital
            experiences — one pixel and one line of code at a time.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-lg text-zinc-300 transition-all hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigasi */}
        <nav className="md:col-span-3" data-aos="fade-up" data-aos-duration="900" data-aos-delay="100" data-aos-once="true">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Navigate
          </h4>
          <ul className="mt-5 flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.label}>
                <button
                  type="button"
                  onClick={l.onClick}
                  className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  <span className="h-px w-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-all duration-300 group-hover:w-4" />
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kontak */}
        <div className="md:col-span-4" data-aos="fade-up" data-aos-duration="900" data-aos-delay="200" data-aos-once="true">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Contact
          </h4>
          <ul className="mt-5 flex flex-col gap-3 text-sm text-zinc-400">
            <li>
              <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-white break-all">
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                +62 882-1340-7868
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <i className="ri-map-pin-line text-violet-400" /> Indonesia
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="pulse-dot h-2 w-2 rounded-full bg-violet-400" />
              Open to work
            </li>
          </ul>
        </div>
      </div>

      {/* ================= Dock ================= */}
      <div className="mt-14 flex justify-center">
        <Dock
          items={items}
          panelHeight={64}
          baseItemSize={48}
          magnification={78}
          distance={140}
        />
      </div>

      {/* ================= Bottom bar ================= */}
      <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center text-sm text-zinc-500 sm:flex-row sm:justify-between sm:text-left">
        <p>© 2026 Widadur Rohman. All rights reserved.</p>
        <p className="hidden sm:block">Built with React, Vite &amp; Tailwind CSS</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-zinc-400 transition-all hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
        >
          <VscArrowUp
            size={14}
            className="transition-transform group-hover:-translate-y-0.5"
          />
          Back to top
        </button>
      </div>
    </footer>
  );
};

export default Footer;

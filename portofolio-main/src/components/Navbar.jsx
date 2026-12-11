import { useState, useEffect } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#project", label: "Project" },
  { href: "#contact", label: "Contact" },
];

const Navbar = ({ hidden = false }) => {
  const [active, setActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setActive(window.scrollY > 150);
      setScrolled(window.scrollY > 24);
    };
    handleScroll(); // init posisi saat mount
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ⛔ Saat hidden, jangan render apa pun (setelah semua hook dipanggil)
  if (hidden) return null;

  return (
    <nav
      className={`navbar relative z-50 py-5 md:py-6 flex items-center justify-between px-6 md:px-12 sticky top-0 transition-colors duration-300 ${
        scrolled ? "bg-[#07060a]/75 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="logo flex items-center gap-2.5">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
          Portofolio
        </h1>
      </div>

      {/* Menu */}
      <ul
        className={`flex items-center sm:gap-10 gap-4 
          md:static fixed left-1/2 -translate-x-1/2 md:translate-x-0 
          md:opacity-100 bg-white/[0.06] backdrop-blur-md 
          md:bg-transparent md:backdrop-blur-none
          p-4 rounded-br-2xl rounded-bl-2xl 
          transition-all md:transition-none
          ${active ? "top-0 opacity-100" : "-top-10 opacity-0"}`}
      >
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="group relative sm:text-lg text-base font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          </li>
        ))}
      </ul>

      {/* Garis rambut bercahaya yang menyusur saat halaman digulir */}
      {scrolled && <span className="rule pointer-events-none absolute inset-x-0 bottom-0" />}
    </nav>
  );
};

export default Navbar;

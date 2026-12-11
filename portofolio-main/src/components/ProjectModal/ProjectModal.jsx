import React, { useState, useEffect, useCallback } from 'react';
import { FiX, FiArrowLeft } from 'react-icons/fi'; // Install react-icons jika belum: npm install react-icons

const ProjectModal = ({ isOpen, onClose, project }) => {
  // State untuk mengontrol animasi penutupan
  const [isClosing, setIsClosing] = useState(false);

  // Fungsi untuk menangani penutupan dengan animasi
  const handleClose = useCallback(() => {
    setIsClosing(true);
    // Tunggu animasi selesai (300ms) sebelum memanggil onClose dari props
    setTimeout(() => {
      onClose();
      setIsClosing(false); // Reset state untuk pembukaan berikutnya
    }, 300);
  }, [onClose]);

  // Mencegah scroll di background saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);


  // Tutup dengan tombol Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    // Overlay
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity duration-300"
    >
      {/* Modal Content */}
      <div
        onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat diklik di dalam
        className={`max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-violet-400/25 bg-zinc-900 shadow-2xl shadow-violet-900/40 transform transition-transform duration-300 ${isClosing ? 'animate-out' : 'animate-in'}`}
      >
        {/* --- GAMBAR PROYEK (presisi, gambar utuh tanpa terpotong) --- */}
        <div className="border-b border-white/[0.07] bg-[#0b0a10] p-4">
          <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-black/50">
            <div className="flex aspect-[16/10] items-center justify-center p-1">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col gap-4">
            <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/80">
                    {String(project.id).padStart(2, "0")}
                    {project.tag ? ` — ${project.tag}` : ""}
                  </span>
                  <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  {project.techStack && (
                    <div className="flex gap-2">
                      {project.techStack.map((logo, index) => (
                        <img key={index} src={logo} alt="tech" className="w-4 h-4 object-contain opacity-60" />
                      ))}
                    </div>
                  )}
                </div>
                <button
                    onClick={handleClose}
                    className="text-zinc-400 hover:text-white transition-colors p-2 rounded-full hover:bg-zinc-700 -mt-2 -mr-2"
                >
                    <FiX size={24} />
                </button>
            </div>

            {/* --- DESKRIPSI LENGKAP --- */}
            <p className="text-zinc-300 text-base leading-relaxed">
                {project.fullDescription}
            </p>

            <button
                type="button"
                onClick={handleClose}
                className="btn-accent mt-4 inline-flex items-center justify-center gap-2 font-semibold p-3 px-5 rounded-full w-full cursor-pointer text-white"
            >
                <FiArrowLeft />
                <span>Kembali</span>
            </button>
        </div>
      </div>
       {/* CSS untuk animasi */}
      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
        
        @keyframes scaleOut {
          from { transform: scale(1); opacity: 1; }
          to { transform: scale(0.95); opacity: 0; }
        }
        .animate-out {
          animation: scaleOut 0.3s ease-in forwards;
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;

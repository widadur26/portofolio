import { useState, useEffect, useCallback } from "react";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import ShinyText from "./components/ShinyText/ShinyText";
import BlurText from "./components/BlurText/BlurText";
import ScrambledText from "./components/ScrambledText/ScrambledText";
import SplitText from "./components/SplitText/SplitText";
import Lanyard from "./components/Lanyard/Lanyard";
import GlassIcons from "./components/GlassIcons/GlassIcons";
import { listTools, listProyek } from "./data";
import ProjectGrid from "./components/ProjectGrid/ProjectGrid";
import ProjectModal from "./components/ProjectModal/ProjectModal"; // <-- IMPORT MODAL
import CertificateStack from "./components/CertificateStack/CertificateStack";
import Aurora from "./components/Aurora/Aurora";
import AOS from 'aos';

import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init();

function App() {
  const [selectedProject, setSelectedProject] = useState(null); // null = modal tertutup

  const handleProjectClick = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);
  // -------------------------

  useEffect(() => {
    const isReload =
      performance.getEntriesByType("navigation")[0]?.type === "reload";

    if (isReload) {
      // Ambil path tanpa hash
      const baseUrl = window.location.origin + import.meta.env.BASE_URL;
      window.location.replace(baseUrl);
    }
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-55">
        <Aurora
          colorStops={["#0d0722", "#241046", "#4c1d95"]}
          blend={0.55}
          amplitude={1.0}
          speed={0.45}
        />
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1" id="home">
          <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-7 w-fit rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 pr-5 backdrop-blur-sm">
              <img src="./assets/faris1.png" alt="" className="w-10 rounded-lg ring-1 ring-white/10" />
              <q className="text-sm text-zinc-300">Avoid or just undertake it</q>
            </div>
            <h1 className="text-5xl font-bold mb-6 tracking-tight">
              <span className="text-gradient">Hi I&apos;m Widadur Rohman</span>
            </h1>
            <BlurText
              text="A passionate application and web developer dedicated to crafting modern, high-performance digital experiences through innovative and user-friendly solutions."
              delay={150}
              animateBy="words"
              direction="top"
              className=" mb-6"
            />
            <div className="flex items-center sm:gap-4 gap-2">
              <a 
                href="./assets/CV_new.png" 
                download="Widadur_Rohman_CV.png" 
                className="btn-accent font-semibold p-4 px-7 rounded-full text-white"
              >
                <ShinyText text="Download CV" disabled={false} speed={3} className="custom-class" />
              </a>

              <a href="#project" className="btn-ghost font-semibold p-4 px-7 rounded-full text-zinc-200">
                <ShinyText text="Explore My Projects" disabled={false} speed={3} className="custom-class" />
              </a>
            </div>

          </div>
          <div className="md:ml-auto animate__animated animate__fadeInUp animate__delay-4s">
            <ProfileCard
              name="Widadur Rohman"
              title="Web Developer"
              handle="Widdcally"
              status="Online"
              contactText="Contact Me"
              avatarUrl="./assets/faris.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => console.log('Contact clicked')}
            />
          </div>
        </div>
        {/* tentang */}
        <div className="edge-glow mt-15 mx-auto w-full max-w-[1600px] rounded-3xl border border-white/[0.07] shadow-[0_40px_90px_-60px_rgba(0,0,0,0.9)] bg-gradient-to-br from-[#0a0910] via-[#0d0b15] to-[#131022] p-6" id="about">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-0 px-8" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            <div className="basis-full md:basis-7/12 pr-0 md:pr-8 border-b md:border-b-0 md:border-r border-white/[0.07]">
              {/* Kolom kiri */}
              <div className="flex-1 text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                  About Me
                </h2>

                <BlurText
                  text="I’m Widadur Rohman, an IT student, Frontend Developer, and UI/UX Designer passionate about crafting modern, responsive web interfaces with an intuitive user experience. I enjoy working with the latest web technologies and design tools, blending visual creativity with clean code to deliver impactful digital solutions. With over three years of experience and more than 20 completed projects, I’m committed to helping users and businesses grow in the digital era through functional, aesthetic, and user-centered digital products."
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="text-base md:text-lg leading-relaxed mb-10 text-gray-300"
                />

                <div className="flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left gap-y-8 sm:gap-y-0 mb-4 w-full">
                  <div>
                    <h1 className="text-3xl md:text-4xl mb-1">
                      20<span className="text-violet-400">+</span>
                    </h1>
                    <p>Projects Finished</p>
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl mb-1">
                      2<span className="text-violet-400">+</span>
                    </h1>
                    <p>Years of Experience</p>
                  </div>
                  <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600" data-aos-once="true">
                    <h1 className="text-3xl md:text-4xl mb-1">
                      6<span className="text-violet-400">+</span>
                    </h1>
                    <p>Certifications</p>
                  </div>
                </div>


                <ShinyText
                  text="Working with heart, creating with mind."
                  disabled={false}
                  speed={3}
                  className="text-sm md:text-base text-violet-300"
                />
              </div>
            </div>

            {/* Kolom kanan */}
            <div className="basis-full md:basis-5/12 pl-0 md:pl-8 overflow-hidden max-w-full flex justify-center ">
              <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} />
            </div>
          </div>

        </div>
        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" >Tools & Technologies</h1>
          <p className="w-2/5 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">My Favorite</p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">

            {listTools.map((tool) => (
              <div
                key={tool.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} data-aos-once="true"
                className="edge-glow-soft flex items-center gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 group"
              >
                <img
                  src={tool.gambar}
                  alt="Tools Image"
                  className="w-16 h-16 object-contain bg-white/[0.04] p-2 rounded-lg group-hover:bg-violet-500/15 transition-all duration-300"
                />
                <div className="flex flex-col overflow-hidden">
                  <div className="truncate">
                    <ShinyText
                      text={tool.nama}
                      disabled={false}
                      speed={3}
                      className="text-lg font-semibold block"
                    />
                  </div>
                  <p className="text-sm text-zinc-400 truncate">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* tentang */}

        {/* Proyek */}
        <section className="proyek mt-32" id="project">
          {/* Header section */}
          <div
            className="flex flex-col gap-5 border-b border-white/[0.07] pb-7 md:flex-row md:items-end md:justify-between"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-violet-300/80">
                Selected Work — 09 Projects
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Projects I&apos;ve <span className="text-gradient">built</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500 md:text-right">
              Web, IoT, and mobile builds made for campus, community, and small
              businesses. Select a card to read the full story.
            </p>
          </div>

          <div className="proyek-box mt-12">
            <ProjectGrid items={listProyek} onItemClick={handleProjectClick} />
          </div>
        </section>
        {/* Proyek */}


        {/* Sertifikat */}
        <section className="mt-32" id="certificate">
          <div
            className="mx-auto max-w-3xl text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            <span className="inline-flex items-center rounded-full border border-violet-400/25 bg-violet-500/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-violet-300/90">
              Certificates
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight">
              Certificates I&apos;ve <span className="text-zinc-500">earned</span>
            </h2>

            <p
              className="mx-auto mt-4 max-w-2xl text-base/loose text-zinc-400"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
              data-aos-once="true"
            >
              Courses, trainings and certifications that back up the work above.
            </p>

            <div className="rule mx-auto mt-7 w-40" />
          </div>

          <div
            className="mt-14"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            <CertificateStack />
          </div>
        </section>
        {/* Sertifikat */}


        {/* Kontak */}
        <div className="kontak mt-32 sm:p-10 p-0" id="contact">
          <h1
            className="text-4xl mb-2 font-bold text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Contact Me
          </h1>
          <p
            className="text-base/loose text-center mb-6 opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Get in touch with me for collaborations or inquiries
          </p>

          <div className="rule mx-auto mb-10 w-40" />

          {/* Contact Form saja - Centered */}
          <div className="w-full max-w-2xl mx-auto" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" data-aos-once="true">
              <form
                action="https://formsubmit.co/Widadur24@students.unugha.id"
                method="POST"
                className="edge-glow bg-white/[0.02] backdrop-blur-xl border border-white/[0.07] p-10 w-full rounded-3xl shadow-[0_40px_90px_-60px_rgba(0,0,0,0.9)] flex flex-col gap-6"
                autoComplete="off"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold">Full Name</label>
                    <input
                      type="text"
                      name="Name"
                      placeholder="Input Name..."
                      className="border border-white/[0.09] bg-black/30 p-3 rounded-lg text-zinc-100 placeholder-zinc-600 transition-colors focus:border-violet-400/70 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold">Email</label>
                    <input
                      type="email"
                      name="Email"
                      placeholder="Input Email..."
                      className="border border-white/[0.09] bg-black/30 p-3 rounded-lg text-zinc-100 placeholder-zinc-600 transition-colors focus:border-violet-400/70 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-semibold">Message</label>
                    <textarea
                      name="message"
                      id="message"
                      cols="45"
                      rows="7"
                      placeholder="Message..."
                      className="border border-white/[0.09] bg-black/30 p-3 rounded-lg text-zinc-100 placeholder-zinc-600 transition-colors focus:border-violet-400/70 focus:outline-none"
                      required
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn-accent font-semibold p-4 px-6 rounded-full w-full cursor-pointer text-white"
                    >
                      <ShinyText text="Send" disabled={false} speed={3} className="custom-class" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        {/* Kontak */}
      </main>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </>
  )
}

export default App

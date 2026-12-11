import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/kotlin.png";
import Tools13 from "/assets/tools/firebase.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools16 from "/assets/tools/ts.png";
import Tools17 from "/assets/tools/php.png";
import Tools18 from "/assets/tools/vite.png";
import Tools19 from "/assets/tools/mysql.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Instagram",
    ket: "Social Media Platform",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Adobe Illustrator",
    ket: "Design App",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Kotlin",
    ket: "Language",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "Firebase",
    ket: "Framework",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "HTML",
    ket: "Language",
    dad: "1400",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "CSS",
    ket: "Language",
    dad: "1500",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "TypeScript",
    ket: "Language",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "PHP",
    ket: "Language",
    dad: "1700",
  },
  {
    id: 18,
    gambar: Tools18,
    nama: "Vite",
    ket: "Framework",
    dad: "1800",
  },
  {
    id: 19,
    gambar: Tools19,
    nama: "MySql",
    ket: "Framework",
    dad: "1900",
  },
];

import Proyek1 from "/assets/proyek/proyek1.png";
import Proyek2 from "/assets/proyek/proyek2.png";
import Proyek3 from "/assets/proyek/proyek3.png";
import Proyek4 from "/assets/proyek/proyek4.png";
import Proyek5 from "/assets/proyek/proyek5.jpg";
import Proyek6 from "/assets/proyek/proyek6.png";
import Proyek7 from "/assets/proyek/proyek7.png";
import Proyek8 from "/assets/proyek/proyek8.png";
import Proyek9 from "/assets/proyek/proyek9.png";

export const listProyek = [
  {
    id: 1,
    image: Proyek1,
    tag: "IoT",
    title: "IoT Lamp Monitoring",
    subtitle: "Voice-controlled home lighting with ESP32 and Google Assistant.",
    fullDescription:
      "Home lighting controlled by voice through Google Assistant. An ESP32 board listens for commands over Wi-Fi, flips the relay, and reports the lamp state back to the Google Home app. Built as an IoT class project, complete with the wiring diagram and the component list.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools7, Tools6, Tools13], // Node, JS, Firebase
    dad: "100",
  },
  {
    id: 2,
    image: Proyek3,
    tag: "Sistem Informasi",
    title: "KeyTrack UNUGHA",
    subtitle: "Room key lending system for UNUGHA Cilacap with an admin dashboard.",
    fullDescription:
      "KeyTrack is a key lending panel for UNUGHA Cilacap. Officers register keys, record loans and returns, and see overdue items from one dashboard. Built with PHP and MySQL, with login by role and monthly borrowing statistics.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools17, Tools19, Tools14, Tools15], // PHP, MySQL, HTML, CSS
    dad: "200",
  },
  {
    id: 3,
    image: Proyek2,
    tag: "Website",
    title: "Nayaka Trans Indo",
    subtitle: "Car rental site for PT. Nayaka Trans Indo — booking without a middleman.",
    fullDescription:
      "Landing and booking site for PT. Nayaka Trans Indo, a car rental company in Cilacap. Visitors browse the fleet, compare daily rates, and read how the rental process works before booking online, with or without a driver.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools2, Tools4, Tools6, Tools13], // React, Tailwind, JS, Firebase
    dad: "300",
  },
  {
    id: 4,
    image: Proyek4,
    tag: "Website",
    title: "Karang Taruna KOPRAJA",
    subtitle: "Profile site for a youth organization: programs, news, and gallery.",
    fullDescription:
      "Official website for Karang Taruna KOPRAJA. It presents the mission and values of the organization, activity reports, news, and a gallery of members. Content is managed through an admin page, so updates never need to touch the code.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools2, Tools4, Tools6, Tools13], // React, Tailwind, JS, Firebase
    dad: "400",
  },
  {
    id: 5,
    image: Proyek5,
    tag: "Mobile App",
    title: "Color Blindness Detection",
    subtitle: "Color detector for desktop and Android, with HEX / RGB / HSV output.",
    fullDescription:
      "A utility that reads colors in real time from the camera or from an image, returns HEX, RGB, and HSV values, and keeps a history of detections. Shipped in two builds: a Kotlin Android app and a Python desktop version.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools12, Tools13, Tools6], // Kotlin, Firebase, JS
    dad: "500",
  },
  {
    id: 6,
    image: Proyek6,
    tag: "Website",
    title: "Kopi Loka",
    subtitle: "Menu, gallery, and table reservations for a local coffee shop.",
    fullDescription:
      "Website for Kopi Loka, a specialty coffee shop. It carries the full menu, a photo gallery, opening hours, and a table reservation form. The dark, warm direction was chosen to match the shop's wooden interior.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools2, Tools14, Tools15, Tools6], // React, HTML, CSS, JS
    dad: "600",
  },
  {
    id: 7,
    image: Proyek7,
    tag: "Sistem Informasi",
    title: "Perpustakaan Terpadu",
    subtitle: "Integrated library: catalogue search, borrowing, and member accounts.",
    fullDescription:
      "Integrated library system with a public catalogue search, popular categories, and a member area for borrowing and returning books. Librarians handle the collection and loan records from a separate admin panel.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools17, Tools19, Tools14, Tools15], // PHP, MySQL, HTML, CSS
    dad: "700",
  },
  {
    id: 8,
    image: Proyek9,
    tag: "Website",
    title: "Asasunnajaah Ponpes",
    subtitle: "Pesantren profile with online student admission (PSB).",
    fullDescription:
      "Website for Ponpes Asasunnajaah, Kesugihan, Cilacap. Covers the school's programs, news, and gallery, plus an online admission flow where parents register new students and follow each selection stage.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools2, Tools4, Tools6, Tools13], // React, Tailwind, JS, Firebase
    dad: "800",
  },
  {
    id: 9,
    image: Proyek8,
    tag: "Website",
    title: "Mustalahapedia",
    subtitle: "Interactive dictionary of hadith terminology for students.",
    fullDescription:
      "Digital dictionary of mustalah al-hadis. Students search terms such as sanad, matan, and marfu, read short definitions grouped by category, and check themselves with quizzes and supporting articles.",
    url: "https://www.instagram.com/widdcally/",
    techStack: [Tools3, Tools16, Tools4], // Next, TS, Tailwind
    dad: "900",
  },
];

// ════════════════════════════════════════════════════════════════
//  SERTIFIKAT
//  1. Taruh gambarnya di folder:  public/assets/sertifikat/
//  2. Ubah `img: null` menjadi path-nya, contoh:
//        img: "./assets/sertifikat/01.jpg"
//  3. Biarkan `img: null` → frame placeholder kosong yang tampil.
// ════════════════════════════════════════════════════════════════
export const listSertifikat = [
  { id: 1, img: "./assets/sertifikat/sertifikat%201.png", title: "Sertifikat 01", issuer: "Penerbit sertifikat", file: "sertifikat 1.png" },
  { id: 2, img: "./assets/sertifikat/sertifikat%202.png", title: "Sertifikat 02", issuer: "Penerbit sertifikat", file: "sertifikat 2.png" },
  { id: 3, img: "./assets/sertifikat/sertifikat%203.png", title: "Sertifikat 03", issuer: "Penerbit sertifikat", file: "sertifikat 3.png" },
  { id: 4, img: "./assets/sertifikat/sertifikat%204.png", title: "Sertifikat 04", issuer: "Penerbit sertifikat", file: "sertifikat 4.png" },
  { id: 5, img: "./assets/sertifikat/sertifikat%205.png", title: "Sertifikat 05", issuer: "Penerbit sertifikat", file: "sertifikat 5.png" },
  { id: 6, img: "./assets/sertifikat/sertifikat%206.png", title: "Sertifikat 06", issuer: "Penerbit sertifikat", file: "sertifikat 6.png" },
  { id: 7, img: "./assets/sertifikat/sertifikat%207.png", title: "Sertifikat 07", issuer: "Penerbit sertifikat", file: "sertifikat 7.png" },
  { id: 8, img: "./assets/sertifikat/sertifikat%208.png", title: "Sertifikat 08", issuer: "Penerbit sertifikat", file: "sertifikat 8.png" },
  { id: 9, img: "./assets/sertifikat/sertifikat%209.png", title: "Sertifikat 09", issuer: "Penerbit sertifikat", file: "sertifikat 9.png" },
];

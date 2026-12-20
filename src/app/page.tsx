"use client";

import Image from "next/image";
import { useState } from "react";

type Language = "EN" | "ID";

const projects = [
  {
    key: "research",
    icon: "🔬",
    category: { EN: "ACADEMIC RESEARCH", ID: "PENELITIAN AKADEMIK" },
    title: "Breast Histopathology Image Classification",
    description: {
      EN: "Research on the classification of breast histopathology images using the BreaKHis dataset at 400× magnification. The study explored ResNet101, WGAN-GP data augmentation, and Macenko stain normalization.",
      ID: "Penelitian klasifikasi citra histopatologi payudara menggunakan dataset BreaKHis pada pembesaran 400×. Penelitian ini mengeksplorasi ResNet101, augmentasi data WGAN-GP, dan normalisasi stain Macenko.",
    },
    tools: "Python · PyTorch · ResNet101 · WGAN-GP · Macenko",
    image: "/images/projects/research/benign-comparison.webp.png",
    link: "https://github.com/sandypradana7/breast-histopathology-classification",
    linkLabel: { EN: "View Research Repository", ID: "Lihat Repositori Penelitian" },
    stats: [
      ["96.85%", "Test accuracy"],
      ["1,693", "BreaKHis 400× images"],
    ],
    gallery: [
      { src: "/images/projects/research/confusion-baseline.webp.png", alt: "Baseline confusion matrix" },
      { src: "/images/projects/research/confusion-macenko.webp.png", alt: "Macenko confusion matrix" },
      { src: "/images/projects/research/benign-comparison.webp.png", alt: "Benign image comparison" },
      { src: "/images/projects/research/malignant-comparison.webp.png", alt: "Malignant image comparison" },
    ],
  },
  {
    key: "retail",
    icon: "📦",
    category: { EN: "DATA ANALYSIS · MICROSOFT EXCEL", ID: "ANALISIS DATA · MICROSOFT EXCEL" },
    title: "Retail Inventory Analysis",
    description: {
      EN: "An inventory analysis project using Excel to review active stock records, stock conditions, and products and stores with the highest stock quantities. The workbook includes data preparation, PivotTables, and an interactive dashboard.",
      ID: "Proyek analisis persediaan menggunakan Excel untuk meninjau data stok aktif, kondisi persediaan, serta produk dan toko dengan jumlah stok tertinggi. Workbook mencakup persiapan data, PivotTable, dan dashboard interaktif.",
    },
    tools: "Microsoft Excel · Power Query · PivotTables · Dashboard",
    image: "/images/projects/retail-inventory/dashboard.webp",
    link: "https://github.com/sandypradana7/retail-inventory-analysis-excel",
    linkLabel: { EN: "View Project Repository", ID: "Lihat Repositori Proyek" },
    gallery: undefined,
    stats: [
      ["22,701", "Active records"],
      ["37,187", "Stock on hand"],
      ["86.32%", "Positive stock records"],
    ],
  },
  {
    key: "olist",
    icon: "🛒",
    category: { EN: "E-COMMERCE DATA ANALYSIS", ID: "ANALISIS DATA E-COMMERCE" },
    title: "Olist E-Commerce Data Analysis",
    description: {
      EN: "An e-commerce analysis project using SQL and Python to explore order data, delivery performance, and customer reviews. The analysis covered 99,441 orders and translated raw data into useful business insights.",
      ID: "Proyek analisis e-commerce menggunakan SQL dan Python untuk mengeksplorasi data pesanan, kinerja pengiriman, dan ulasan pelanggan. Analisis mencakup 99.441 pesanan dan mengolah data menjadi informasi yang berguna bagi bisnis.",
    },
    tools: "SQL · Python · Data Cleaning · Exploratory Analysis · Visualization",
    image: "/images/projects/olist-ecommerce/dashboard.webp",
    link: "https://github.com/sandypradana7/olist-ecommerce-analysis",
    linkLabel: { EN: "View Project Repository", ID: "Lihat Repositori Proyek" },
    gallery: undefined,
    stats: [
      ["99,441", "Orders analyzed"],
      ["91.89%", "On-time delivery"],
      ["12.56 days", "Average delivery time"],
    ],
  },
];

const experiences = [
  {
    year: "2025",
    period: "June – December 2025",
    role: {
      EN: "Head of Talent Development & Student Resources Division",
      ID: "Kepala Divisi Pengembangan Bakat dan Sumber Daya Mahasiswa",
    },
    bullets: {
      EN: [
        "Coordinated four division members and monitored the implementation of work programs.",
        "Recorded and monitored income and expenses of the division's internal fund using Google Sheets.",
        "Coordinated the division's student development activities, including badminton.",
        "Supervised the MAKRAB program and supported committee activities.",
      ],
      ID: [
        "Mengoordinasikan empat anggota divisi dan memantau pelaksanaan program kerja.",
        "Mencatat dan memantau pemasukan serta pengeluaran dana internal divisi menggunakan Google Sheets.",
        "Mengoordinasikan kegiatan pengembangan mahasiswa, termasuk badminton.",
        "Mengawasi program MAKRAB dan mendukung kegiatan kepanitiaan.",
      ],
    },
    photos: [
      { src: "/images/organization/2025/2025-management-team.jpeg", alt: "2025 division management team" },
      { src: "/images/organization/2025/2025-badminton-team.jpeg", alt: "2025 badminton activity" },
      { src: "/images/organization/2025/2025-makrab-respect.jpeg", alt: "2025 MAKRAB activity" },
    ],
  },
  {
    year: "2024",
    period: "June – December 2024",
    role: {
      EN: "Head of Talent Development & Student Resources Division",
      ID: "Kepala Divisi Pengembangan Bakat dan Sumber Daya Mahasiswa",
    },
    bullets: {
      EN: [
        "Coordinated three division members and supported the division's work programs.",
        "Planned and coordinated student community activities, including badminton and swimming.",
        "Contributed to MAKRAB and Math Art Sport Festival (MASF) activities.",
        "Served on the MAKRAB public relations, publication, and documentation committee and the MASF equipment committee.",
      ],
      ID: [
        "Mengoordinasikan tiga anggota divisi dan mendukung pelaksanaan program kerja divisi.",
        "Merencanakan dan mengoordinasikan kegiatan komunitas mahasiswa, termasuk badminton dan renang.",
        "Berkontribusi dalam kegiatan MAKRAB dan Math Art Sport Festival (MASF).",
        "Menjadi bagian dari kepanitiaan MAKRAB bidang humas, publikasi, dan dokumentasi serta MASF bidang perlengkapan.",
      ],
    },
    photos: [
      { src: "/images/organization/2024/2024-speaking.jpeg", alt: "Speaking at a student activity" },
      { src: "/images/organization/2024/2024-masf-team.jpeg", alt: "MASF committee team" },
      { src: "/images/organization/2024/2024-makrab.jpeg", alt: "MAKRAB group" },
      { src: "/images/organization/2024/2024-badminton.jpeg", alt: "Badminton activity" },
      { src: "/images/organization/2024/2024-totebag.jpeg", alt: "Tote bag painting activity" },
      { src: "/images/organization/2024/2024-pbsdm-team.jpeg", alt: "PBSDM division team" },
    ],
  },
];

function playClickSound(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioContextClass =
      window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(440, context.currentTime + 0.07);
    gain.gain.setValueAtTime(0.045, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.09);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.1);
    oscillator.onended = () => void context.close();
  } catch {
    // Audio is optional; the portfolio remains fully usable without it.
  }
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("EN");
  const [effectsOn, setEffectsOn] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const id = language === "ID";
  const t = {
    nav: id
      ? ["Beranda", "Tentang", "Keahlian", "Proyek", "Pengalaman", "Pendidikan", "Publikasi", "Kontak"]
      : ["Home", "About", "Skills", "Projects", "Experience", "Education", "Publication", "Contact"],
    eyebrow: id ? "LULUSAN MATEMATIKA · UNIVERSITAS AHMAD DAHLAN" : "MATHEMATICS GRADUATE · UNIVERSITAS AHMAD DAHLAN",
    headline: id ? "Data Analysis & Business Analytics" : "Data Analysis & Business Analytics",
    intro: id
      ? "Saya lulusan Matematika yang tertarik pada analisis data, pengelolaan data, dan pemecahan masalah berbasis data. Saya mengembangkan kemampuan melalui penelitian akademik dan proyek mandiri menggunakan Excel, SQL, dan Python."
      : "I am a Mathematics graduate interested in data analysis, data management, and data-driven problem solving. I build my skills through academic research and independent projects using Excel, SQL, and Python.",
    about: id
      ? "Saya merupakan lulusan Matematika dari Universitas Ahmad Dahlan. Selama studi, saya mengembangkan kemampuan analitis dan pengolahan data melalui penelitian klasifikasi citra histopatologi payudara, serta proyek mandiri analisis persediaan ritel menggunakan Microsoft Excel dan analisis data e-commerce menggunakan SQL dan Python. Di luar kegiatan akademik, saya menjabat sebagai Kepala Divisi Pengembangan Bakat dan Sumber Daya Mahasiswa Himpunan Mahasiswa Program Studi Matematika, Universitas Ahmad Dahlan selama dua periode."
      : "I am a Mathematics graduate from Universitas Ahmad Dahlan with an interest in Data Analysis and Data Management. I developed my analytical and data processing skills through academic research on breast histopathology image classification, alongside independent projects in retail inventory analysis using Microsoft Excel and e-commerce data analysis using SQL and Python. I also served two terms as Head of the Talent Development and Student Resources Division at the Mathematics Student Association, Universitas Ahmad Dahlan.",
    skills: id ? "Keahlian & Kompetensi" : "Skills & Expertise",
    projects: id ? "Proyek Pilihan" : "Featured Projects",
    experience: id ? "Pengalaman Organisasi" : "Organizational Experience",
    education: id ? "Pendidikan" : "Education",
    publication: id ? "Publikasi Ilmiah" : "Publication",
    contact: id ? "Mari Terhubung" : "Let's Connect",
    contactText: id
      ? "Saya terbuka terhadap peluang di bidang analisis data, pengelolaan data, administrasi, dan operasional bisnis."
      : "I am open to opportunities in data analysis, data management, administration, and business operations.",
  };

  const skillGroups = [
    {
      title: id ? "Analisis & Pengelolaan Data" : "Data Analysis & Management",
      items: id
        ? ["Data cleaning dan pengolahan", "Visualisasi data", "Analisis statistik", "Analisis persediaan"]
        : ["Data cleaning and processing", "Data visualization", "Statistical analysis", "Inventory analysis"],
    },
    {
      title: id ? "Riset & Keahlian Teknis" : "Research & Technical Skills",
      items: id
        ? ["Preprocessing citra", "Klasifikasi citra", "Deep learning", "Evaluasi model", "Analisis kuantitatif"]
        : ["Image preprocessing", "Image classification", "Deep learning", "Model evaluation", "Quantitative analysis"],
    },
    {
      title: id ? "Organisasi & Profesional" : "Organizational & Professional",
      items: id
        ? ["Koordinasi tim", "Kepemimpinan", "Manajemen program", "Perencanaan acara", "Komunikasi"]
        : ["Team coordination", "Leadership", "Program management", "Event planning", "Communication"],
    },
  ];
  const tools = [
    {
      name: "Microsoft Excel",
      src: "/images/tools/excel.png",
      detail: id
        ? "Digunakan untuk mengolah data inventaris, membuat PivotTable, menerapkan transformasi Power Query, dan menyusun dashboard pemantauan stok pada proyek Retail Inventory Analysis."
        : "Used to process retail inventory data, build PivotTables, apply Power Query transformations, and develop a stock monitoring dashboard for the Retail Inventory Analysis project.",
    },
    {
      name: "Python",
      src: "/images/tools/python.png",
      detail: id
        ? "Digunakan dalam penelitian akademik untuk preprocessing data, analisis, pengembangan, dan evaluasi model klasifikasi citra histopatologi payudara, serta mendukung analisis data e-commerce."
        : "Used for data preprocessing and analysis, as well as developing and evaluating breast histopathology image classification models in academic research. Python also supported the Olist e-commerce analysis project.",
    },
    {
      name: "SQL (Basic)",
      src: "/images/tools/sql.png",
      detail: id
        ? "Digunakan untuk mengambil, menggabungkan, memfilter, dan mengagregasi data dari beberapa tabel guna menganalisis pesanan dan performa pengiriman pada proyek Olist E-Commerce Analysis."
        : "Used to retrieve, join, filter, and aggregate data across multiple tables to analyze orders and delivery performance in the Olist E-Commerce Analysis project.",
    },
  ];

  const navIds = ["home", "about", "skills", "projects", "experience", "education", "publication", "contact"];

  return (
    <main className={`portfolio-shell min-h-screen overflow-hidden bg-[#f5f9ff] text-slate-800 ${effectsOn ? "effects-on" : "effects-off"}`}>
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        body { background: #f5f9ff; }
        .portfolio-shell { --blue: #38bdf8; --cyan: #67e8f9; color: #172b45; font-family: "Plus Jakarta Sans", Inter, ui-sans-serif, system-ui, sans-serif; }
        .portfolio-shell h1, .portfolio-shell h2, .portfolio-shell h3, .portfolio-shell h4 { letter-spacing: -.035em; }
        .portfolio-shell .mono, .portfolio-shell code, .portfolio-shell .eyebrow { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; }
        .portfolio-shell section { scroll-margin-top: 100px; }
        .math-drift { animation: math-drift 22s ease-in-out infinite; }
        .data-drift { animation: data-drift 14s linear infinite; }
        .glass-surface { background: linear-gradient(145deg, rgba(255,255,255,.97), rgba(247,250,255,.95)); border: 1px solid rgba(30,100,150,.14); backdrop-filter: blur(10px); }
        .section-heading { position: relative; display: inline-block; }
        .section-heading::after { content: ""; display: block; width: 52%; height: 3px; margin-top: 13px; border-radius: 99px; background: linear-gradient(90deg,#38bdf8,transparent); }
        @keyframes math-drift { 0%,100% { transform: translate3d(0,0,0) rotate(-3deg); } 50% { transform: translate3d(12px,-20px,0) rotate(3deg); } }
        @keyframes data-drift { from { transform: translateX(-8%); } to { transform: translateX(8%); } }
        .grid-bg {
          background-image: linear-gradient(rgba(56,130,180,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(56,130,180,.055) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: linear-gradient(to bottom, black, transparent 92%);
        }
        .glow { box-shadow: 0 6px 22px rgba(30,64,100,.07); }
        .neon-text { text-shadow: none; }
        .reveal { animation: rise-in .55s both; }
        .delay-1 { animation-delay: .12s; } .delay-2 { animation-delay: .24s; } .delay-3 { animation-delay: .36s; }
        @keyframes rise-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-13px); } }
        @keyframes pulse-glow { 0%,100% { opacity: .35; transform: scale(.96); } 50% { opacity: .8; transform: scale(1.05); } }
        .float { animation: float 6s ease-in-out infinite; }
        .orb { animation: pulse-glow 7s ease-in-out infinite; }
        .nav-link { display: inline-block; font-weight: 700; transform-origin: center; transition: color .22s ease, transform .22s ease; }
        .nav-link:hover, .nav-link:focus-visible { color: #7dd3fc; transform: translateY(-1px); }
        .effects-off *, .effects-off *::before, .effects-off *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
        @media (max-width: 767px) { .math-decoration { opacity: .12 !important; transform: none !important; } }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
        }
      `}</style>

      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden" aria-hidden="true">
        <div className="grid-bg absolute inset-0" />
        {effectsOn && <>
          <div className="math-decoration math-drift absolute left-[5%] top-[18%] text-4xl font-light text-sky-800/15">Σ</div>
          <div className="math-decoration math-drift absolute right-[8%] top-[34%] text-5xl font-light text-sky-700/10" style={{ animationDelay: "-7s" }}>∫</div>
          <div className="math-decoration math-drift absolute left-[12%] bottom-[18%] text-3xl font-light text-sky-700/10" style={{ animationDelay: "-12s" }}>π · λ · θ</div>
          <div className="absolute left-0 top-[48%] h-px w-full bg-gradient-to-r from-transparent via-sky-300/10 to-transparent data-drift" />
          <div className="orb absolute -left-32 top-32 h-80 w-80 rounded-full bg-sky-100/50 blur-[100px]" />
          <div className="orb absolute -right-32 top-[38rem] h-96 w-96 rounded-full bg-blue-100/40 blur-[110px]" />
          <div className="absolute left-[18%] top-24 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_rgba(103,232,249,.4)]" />
          <div className="absolute right-[17%] top-[30rem] h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_16px_4px_rgba(56,189,248,.5)]" />
        </>}
      </div>

      <header className="sticky top-0 z-40 border-b border-sky-400/30 bg-gradient-to-r from-[#193653] via-[#102d4b] to-[#173b5d] shadow-[0_5px_22px_rgba(15,39,65,.18)]">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <a href="#home" onClick={() => playClickSound(soundOn)} className="whitespace-nowrap text-sm font-black tracking-wide text-white sm:text-base md:text-lg">
            SANDY YULIADI PRADANA<span className="text-sky-400">.</span>
          </a>
          <div className="order-3 flex w-full flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-white/95 md:order-2 md:w-auto md:text-base lg:gap-x-5">
            {t.nav.map((item, i) => (
              <a key={item} href={`#${navIds[i]}`} onClick={() => playClickSound(soundOn)} className="nav-link rounded-md px-0.5 py-1 font-bold tracking-wide text-white/95">{item}</a>
            ))}
          </div>
          <div className="order-2 flex items-center gap-2 md:order-3">
            <button onClick={() => { setLanguage(id ? "EN" : "ID"); playClickSound(soundOn); }} className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20">
              {id ? "ID / EN" : "EN / ID"}
            </button>
          </div>
        </nav>
      </header>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        <button onClick={() => setEffectsOn(!effectsOn)} className="rounded-full border border-sky-200 bg-white/90 px-4 py-2.5 text-xs font-semibold text-sky-800 shadow-xl backdrop-blur hover:border-sky-300">
          {effectsOn ? "✦ Effects: On" : "✧ Effects: Off"}
        </button>
        <button onClick={() => setSoundOn(!soundOn)} className="rounded-full border border-sky-200 bg-white/90 px-4 py-2.5 text-xs font-semibold text-sky-800 shadow-xl backdrop-blur hover:border-sky-300">
          {soundOn ? "♫ Sound: On" : "♪ Sound: Off"}
        </button>
      </div>

      <section id="home" className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-14 bg-[radial-gradient(ellipse_at_92%_18%,rgba(125,211,252,.24),transparent_36%),linear-gradient(115deg,#f8fbff_0%,#edf6ff_58%,#e5f2ff_100%)] px-5 py-20 md:grid-cols-2 lg:px-10">
        <div className="reveal relative z-10">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-[10px] font-bold tracking-[.2em] text-sky-800">
            <span className="h-2 w-2 rounded-full bg-cyan-500" /> {t.eyebrow}
          </p>
          <p className="eyebrow mb-4 text-[10px] font-semibold tracking-[.28em] text-sky-900">DATA ANALYSIS &amp; BUSINESS ANALYTICS · PORTFOLIO 2026</p>
          <h1 className="neon-text max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
            {t.headline}<span className="text-sky-400">.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-700">{t.intro}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" onClick={() => playClickSound(soundOn)} className="glow rounded-full bg-sky-400 px-7 py-3.5 text-sm font-bold text-slate-900 transition hover:-translate-y-1 hover:bg-cyan-300">
              {id ? "Jelajahi Proyek" : "Explore My Work"} ↗
            </a>
            <a href="/documents/cv.pdf" target="_blank" rel="noopener noreferrer" className="rounded-full border border-sky-300 bg-white px-7 py-3.5 text-sm font-bold text-sky-800 transition hover:-translate-y-1 hover:border-cyan-300 hover:bg-sky-50">
              {id ? "Lihat CV" : "View My CV"} ↗
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-xs text-slate-700">
            <span>⌖ {id ? "Lombok, Indonesia" : "Based in Lombok, Indonesia"}</span>
            <span className="text-sky-700">● {id ? "Terbuka untuk peluang" : "Open to opportunities"}</span>
          </div>
        </div>
        <div className="reveal delay-2 relative mx-auto w-full max-w-md">
          {effectsOn && <>
            <span className="math-decoration math-drift absolute -left-10 top-12 z-10 font-mono text-3xl text-sky-700/20">∑x</span>
            <span className="math-decoration math-drift absolute -right-8 bottom-36 z-10 font-mono text-2xl text-sky-800/40" style={{ animationDelay: "-5s" }}>P(A|B)</span>
            <span className="math-decoration absolute -right-3 top-8 z-10 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_rgba(103,232,249,.5)]" />
          </>}
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-sky-300/15 via-blue-200/5 to-cyan-200/15 blur-2xl" />
          <div className="glow relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-sky-200 bg-slate-100">
            <Image src="/images/profile/graduation-photo.jpeg" alt="Sandy Yuliadi Pradana at graduation" fill priority sizes="(max-width: 768px) 100vw, 40vw" className="object-cover object-center" />
          </div>
          <div className="relative mt-4 rounded-2xl border border-sky-200 bg-white/95 px-5 py-4 shadow-xl">
            <p className="text-[10px] uppercase tracking-widest text-sky-700">{id ? "Pendidikan" : "Education"}</p>
            <p className="mt-1 font-bold text-slate-900">{id ? "Sarjana Matematika" : "Bachelor of Science in Mathematics"}</p>
            <p className="mt-1 text-xs text-slate-700">Universitas Ahmad Dahlan · 2026</p>
          </div>
        </div>
      </section>

      <section id="about" className="relative border-y border-slate-200 bg-[radial-gradient(ellipse_at_12%_20%,rgba(14,165,233,.13),transparent_38%),linear-gradient(120deg,#eef5fc,#f7faff_55%,#ffffff)] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-[.75fr_1.25fr] lg:px-10">
          <div className="reveal">
            <h2 className="section-heading text-4xl font-black">{id ? "Tentang Saya" : "About Me"}<span className="text-sky-400">.</span></h2>
            <div className="relative mt-7 aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-sky-200 bg-slate-100 shadow-2xl">
              <Image src="/images/profile/formal-portrait.jpeg" alt="Sandy Yuliadi Pradana in formal attire" fill sizes="(max-width: 768px) 90vw, 30vw" className="object-cover object-center" />
            </div>
          </div>
          <div className="reveal delay-1">
            <p className="text-base leading-9 text-slate-700 md:text-lg">{t.about}</p>
          </div>
        </div>
      </section>

      <section id="skills" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-10 before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(rgba(56,130,180,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(56,130,180,.025)_1px,transparent_1px)] before:bg-[size:34px_34px]">
        <div className="mb-10">
          <h2 className="section-heading text-4xl font-black">{t.skills}<span className="text-sky-400">.</span></h2>
        </div>
        <div className="glow rounded-3xl border border-sky-200 bg-gradient-to-br from-white via-[#f8fbff] to-[#f7faff] p-6 md:p-8">
          <h3 className="text-lg font-bold">{id ? "Tools yang Digunakan" : "Tools & Technologies"}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {tools.map((tool) => (
              <article key={tool.name} className="rounded-2xl border border-slate-200 bg-black/10 p-5 transition hover:border-sky-300/40">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0"><Image src={tool.src} alt={`${tool.name} logo`} fill sizes="56px" className="object-contain" /></div>
                  <h4 className="font-bold text-slate-900">{tool.name}</h4>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-700">{tool.detail}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="glow rounded-2xl border border-sky-200 bg-gradient-to-b from-white to-[#f1f7fc] p-6 transition hover:-translate-y-1 hover:border-sky-300/40">
              <h3 className="text-lg font-bold">{group.title}</h3>
              <ul className="mt-6 space-y-3">{group.items.map((item) => <li key={item} className="flex gap-2 text-sm text-slate-700"><span className="text-sky-400">▹</span>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="relative border-y border-slate-200 bg-[radial-gradient(ellipse_at_80%_18%,rgba(37,99,235,.16),transparent_34%),#f4f8fc] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="mb-12">
            <h2 className="section-heading text-4xl font-black">{t.projects}<span className="text-sky-400">.</span></h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">{id ? "Proyek akademik dan mandiri yang menunjukkan penerapan analisis data, pemrograman, dan pemecahan masalah." : "Academic and independent projects demonstrating practical applications of data analysis, programming, and problem solving."}</p>
          </div>
          <div className="space-y-8">
            {projects.map((project) => (
              <article key={project.key} className="glow overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-white via-[#f8fbff] to-[#f7faff] transition hover:border-sky-300/40">
                <div className="grid lg:grid-cols-[.95fr_1.05fr]">
                  <div className="relative min-h-[260px] cursor-zoom-in bg-[#f1f5f9]" onClick={() => setActiveImage(project.image)}>
                    <Image src={project.image} alt={project.title} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover transition duration-700 hover:scale-[1.03]" />
                    <span className="absolute left-5 top-5 rounded-full border border-slate-200 bg-[#ffffff]/80 px-3 py-1.5 text-xs text-sky-800 backdrop-blur">{project.icon} {project.category[language]}</span>
                  </div>
                  <div className="p-7 md:p-9">
                    <h3 className="text-2xl font-black md:text-3xl">{project.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-700">{project.description[language]}</p>
                    <p className="mt-5 text-xs leading-6 text-sky-800/80">{project.tools}</p>
                    <div className={`mt-6 grid gap-2 ${project.key === "research" ? "max-w-md grid-cols-2" : "grid-cols-3"}`}>
                      {project.stats.map(([value, label]) => <div key={label} className="rounded-xl border border-slate-200 bg-black/10 p-3"><p className="text-lg font-black text-sky-800">{value}</p><p className="mt-1 text-[10px] leading-4 text-slate-700">{label}</p></div>)}
                    </div>
                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-sky-700 transition hover:gap-4 hover:text-slate-900">{project.linkLabel[language]} ↗</a>}
                    {project.gallery && <div className="mt-6 grid grid-cols-4 gap-2">{project.gallery.map((img) => <button key={img.src} onClick={() => setActiveImage(img.src)} className="relative aspect-square overflow-hidden rounded-lg border border-slate-200"><Image src={img.src} alt={img.alt} fill sizes="100px" className="object-cover transition hover:scale-110" /></button>)}</div>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <div className="mb-12">
          <h2 className="section-heading text-4xl font-black">{t.experience}<span className="text-sky-400">.</span></h2>
          <p className="mt-3 text-sm text-slate-700">HMPS Matematika · Universitas Ahmad Dahlan</p>
        </div>
        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <article key={exp.year} className="reveal rounded-3xl border border-sky-200 bg-gradient-to-br from-white via-[#f8fbff] to-[#edf5fc] p-6 md:p-8">
              <div className="grid items-start gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-9">
                <div className="flex flex-col justify-start pt-1">
                  <p className="text-5xl font-black text-sky-700">{exp.year}</p>
                  <p className="mt-2 text-xs tracking-widest text-slate-700">{exp.period}</p>
                  <h3 className="mt-5 text-xl font-bold">{exp.role[language]}</h3>
                  <ul className="mt-6 space-y-3">{exp.bullets[language].map((b) => <li key={b} className="flex gap-2 text-sm leading-6 text-slate-700"><span className="text-sky-400">▹</span>{b}</li>)}</ul>
                </div>
                <div className={`grid content-start gap-3 ${exp.photos.length === 3 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"}`}>
                  {exp.photos.map((photo, photoIndex) => <button key={photo.src} onClick={() => setActiveImage(photo.src)} className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${exp.photos.length === 3 ? (photoIndex === 2 ? "col-span-2 aspect-[16/6.5]" : "aspect-[4/3]") : "aspect-[4/3]"}`}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 50vw, 260px" className="object-cover transition duration-500 group-hover:scale-110" /></button>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="border-y border-slate-200 bg-[linear-gradient(115deg,#edf5fc,#f7faff_55%,#ffffff)] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <h2 className="section-heading text-4xl font-black">{t.education}<span className="text-sky-400">.</span></h2>
          <div className="glow mt-8 grid overflow-hidden rounded-2xl border border-sky-200 bg-white md:grid-cols-[.9fr_1.1fr]">
            <div className="relative min-h-[230px] md:min-h-[290px]">
              <Image src="/images/education/uad-campus.jpeg" alt="Universitas Ahmad Dahlan campus" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-9">
              <p className="text-2xl font-bold">{id ? "Sarjana Matematika" : "Bachelor of Mathematics"}</p>
              <p className="mt-2 text-slate-700">Universitas Ahmad Dahlan · Yogyakarta</p>
              <p className="mt-1 text-sm text-slate-700">2022 – 2026 · GPA 3.33 / 4.00</p>
            </div>
          </div>
        </div>
      </section>

      <section id="publication" className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <h2 className="section-heading text-4xl font-black">{t.publication}<span className="text-sky-400">.</span></h2>
        <article className="glow mt-8 rounded-3xl border border-sky-200 bg-gradient-to-br from-white via-[#f8fbff] to-[#f7faff] p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-sky-700"><span className="rounded-full bg-sky-50 px-3 py-1">JNTETI</span><span>VOL. 15 · ISSUE 4 · 2026</span><span>24 NOVEMBER 2026</span></div>
          <h3 className="mt-5 max-w-4xl text-2xl font-black leading-snug md:text-3xl">ResNet101-Based Breast Cancer Histopathology Classification With Macenko Normalization and WGAN-GP Augmentation</h3>
          <p className="mt-4 text-sm leading-7 text-slate-700">Sandy Yuliadi Pradana, Sugiyarto Surono, and Aris Thobirin</p>
          <p className="mt-2 text-sm text-slate-700">Jurnal Nasional Teknik Elektro dan Teknologi Informasi, 15(4), 275–284.</p>
          <p className="mono mt-3 text-xs text-sky-800">DOI: 10.22146/jnteti.v15i4.26807</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="https://journal.ugm.ac.id/v3/JNTETI/article/view/26807" target="_blank" rel="noreferrer" className="rounded-full bg-sky-400 px-5 py-3 text-xs font-bold text-slate-900 hover:bg-cyan-300">{id ? "Baca Artikel" : "Read Published Article"} ↗</a>
            <a href="https://doi.org/10.22146/jnteti.v15i4.26807" target="_blank" rel="noreferrer" className="rounded-full border border-sky-200 px-5 py-3 text-xs font-bold text-sky-800 hover:bg-sky-50">DOI ↗</a>
          </div>
        </article>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-sky-200 bg-white">
            <button type="button" onClick={() => setActiveImage("/images/publication/graduation-with-supervisor.jpeg")} className="relative block aspect-[16/10] w-full">
              <Image src="/images/publication/graduation-with-supervisor.jpeg" alt="Sandy with academic supervisor" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </button>
            <figcaption className="p-4 text-sm text-slate-700">{id ? "Bersama dosen pembimbing, atas bimbingan dan dukungan selama proses penelitian hingga publikasi." : "With my academic supervisor, whose guidance and support helped me throughout the research and publication process."}</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl border border-sky-200 bg-white">
            <button type="button" onClick={() => setActiveImage("/images/publication/jnteti-publication-details.png")} className="relative block aspect-[16/10] w-full bg-white">
              <Image src="/images/publication/jnteti-publication-details.png" alt="JNTETI article publication details" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-2" />
            </button>
            <figcaption className="p-4 text-sm text-slate-700">{id ? "Informasi artikel pada laman resmi JNTETI." : "Article information displayed on the official JNTETI journal page."}</figcaption>
          </figure>
        </div>
      </section>

      <section id="contact" className="relative border-t border-indigo-200 bg-[radial-gradient(ellipse_at_50%_0%,rgba(129,140,248,.08),transparent_42%),#f1f5fb] py-24">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <h2 className="section-heading text-4xl font-black md:text-5xl">{t.contact}<span className="text-sky-400">.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-700">{t.contactText}</p>
          <div className="mt-12 flex flex-wrap items-start justify-center gap-10 sm:gap-14">
            {[
              { name: "Email", sub: id ? "Mari berdiskusi tentang peluang." : "Let's talk about opportunities.", href: "mailto:sandiyuli595@gmail.com", mark: "✉" },
              { name: "LinkedIn", sub: id ? "Terhubung secara profesional." : "Connect with me professionally.", href: "https://www.linkedin.com/in/sandy-pradana16/", mark: "in" },
              { name: "GitHub", sub: id ? "Jelajahi proyek saya." : "Explore my projects.", href: "https://github.com/sandypradana7", mark: "⌘" },
              { name: "WhatsApp", sub: id ? "Silakan hubungi saya." : "Feel free to reach out.", href: "https://wa.me/6282312108277", mark: "◉" },
            ].map((item) => <a key={item.name} href={item.href} target={item.name === "Email" ? undefined : "_blank"} rel="noreferrer" className="group flex w-36 flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-200 bg-white text-3xl font-bold text-sky-700 transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-cyan-300/60 group-hover:bg-sky-50 group-hover:text-sky-700">{item.mark}</span>
              <span className="mt-4 font-bold text-slate-900">{item.name}</span>
              <span className="mt-1 text-xs leading-5 text-slate-700">{item.sub}</span>
            </a>)}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-[#eaf1f8] px-5 py-7 text-center text-xs text-slate-700">
        © 2026 · Sandy Yuliadi Pradana · {id ? "Dirancang dan dikembangkan dengan penuh perhatian." : "Designed and developed with care."}
      </footer>

      {activeImage && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-5" onClick={() => setActiveImage(null)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Escape") setActiveImage(null); }} aria-label="Close image preview">
        <button onClick={() => setActiveImage(null)} className="absolute right-5 top-5 rounded-full border border-white/30 px-4 py-2 text-slate-900">✕ Close</button>
        <div className="relative h-[82vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
          <Image src={activeImage} alt="Portfolio image preview" fill sizes="90vw" className="object-contain" />
        </div>
      </div>}
    </main>
  );
}

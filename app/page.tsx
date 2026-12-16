
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Layers3,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: BookOpen,
    title: "Learning Materials",
    description:
      "Akses materi pembelajaran secara terstruktur. Semua sumber belajar tersimpan dalam satu ruang digital.",
    accent: "amber",
    tag: "LEARN",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Assignments",
    description:
      "Kerjakan dan kumpulkan tugas dengan lebih mudah. Pantau deadline dan status pengerjaan.",
    accent: "violet",
    tag: "SUBMIT",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Academic Management",
    description:
      "Informasi akademik yang terorganisir untuk mendukung kegiatan belajar dan mengajar.",
    accent: "amber",
    tag: "ORGANIZE",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Setiap pengguna mendapatkan akses sesuai perannya, mulai dari siswa hingga administrator.",
    accent: "violet",
    tag: "SECURE",
  },
];

const roles = [
  { name: "Siswa", detail: "Belajar dan kumpulkan tugas", icon: GraduationCap },
  { name: "Guru", detail: "Kelola materi dan penugasan", icon: BookOpen },
  { name: "Kurikulum", detail: "Pantau informasi akademik", icon: Layers3 },
  { name: "Kepala Sekolah", detail: "Akses ringkasan akademik", icon: Users },
  { name: "Admin", detail: "Kelola sistem pembelajaran", icon: ShieldCheck },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="arunika-page">
      {/* BACKGROUND */}
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" />

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-inner">
          <Link href="/" className="brand" onClick={closeMenu}>
            <span className="brand-icon">
              <GraduationCap size={22} strokeWidth={2.2} />
            </span>
            <span className="brand-name">
              ASHARUNIKA<span>.</span>
              <small>LEARNING MANAGEMENT SYSTEM</small>
            </span>
          </Link>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#platform" onClick={closeMenu}>Platform</a>
            <a href="#roles" onClick={closeMenu}>Access</a>

            <Link
              href="/login"
              className="mobile-login"
              onClick={closeMenu}
            >
              Sign in <ArrowUpRight size={16} />
            </Link>
          </nav>

          <Link href="/login" className="nav-cta">
            <span>Sign in</span>
            <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="hero-label">
            <span className="live-dot" />
            <span>THE FUTURE OF LEARNING STARTS HERE</span>
          </div>

          <h1 className="hero-title">
            A smarter way
            <br />
            to <span className="gradient-text">learn.</span>
            <br />
            A better way
            <br />
            to <span className="outline-text">grow.</span>
          </h1>

          <p className="hero-description">
            Satu platform digital untuk pengalaman belajar yang lebih
            terstruktur, terhubung, dan bermakna. Temukan cara baru dalam
            mengelola perjalanan pembelajaranmu bersama ARUNIKA.
          </p>

          <div className="hero-actions">
            <Link href="/login" className="primary-button">
              Explore your space
              <ArrowUpRight size={18} />
            </Link>

            <a href="#features" className="secondary-button">
              Discover platform
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-note">
            <span className="note-icon">
              <Sparkles size={15} />
            </span>
            <span>One platform. Multiple possibilities.</span>
          </div>
        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="floating-tag tag-top">
            <span className="tag-icon amber-icon">
              <Zap size={15} />
            </span>
            <span>
              <strong>Learning, simplified.</strong>
              <small>Everything in one place</small>
            </span>
          </div>

          <div className="dashboard-preview">
            <div className="preview-topbar">
              <div className="preview-brand">
                <span className="preview-logo">
                  <GraduationCap size={15} />
                </span>
                <span>ASHARUNIKA</span>
              </div>
              <div className="preview-dots">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="preview-body">
              <div className="preview-greeting">
                <div>
                  <span className="preview-overline">YOUR LEARNING SPACE</span>
                  <h3>Welcome back.</h3>
                  <p>Ready to continue your journey?</p>
                </div>
                <div className="preview-avatar">
                  <GraduationCap size={20} />
                </div>
              </div>

              <div className="preview-stats">
                <div className="stat-card">
                  <span className="stat-icon stat-amber">
                    <BookOpen size={17} />
                  </span>
                  <small>Materials</small>
                  <strong>Learn</strong>
                  <span className="stat-caption">Access resources</span>
                </div>
                <div className="stat-card">
                  <span className="stat-icon stat-violet">
                    <ClipboardList size={17} />
                  </span>
                  <small>Assignments</small>
                  <strong>Submit</strong>
                  <span className="stat-caption">Track your tasks</span>
                </div>
              </div>

              <div className="preview-activity">
                <div className="activity-heading">
                  <div>
                    <span className="preview-overline">YOUR WORKSPACE</span>
                    <h4>Learning activities</h4>
                  </div>
                  <span className="activity-badge">OVERVIEW</span>
                </div>

                <div className="activity-row">
                  <span className="activity-icon amber-icon">
                    <BookOpen size={16} />
                  </span>
                  <span className="activity-info">
                    <strong>Learning materials</strong>
                    <small>Explore your resources</small>
                  </span>
                  <ArrowUpRight size={16} className="activity-arrow" />
                </div>

                <div className="activity-row">
                  <span className="activity-icon violet-icon">
                    <ClipboardList size={16} />
                  </span>
                  <span className="activity-info">
                    <strong>My assignments</strong>
                    <small>Stay on track</small>
                  </span>
                  <ArrowUpRight size={16} className="activity-arrow" />
                </div>
              </div>

              <div className="preview-footer">
                <span><span className="live-dot" /> Your learning space</span>
                <span>ASHARUNIKA LMS</span>
              </div>
            </div>
          </div>

          <div className="floating-tag tag-bottom">
            <span className="tag-icon violet-icon">
              <CheckCircle2 size={16} />
            </span>
            <span>
              <strong>Built for learning</strong>
              <small>Designed for everyone</small>
            </span>
          </div>
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[1, 2].map((item) => (
            <div className="marquee-content" key={item}>
              <span>LEARN</span><i />
              <span>CONNECT</span><i />
              <span>CREATE</span><i />
              <span>GROW</span><i />
              <span>ACHIEVE</span><i />
              <span>LEARN</span><i />
              <span>CONNECT</span><i />
              <span>CREATE</span><i />
              <span>GROW</span><i />
              <span>ACHIEVE</span><i />
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="features-section section-container" id="features">
        <div className="section-heading" data-reveal>
          <div className="section-kicker">
            <span /> WHAT WE BRING
          </div>
          <h2>
            Everything you need.
            <br />
            <span className="gradient-text">One learning space.</span>
          </h2>
          <p>
            Dirancang untuk menyederhanakan aktivitas pembelajaran melalui
            pengalaman digital yang saling terhubung.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                className={`feature-card ${feature.accent}`}
                key={feature.number}
                data-reveal
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="feature-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className="feature-tag">{feature.tag}</span>
                </div>

                <div className="feature-icon">
                  <Icon size={25} strokeWidth={1.7} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <div className="feature-bottom">
                  <span>EXPLORE FEATURE</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PLATFORM */}
      <section className="platform-section section-container" id="platform">
        <div className="platform-visual" data-reveal>
          <div className="platform-orbit orbit-one" />
          <div className="platform-orbit orbit-two" />

          <div className="platform-core">
            <div className="core-glow" />
            <span className="core-logo">
              <GraduationCap size={39} />
            </span>
            <strong>ASHARUNIKA</strong>
            <small>LEARNING ECOSYSTEM</small>
          </div>

          <div className="orbit-node node-one">
            <BookOpen size={19} />
          </div>
          <div className="orbit-node node-two">
            <Users size={19} />
          </div>
          <div className="orbit-node node-three">
            <ClipboardList size={19} />
          </div>
          <div className="orbit-node node-four">
            <Layers3 size={19} />
          </div>

          <span className="platform-caption">CONNECTED LEARNING ECOSYSTEM</span>
        </div>

        <div className="platform-content" data-reveal>
          <div className="section-kicker">
            <span /> THE ASHARUNIKA EXPERIENCE
          </div>

          <h2>
            Learning is better
            <br />
            <span className="gradient-text">when connected.</span>
          </h2>

          <p>
            ASHARUNIKA menghadirkan lingkungan pembelajaran digital yang
            menghubungkan berbagai aktivitas akademik dalam satu platform.
            Lebih terorganisir bagi pengajar, lebih mudah diakses bagi siswa.
          </p>

          <div className="platform-points">
            <div>
              <CheckCircle2 size={19} />
              <span>Informasi pembelajaran terpusat</span>
            </div>
            <div>
              <CheckCircle2 size={19} />
              <span>Pengalaman berbeda sesuai peran pengguna</span>
            </div>
            <div>
              <CheckCircle2 size={19} />
              <span>Aktivitas akademik lebih terstruktur</span>
            </div>
          </div>

          <Link href="/login" className="text-link">
            Enter the platform <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* ROLES */}
      <section className="roles-section section-container" id="roles">
        <div className="section-heading centered" data-reveal>
          <div className="section-kicker">
            <span /> ONE PLATFORM, MANY ROLES
          </div>
          <h2>
            Designed for every
            <br />
            <span className="gradient-text">part of education.</span>
          </h2>
          <p>
            Setiap pengguna memiliki ruang dan akses yang disesuaikan
            dengan tanggung jawabnya.
          </p>
        </div>

        <div className="roles-grid">
          {roles.map((role, index) => {
            const Icon = role.icon;

            return (
              <div
                className="role-card"
                key={role.name}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="role-icon">
                  <Icon size={21} />
                </span>
                <div>
                  <strong>{role.name}</strong>
                  <small>{role.detail}</small>
                </div>
                <ArrowUpRight size={16} className="role-arrow" />
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section section-container" data-reveal>
        <div className="cta-card">
          <div className="cta-glow" />
          <div className="cta-content">
            <div className="section-kicker">
              <span /> YOUR NEXT CHAPTER
            </div>
            <h2>
              Ready to make
              <br />
              learning <span className="gradient-text">different?</span>
            </h2>
            <p>
              Mulai perjalanan pembelajaranmu bersama ARUNIKA.
              Satu langkah kecil menuju pengalaman belajar yang lebih baik.
            </p>
            <Link href="/login" className="primary-button">
              Get started
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="cta-decoration">
            <Sparkles size={110} strokeWidth={0.8} />
          </div>
          <span className="cta-watermark">ASHARUNIKA</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer section-container">
        <div className="footer-main">
          <Link href="/" className="brand">
            <span className="brand-icon">
              <GraduationCap size={22} />
            </span>
            <span className="brand-name">
              ASHARUNIKA<span>.</span>
              <small>LEARNING MANAGEMENT SYSTEM</small>
            </span>
          </Link>

          <p>
            A connected space for learning, teaching,
            and growing together.
          </p>

          <Link href="/login" className="footer-login">
            Access your account <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ASHARUNIKA LMS. All rights reserved.</span>
          <span>BUILT FOR BETTER LEARNING.</span>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        :root {
          scroll-behavior: smooth;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #090a0c;
        }

        .arunika-page {
          --bg: #090a0c;
          --surface: #111216;
          --surface-light: #18191e;
          --amber: #f5ad32;
          --amber-bright: #ffc45c;
          --violet: #a78bfa;
          --text: #f3f1ec;
          --muted: #92929b;
          --border: rgba(255,255,255,.085);
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
        }

        .arunika-page a {
          text-decoration: none;
          color: inherit;
        }

        .arunika-page button {
          font: inherit;
        }

        .ambient {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(110px);
          opacity: .13;
        }

        .ambient-one {
          width: 480px;
          height: 480px;
          background: #e99a21;
          top: 100px;
          right: -250px;
        }

        .ambient-two {
          width: 430px;
          height: 430px;
          background: #7652dc;
          top: 850px;
          left: -260px;
          opacity: .11;
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .12;
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to bottom, black, transparent 75%);
        }

        .section-container {
          width: min(1160px, calc(100% - 64px));
          margin: 0 auto;
        }

        .navbar {
          position: sticky;
          z-index: 50;
          top: 0;
          border-bottom: 1px solid rgba(255,255,255,.055);
          background: rgba(9,10,12,.75);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
        }

        .nav-inner {
          width: min(1240px, calc(100% - 64px));
          min-height: 78px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          flex-shrink: 0;
        }

        .brand-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          color: #16110a;
          background: linear-gradient(145deg, #ffd17a, #e79b22);
          border-radius: 12px;
          box-shadow: 0 0 25px rgba(245,173,50,.16);
        }

        .brand-name {
          font: 700 17px 'Space Grotesk', sans-serif;
          letter-spacing: .8px;
        }

        .brand-name > span {
          color: var(--amber);
        }

        .brand-name small {
          display: block;
          margin-top: 2px;
          color: #777780;
          font: 500 8px 'DM Sans', sans-serif;
          letter-spacing: 1.6px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .nav-links a {
          color: #aaa9b0;
          font-size: 13px;
          transition: color .25s;
        }

        .nav-links a:hover {
          color: var(--amber-bright);
        }

        .nav-cta {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 11px 17px;
          border: 1px solid rgba(245,173,50,.35);
          border-radius: 9px;
          color: var(--amber-bright) !important;
          font-size: 13px;
          transition: .25s;
        }

        .nav-cta:hover {
          background: rgba(245,173,50,.1);
          border-color: var(--amber);
          transform: translateY(-2px);
        }

        .mobile-login, .menu-toggle {
          display: none;
        }

        /* HERO */
        .hero {
          min-height: 700px;
          padding-top: 108px;
          padding-bottom: 125px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          position: relative;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          animation: hero-enter .9s ease both;
        }

        .hero-label, .section-kicker {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--amber);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .live-dot {
          width: 7px;
          height: 7px;
          display: inline-block;
          border-radius: 50%;
          background: #a78bfa;
          box-shadow: 0 0 12px #a78bfa;
          animation: pulse 2s infinite;
        }

        .hero-title, .section-heading h2, .platform-content h2,
        .cta-content h2 {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          letter-spacing: -3.5px;
          line-height: 1.08;
        }

        .hero-title {
          margin: 27px 0 23px;
          font-size: clamp(53px, 6.1vw, 79px);
          animation: hero-enter 1s .1s ease both;
        }

        .gradient-text {
          background: linear-gradient(105deg, #ffcf7c 5%, #f4a72e 47%, #b18afa 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .outline-text {
          color: transparent;
          -webkit-text-stroke: 1px rgba(245,173,50,.75);
        }

        .hero-description {
          max-width: 485px;
          color: #a2a1aa;
          font-size: 14px;
          line-height: 1.9;
          animation: hero-enter 1s .2s ease both;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 13px;
          margin-top: 33px;
          animation: hero-enter 1s .3s ease both;
        }

        .primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          padding: 15px 20px;
          border-radius: 9px;
          color: #17120b !important;
          background: linear-gradient(110deg, #ffd17d, #f0a52c);
          box-shadow: 0 8px 35px rgba(245,173,50,.14);
          font-size: 13px;
          font-weight: 700;
          transition: .3s;
        }

        .primary-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(245,173,50,.3);
          filter: brightness(1.07);
        }

        .secondary-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          color: #d2d0d8 !important;
          font-size: 13px;
          transition: .25s;
        }

        .secondary-button:hover {
          color: var(--amber-bright) !important;
        }

        .hero-note {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 45px;
          color: #777780;
          font-size: 11px;
          letter-spacing: .2px;
        }

        .note-icon {
          color: var(--violet);
        }

        /* DASHBOARD VISUAL */
        .hero-visual {
          position: relative;
          min-width: 0;
          padding: 40px 15px;
          animation: visual-enter 1.1s .2s ease both;
        }

        .visual-glow {
          position: absolute;
          width: 390px;
          height: 390px;
          top: 50%;
          left: 50%;
          transform: translate(-50%,-50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,173,50,.14), rgba(167,139,250,.08) 45%, transparent 70%);
          filter: blur(22px);
        }

        .dashboard-preview {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 470px;
          margin: auto;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.14);
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(28,29,34,.94), rgba(13,14,17,.93));
          box-shadow: 0 35px 100px rgba(0,0,0,.55), 0 0 55px rgba(167,139,250,.08);
          backdrop-filter: blur(25px);
          transform: perspective(1100px) rotateY(-5deg) rotateX(2deg);
          transition: transform .6s;
        }

        .dashboard-preview:hover {
          transform: perspective(1100px) rotateY(0) rotateX(0) translateY(-5px);
        }

        .preview-topbar {
          height: 54px;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
        }

        .preview-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font: 700 11px 'Space Grotesk', sans-serif;
          letter-spacing: 1px;
        }

        .preview-logo {
          width: 25px;
          height: 25px;
          display: grid;
          place-items: center;
          border-radius: 7px;
          color: #17120b;
          background: var(--amber);
        }

        .preview-dots {
          display: flex;
          gap: 5px;
        }

        .preview-dots i {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #62616a;
        }

        .preview-body {
          padding: 24px;
        }

        .preview-greeting {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 23px;
        }

        .preview-overline {
          color: #a78bfa;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .preview-greeting h3 {
          margin: 7px 0 4px;
          font: 600 22px 'Space Grotesk', sans-serif;
        }

        .preview-greeting p {
          margin: 0;
          color: #85848e;
          font-size: 10px;
        }

        .preview-avatar {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(245,173,50,.3);
          border-radius: 13px;
          color: var(--amber);
          background: rgba(245,173,50,.09);
        }

        .preview-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 11px;
        }

        .stat-card {
          padding: 14px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: rgba(255,255,255,.025);
        }

        .stat-icon {
          width: 30px;
          height: 30px;
          display: grid;
          place-items: center;
          margin-bottom: 12px;
          border-radius: 8px;
        }

        .stat-amber, .amber-icon {
          color: var(--amber);
          background: rgba(245,173,50,.12);
        }

        .stat-violet, .violet-icon {
          color: var(--violet);
          background: rgba(167,139,250,.13);
        }

        .stat-card small, .stat-card strong, .stat-caption {
          display: block;
        }

        .stat-card small {
          color: #85848e;
          font-size: 9px;
        }

        .stat-card strong {
          margin: 5px 0 3px;
          font: 600 17px 'Space Grotesk', sans-serif;
        }

        .stat-caption {
          color: #676670;
          font-size: 9px;
        }

        .preview-activity {
          margin-top: 22px;
          padding: 16px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: rgba(255,255,255,.018);
        }

        .activity-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .activity-heading h4 {
          margin: 5px 0 0;
          font: 600 13px 'Space Grotesk', sans-serif;
        }

        .activity-badge {
          padding: 5px 8px;
          border: 1px solid rgba(167,139,250,.2);
          border-radius: 5px;
          color: var(--violet);
          font-size: 7px;
          letter-spacing: 1px;
        }

        .activity-row {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 11px 0;
          border-top: 1px solid rgba(255,255,255,.055);
        }

        .activity-icon {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          border-radius: 9px;
        }

        .activity-info {
          flex: 1;
        }

        .activity-info strong, .activity-info small {
          display: block;
        }

        .activity-info strong {
          font-size: 10px;
          font-weight: 600;
        }

        .activity-info small {
          margin-top: 3px;
          color: #777680;
          font-size: 9px;
        }

        .activity-arrow {
          color: #797782;
        }

        .preview-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 17px;
          color: #696873;
          font-size: 8px;
          letter-spacing: .6px;
        }

        .preview-footer > span:first-child {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .preview-footer .live-dot {
          width: 5px;
          height: 5px;
        }

        .floating-tag {
          position: absolute;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 15px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 12px;
          background: rgba(27,27,33,.83);
          backdrop-filter: blur(18px);
          box-shadow: 0 15px 45px rgba(0,0,0,.3);
          animation: float 5s ease-in-out infinite;
        }

        .floating-tag strong, .floating-tag small {
          display: block;
        }

        .floating-tag strong {
          font-size: 10px;
        }

        .floating-tag small {
          margin-top: 4px;
          color: #85848e;
          font-size: 8px;
        }

        .tag-icon {
          width: 31px;
          height: 31px;
          display: grid;
          place-items: center;
          border-radius: 9px;
        }

        .tag-top {
          top: 8px;
          right: -14px;
        }

        .tag-bottom {
          bottom: 2px;
          left: -17px;
          animation-delay: -2.5s;
        }

        .hero-scroll {
          position: absolute;
          bottom: 30px;
          left: 0;
          display: flex;
          align-items: center;
          gap: 14px;
          color: #686771;
          font-size: 8px;
          letter-spacing: 2px;
        }

        .scroll-line {
          width: 60px;
          height: 1px;
          background: linear-gradient(90deg, var(--amber), transparent);
        }

        /* MARQUEE */
        .marquee {
          overflow: hidden;
          padding: 19px 0;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          background: rgba(255,255,255,.015);
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }

        .marquee-content {
          display: flex;
          align-items: center;
          gap: 37px;
          padding-right: 37px;
        }

        .marquee-content span {
          color: #777680;
          font: 600 10px 'Space Grotesk', sans-serif;
          letter-spacing: 3px;
        }

        .marquee-content i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--amber);
          box-shadow: 0 0 12px rgba(245,173,50,.5);
        }

        /* FEATURES */
        .features-section {
          padding-top: 125px;
          padding-bottom: 115px;
        }

        .section-heading {
          max-width: 660px;
          margin-bottom: 48px;
        }

        .section-kicker span {
          width: 24px;
          height: 1px;
          background: var(--amber);
        }

        .section-heading h2, .platform-content h2,
        .cta-content h2 {
          margin: 22px 0 17px;
          font-size: clamp(38px, 5vw, 56px);
        }

        .section-heading p, .platform-content > p,
        .cta-content > p {
          max-width: 540px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .feature-card {
          position: relative;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          padding: 22px 20px 19px;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: linear-gradient(145deg, rgba(255,255,255,.045), rgba(255,255,255,.012));
          transition: transform .35s, border-color .35s, background .35s;
        }

        .feature-card::before {
          content: "";
          position: absolute;
          width: 140px;
          height: 140px;
          top: -75px;
          right: -65px;
          border-radius: 50%;
          background: var(--amber);
          filter: blur(75px);
          opacity: .12;
          transition: opacity .35s;
        }

        .feature-card.violet::before {
          background: var(--violet);
        }

        .feature-card:hover {
          transform: translateY(-8px);
          border-color: rgba(245,173,50,.3);
          background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.018));
        }

        .feature-card:hover::before {
          opacity: .28;
        }

        .feature-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .feature-number {
          color: #777680;
          font: 500 11px 'Space Grotesk', sans-serif;
        }

        .feature-tag {
          color: #a19faa;
          font-size: 8px;
          letter-spacing: 1.5px;
        }

        .feature-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          margin: 29px 0 19px;
          border: 1px solid rgba(245,173,50,.18);
          border-radius: 12px;
          color: var(--amber);
          background: rgba(245,173,50,.08);
        }

        .feature-card.violet .feature-icon {
          color: var(--violet);
          border-color: rgba(167,139,250,.2);
          background: rgba(167,139,250,.09);
        }

        .feature-card h3 {
          margin: 0 0 10px;
          font: 600 17px 'Space Grotesk', sans-serif;
        }

        .feature-card p {
          margin: 0;
          color: #898891;
          font-size: 11px;
          line-height: 1.8;
        }

        .feature-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 23px;
          color: var(--amber);
          font-size: 8px;
          letter-spacing: 1.3px;
        }

        .feature-card.violet .feature-bottom {
          color: var(--violet);
        }

        /* PLATFORM */
        .platform-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 100px;
          padding-top: 80px;
          padding-bottom: 135px;
        }

        .platform-visual {
          position: relative;
          min-height: 440px;
          display: grid;
          place-items: center;
        }

        .platform-orbit {
          position: absolute;
          width: 340px;
          height: 340px;
          border: 1px solid rgba(245,173,50,.13);
          border-radius: 50%;
        }

        .orbit-two {
          width: 250px;
          height: 250px;
          border-color: rgba(167,139,250,.2);
          border-style: dashed;
          animation: rotate 35s linear infinite;
        }

        .platform-core {
          position: relative;
          z-index: 2;
          width: 190px;
          height: 190px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid rgba(245,173,50,.28);
          border-radius: 50%;
          background: radial-gradient(circle, #25201a, #151519 68%);
          box-shadow: 0 0 70px rgba(245,173,50,.1), inset 0 0 40px rgba(245,173,50,.05);
        }

        .core-glow {
          position: absolute;
          inset: -12px;
          border: 1px solid rgba(167,139,250,.14);
          border-radius: 50%;
          animation: pulse-ring 4s infinite;
        }

        .core-logo {
          color: var(--amber);
        }

        .platform-core strong {
          font: 700 17px 'Space Grotesk', sans-serif;
          letter-spacing: 2px;
        }

        .platform-core small {
          color: #8d8b95;
          font-size: 7px;
          letter-spacing: 1.7px;
        }

        .orbit-node {
          position: absolute;
          z-index: 3;
          width: 47px;
          height: 47px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 14px;
          color: var(--amber);
          background: rgba(27,27,32,.9);
          box-shadow: 0 10px 35px rgba(0,0,0,.35);
          backdrop-filter: blur(10px);
        }

        .node-one { top: 48px; left: 50%; transform: translateX(-50%); }
        .node-two { right: 45px; top: 50%; color: var(--violet); }
        .node-three { bottom: 48px; left: 50%; transform: translateX(-50%); color: var(--violet); }
        .node-four { left: 45px; top: 50%; }

        .platform-caption {
          position: absolute;
          bottom: 0;
          color: #777680;
          font-size: 8px;
          letter-spacing: 2px;
        }

        .platform-content h2 {
          font-size: clamp(38px, 4.5vw, 52px);
        }

        .platform-points {
          display: grid;
          gap: 16px;
          margin: 27px 0 32px;
        }

        .platform-points > div {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #c7c5cc;
          font-size: 12px;
        }

        .platform-points svg {
          color: var(--amber);
          flex-shrink: 0;
        }

        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: var(--amber-bright) !important;
          font-size: 12px;
          font-weight: 600;
          transition: gap .25s;
        }

        .text-link:hover {
          gap: 19px;
        }

        /* ROLES */
        .roles-section {
          padding-top: 70px;
          padding-bottom: 130px;
          border-top: 1px solid var(--border);
        }

        .centered {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .centered .section-kicker {
          justify-content: center;
        }

        .centered > p {
          margin-left: auto;
          margin-right: auto;
        }

        .roles-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 12px;
        }

        .role-card {
          display: flex;
          flex-direction: column;
          gap: 22px;
          min-height: 160px;
          padding: 19px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: rgba(255,255,255,.022);
          transition: .3s;
        }

        .role-card:hover {
          transform: translateY(-6px);
          border-color: rgba(167,139,250,.35);
          background: rgba(167,139,250,.045);
        }

        .role-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          color: var(--violet);
          background: rgba(167,139,250,.1);
        }

        .role-card > div {
          flex: 1;
        }

        .role-card strong, .role-card small {
          display: block;
        }

        .role-card strong {
          font: 600 13px 'Space Grotesk', sans-serif;
        }

        .role-card small {
          margin-top: 7px;
          color: #898891;
          font-size: 10px;
          line-height: 1.6;
        }

        .role-arrow {
          align-self: flex-end;
          color: #777680;
          transition: .3s;
        }

        .role-card:hover .role-arrow {
          color: var(--violet);
          transform: translate(3px,-3px);
        }

        /* CTA */
        .cta-section {
          padding-bottom: 110px;
        }

        .cta-card {
          position: relative;
          min-height: 390px;
          display: flex;
          align-items: center;
          padding: 65px 75px;
          overflow: hidden;
          border: 1px solid rgba(245,173,50,.19);
          border-radius: 20px;
          background: linear-gradient(115deg, #1b1917, #15141a 65%, #1a1622);
        }

        .cta-glow {
          position: absolute;
          width: 440px;
          height: 440px;
          right: 3%;
          top: -25%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,.19), transparent 68%);
          filter: blur(25px);
        }

        .cta-content {
          position: relative;
          z-index: 2;
          max-width: 550px;
        }

        .cta-content h2 {
          font-size: clamp(39px, 5vw, 57px);
        }

        .cta-content > p {
          max-width: 470px;
          margin-bottom: 25px;
        }

        .cta-decoration {
          position: absolute;
          right: 12%;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(245,173,50,.25);
          filter: drop-shadow(0 0 40px rgba(245,173,50,.2));
          animation: float 6s infinite ease-in-out;
        }

        .cta-watermark {
          position: absolute;
          right: -10px;
          bottom: -35px;
          color: rgba(255,255,255,.025);
          font: 700 120px 'Space Grotesk', sans-serif;
          letter-spacing: -8px;
          pointer-events: none;
        }

        /* FOOTER */
        .footer {
          padding-bottom: 25px;
        }

        .footer-main {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          padding-bottom: 40px;
        }

        .footer-main > p {
          max-width: 250px;
          color: #85848e;
          font-size: 11px;
          line-height: 1.8;
        }

        .footer-login {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--amber-bright) !important;
          font-size: 11px;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding-top: 20px;
          border-top: 1px solid var(--border);
          color: #65646e;
          font-size: 9px;
          letter-spacing: .5px;
        }

        /* SCROLL REVEAL */
        [data-reveal] {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1);
        }

        [data-reveal].is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes hero-enter {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes visual-enter {
          from { opacity: 0; transform: translateX(35px) scale(.96); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 12px #a78bfa; }
          50% { opacity: .5; box-shadow: 0 0 4px #a78bfa; }
        }

        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: .7; }
          50% { transform: scale(1.08); opacity: .2; }
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        @keyframes marquee {
          to { transform: translateX(-50%); }
        }

        /* RESPONSIVE */
        @media (max-width: 1000px) {
          .hero {
            gap: 20px;
            min-height: 650px;
          }

          .hero-title {
            font-size: clamp(49px, 6vw, 66px);
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .platform-section {
            gap: 40px;
          }

          .roles-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 720px) {
          .section-container {
            width: calc(100% - 38px);
          }

          .nav-inner {
            width: calc(100% - 38px);
            min-height: 68px;
          }

          .nav-links {
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            display: none;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: 12px 20px 20px;
            border-bottom: 1px solid var(--border);
            background: rgba(12,13,16,.97);
            backdrop-filter: blur(20px);
          }

          .nav-links.nav-open {
            display: flex;
          }

          .nav-links a {
            padding: 14px 5px;
            border-bottom: 1px solid rgba(255,255,255,.05);
          }

          .nav-links .mobile-login {
            display: flex;
            justify-content: space-between;
            color: var(--amber) !important;
          }

          .nav-cta {
            display: none;
          }

          .menu-toggle {
            display: grid;
            place-items: center;
            width: 39px;
            height: 39px;
            border: 1px solid var(--border);
            border-radius: 9px;
            color: var(--text);
            background: rgba(255,255,255,.04);
          }

          .hero {
            min-height: auto;
            grid-template-columns: 1fr;
            gap: 30px;
            padding-top: 75px;
            padding-bottom: 90px;
          }

          .hero-title {
            font-size: clamp(51px, 12vw, 70px);
            letter-spacing: -2.8px;
          }

          .hero-description {
            font-size: 13px;
          }

          .hero-visual {
            width: 100%;
            max-width: 510px;
            margin: 5px auto 0;
            padding: 35px 8px;
          }

          .dashboard-preview {
            transform: none;
          }

          .dashboard-preview:hover {
            transform: translateY(-4px);
          }

          .tag-top {
            right: -4px;
          }

          .tag-bottom {
            left: -4px;
          }

          .hero-scroll {
            bottom: 20px;
          }

          .features-section {
            padding-top: 85px;
            padding-bottom: 80px;
          }

          .section-heading h2, .platform-content h2,
          .cta-content h2 {
            font-size: clamp(36px, 9vw, 47px);
            letter-spacing: -2px;
          }

          .features-grid {
            gap: 11px;
          }

          .feature-card {
            min-height: 285px;
            padding: 17px 15px;
          }

          .feature-card h3 {
            font-size: 15px;
          }

          .feature-card p {
            font-size: 10px;
          }

          .platform-section {
            grid-template-columns: 1fr;
            gap: 45px;
            padding-top: 30px;
            padding-bottom: 95px;
          }

          .platform-visual {
            min-height: 380px;
          }

          .platform-orbit {
            width: 290px;
            height: 290px;
          }

          .orbit-two {
            width: 220px;
            height: 220px;
          }

          .platform-core {
            width: 165px;
            height: 165px;
          }

          .node-one { top: 30px; }
          .node-three { bottom: 30px; }
          .node-two { right: calc(50% - 175px); }
          .node-four { left: calc(50% - 175px); }

          .platform-content {
            max-width: 550px;
          }

          .roles-section {
            padding-top: 65px;
            padding-bottom: 85px;
          }

          .roles-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .role-card {
            min-height: 145px;
            padding: 15px;
          }

          .cta-section {
            padding-bottom: 75px;
          }

          .cta-card {
            min-height: 380px;
            padding: 42px 25px;
          }

          .cta-decoration {
            right: 5%;
            top: 20%;
            opacity: .5;
          }

          .cta-watermark {
            font-size: 80px;
          }

          .footer-main {
            flex-wrap: wrap;
            align-items: flex-start;
          }

          .footer-main > p {
            order: 3;
            width: 100%;
          }

          .footer-bottom {
            flex-direction: column;
            font-size: 8px;
          }
        }

        @media (max-width: 390px) {
          .hero-title {
            font-size: 47px;
          }

          .hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .secondary-button {
            justify-content: center;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .feature-card {
            min-height: 250px;
          }

          .roles-grid {
            grid-template-columns: 1fr;
          }

          .floating-tag {
            padding: 9px 10px;
          }

          .tag-top {
            right: -2px;
          }

          .tag-bottom {
            left: -2px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }

          [data-reveal] {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}

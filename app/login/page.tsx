
"use client";

import { FormEvent, useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // AUTHENTICATION LOGIC - TIDAK DIUBAH
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Email atau password salah.");
      setLoading(false);
      return;
    }

    const session = await getSession();

    if (session?.user?.role === "admin") {
      router.push("/admin");
    } else if (session?.user?.role === "guru") {
      router.push("/guru");
    } else if (session?.user?.role === "siswa") {
      router.push("/siswa");
    } else if (session?.user?.role === "kurikulum") {
      router.push("/kurikulum");
    } else if (session?.user?.role === "kepala_sekolah") {
      router.push("/kepala-sekolah");
    } else {
      setError("Role pengguna tidak dikenali.");
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      {/* BACKGROUND EFFECTS */}
      <div className="login-grid" />
      <div className="login-glow login-glow-amber" />
      <div className="login-glow login-glow-violet" />

      {/* NAVBAR */}
      <header className="login-navbar">
        <Link href="/" className="login-brand">
          <span className="login-brand-icon">
            <GraduationCap size={22} />
          </span>

          <span className="login-brand-name">
            ASHARUNIKA<span>.</span>
            <small>LEARNING MANAGEMENT SYSTEM</small>
          </span>
        </Link>

        <Link href="/" className="back-home">
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </Link>
      </header>

      {/* MAIN CONTENT */}
      <section className="login-layout">
        {/* LEFT VISUAL PANEL */}
        <div className="login-showcase">
          <div className="showcase-content">
            <div className="showcase-label">
              <span className="showcase-dot" />
              YOUR LEARNING SPACE
            </div>

            <h1>
              Welcome to
              <br />
              your next
              <br />
              <span className="login-gradient">chapter.</span>
            </h1>

            <p className="showcase-description">
              Satu ruang digital untuk belajar, berkembang, dan
              terhubung. Mulai perjalanan pembelajaranmu bersama
              ASHARUNIKA.
            </p>

            <div className="showcase-benefits">
              <div>
                <span className="benefit-icon amber-benefit">
                  <BookOpen size={17} />
                </span>
                <span>
                  <strong>Organized learning</strong>
                  <small>All your learning resources in one place.</small>
                </span>
              </div>

              <div>
                <span className="benefit-icon violet-benefit">
                  <ShieldCheck size={17} />
                </span>
                <span>
                  <strong>Personalized workspace</strong>
                  <small>An experience tailored to your role.</small>
                </span>
              </div>
            </div>
          </div>

          {/* DECORATIVE VISUAL */}
          <div className="showcase-visual">
            <div className="showcase-orbit orbit-outer" />
            <div className="showcase-orbit orbit-inner" />

            <div className="showcase-core">
              <div className="showcase-core-glow" />

              <span className="showcase-core-icon">
                <GraduationCap size={46} />
              </span>

              <strong>ASHARUNIKA</strong>
              <small>LEARNING ECOSYSTEM</small>
            </div>

            <div className="showcase-node showcase-node-one">
              <BookOpen size={19} />
            </div>

            <div className="showcase-node showcase-node-two">
              <Sparkles size={19} />
            </div>

            <div className="showcase-node showcase-node-three">
              <CheckCircle2 size={19} />
            </div>

            <div className="showcase-node showcase-node-four">
              <LockKeyhole size={19} />
            </div>

            <div className="showcase-floating-card">
              <span className="floating-card-icon">
                <Sparkles size={15} />
              </span>
              <span>
                <strong>Keep growing.</strong>
                <small>Your journey starts here.</small>
              </span>
            </div>
          </div>

          <div className="showcase-bottom">
            <span>LEARN</span>
            <i />
            <span>CONNECT</span>
            <i />
            <span>GROW</span>
          </div>
        </div>

        {/* LOGIN FORM PANEL */}
        <div className="login-form-area">
          <div className="login-card">
            <div className="form-top">
              <div className="form-icon">
                <LockKeyhole size={22} />
              </div>

              <div className="form-overline">
                MEMBER ACCESS
              </div>

              <h2>
                Welcome <span>back.</span>
              </h2>

              <p>
                Masuk ke akunmu untuk melanjutkan aktivitas
                pembelajaran.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-field">
                <label htmlFor="email">
                  Email address
                </label>

                <div className="input-wrapper">
                  <Mail size={17} />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan email"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="password">
                  Password
                </label>

                <div className="input-wrapper">
                  <LockKeyhole size={17} />

                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    required
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {error && (
                <div className="login-error">
                  <span className="error-indicator" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="login-submit"
              >
                <span>
                  {loading ? "Memproses..." : "Sign in to ASHARUNIKA"}
                </span>

                {loading ? (
                  <span className="loading-spinner" />
                ) : (
                  <ArrowRight size={18} />
                )}
              </button>
            </form>

            <div className="form-divider">
              <span />
              <small>SECURE ACCESS</small>
              <span />
            </div>

            <div className="secure-note">
              <ShieldCheck size={16} />
              <span>
                Your learning space, securely connected.
              </span>
            </div>

            <div className="login-card-footer">
              <span>ASHARUNIKA LMS</span>
              <span>LEARNING MANAGEMENT SYSTEM</span>
            </div>
          </div>

          <p className="login-footer">
            © {new Date().getFullYear()} ASHARUNIKA LMS. All rights reserved.
          </p>
        </div>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        .login-page {
          --amber: #f5ad32;
          --amber-light: #ffd17d;
          --violet: #a78bfa;
          --text: #f3f1ec;
          --muted: #92919b;

          position: relative;
          isolation: isolate;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          color: var(--text);
          background: #090a0c;
          font-family: 'DM Sans', sans-serif;
        }

        .login-page * {
          box-sizing: border-box;
        }

        .login-page a {
          color: inherit;
          text-decoration: none;
        }

        .login-grid {
          position: absolute;
          z-index: -3;
          inset: 0;
          pointer-events: none;
          opacity: .12;
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to bottom, black, transparent 95%);
        }

        .login-glow {
          position: absolute;
          z-index: -2;
          pointer-events: none;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          filter: blur(130px);
          opacity: .13;
        }

        .login-glow-amber {
          top: 10%;
          left: -250px;
          background: #e99a21;
        }

        .login-glow-violet {
          right: -250px;
          bottom: 0;
          background: #7652dc;
        }

        /* NAVBAR */

        .login-navbar {
          position: relative;
          z-index: 5;
          width: min(1320px, calc(100% - 80px));
          min-height: 84px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,.055);
          animation: login-fade-down .8s ease both;
        }

        .login-brand {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .login-brand-icon {
          width: 41px;
          height: 41px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: #17120b;
          background: linear-gradient(145deg, #ffd17a, #e79b22);
          box-shadow: 0 0 25px rgba(245,173,50,.16);
        }

        .login-brand-name {
          font: 700 17px 'Space Grotesk', sans-serif;
          letter-spacing: .8px;
        }

        .login-brand-name > span {
          color: var(--amber);
        }

        .login-brand-name small {
          display: block;
          margin-top: 2px;
          color: #777780;
          font: 500 8px 'DM Sans', sans-serif;
          letter-spacing: 1.6px;
        }

        .back-home {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #a5a3ad !important;
          font-size: 12px;
          transition: .25s;
        }

        .back-home:hover {
          color: var(--amber-light) !important;
          transform: translateX(-3px);
        }

        /* MAIN LAYOUT */

        .login-layout {
          flex: 1;
          width: min(1190px, calc(100% - 80px));
          margin: 0 auto;
          padding: 55px 0 45px;
          display: grid;
          grid-template-columns: 1fr .82fr;
          align-items: center;
          gap: 80px;
        }

        /* SHOWCASE */

        .login-showcase {
          position: relative;
          min-height: 570px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          animation: login-enter-left .9s ease both;
        }

        .showcase-content {
          position: relative;
          z-index: 2;
        }

        .showcase-label {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--amber);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .showcase-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--violet);
          box-shadow: 0 0 12px var(--violet);
          animation: login-pulse 2s infinite;
        }

        .showcase-content h1 {
          margin: 28px 0 19px;
          font: 600 clamp(53px, 6vw, 75px)/1.08 'Space Grotesk', sans-serif;
          letter-spacing: -3.8px;
        }

        .login-gradient {
          background: linear-gradient(105deg, #ffcf7c 5%, #f4a72e 48%, #b18afa 100%);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .showcase-description {
          max-width: 450px;
          color: #a2a1aa;
          font-size: 13px;
          line-height: 1.9;
        }

        .showcase-benefits {
          display: grid;
          gap: 19px;
          margin-top: 35px;
        }

        .showcase-benefits > div {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .benefit-icon {
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
        }

        .amber-benefit {
          color: var(--amber);
          background: rgba(245,173,50,.1);
          border: 1px solid rgba(245,173,50,.13);
        }

        .violet-benefit {
          color: var(--violet);
          background: rgba(167,139,250,.1);
          border: 1px solid rgba(167,139,250,.15);
        }

        .showcase-benefits strong,
        .showcase-benefits small {
          display: block;
        }

        .showcase-benefits strong {
          font-size: 11px;
          font-weight: 600;
        }

        .showcase-benefits small {
          margin-top: 4px;
          color: #85848e;
          font-size: 10px;
        }

        /* ORBIT VISUAL */

        .showcase-visual {
          position: absolute;
          right: -35px;
          bottom: -25px;
          width: 290px;
          height: 250px;
          opacity: .85;
          pointer-events: none;
        }

        .showcase-orbit {
          position: absolute;
          top: 50%;
          left: 50%;
          border: 1px solid rgba(245,173,50,.13);
          border-radius: 50%;
          transform: translate(-50%,-50%);
        }

        .orbit-outer {
          width: 235px;
          height: 235px;
        }

        .orbit-inner {
          width: 170px;
          height: 170px;
          border-color: rgba(167,139,250,.2);
          border-style: dashed;
          animation: login-rotate 35s linear infinite;
        }

        .showcase-core {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 125px;
          height: 125px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          border: 1px solid rgba(245,173,50,.24);
          border-radius: 50%;
          background: radial-gradient(circle, #29231a, #151519 70%);
          box-shadow: 0 0 55px rgba(245,173,50,.1);
          transform: translate(-50%,-50%);
        }

        .showcase-core-glow {
          position: absolute;
          inset: -9px;
          border: 1px solid rgba(167,139,250,.15);
          border-radius: 50%;
          animation: login-ring 4s infinite;
        }

        .showcase-core-icon {
          color: var(--amber);
        }

        .showcase-core strong {
          font: 700 12px 'Space Grotesk', sans-serif;
          letter-spacing: 1.5px;
        }

        .showcase-core small {
          color: #898791;
          font-size: 6px;
          letter-spacing: 1px;
        }

        .showcase-node {
          position: absolute;
          z-index: 2;
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 10px;
          color: var(--amber);
          background: rgba(25,25,30,.9);
          box-shadow: 0 10px 30px rgba(0,0,0,.3);
          backdrop-filter: blur(10px);
        }

        .showcase-node-one {
          top: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .showcase-node-two {
          top: 50%;
          right: 0;
          color: var(--violet);
        }

        .showcase-node-three {
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          color: var(--violet);
        }

        .showcase-node-four {
          top: 50%;
          left: 0;
        }

        .showcase-floating-card {
          position: absolute;
          z-index: 3;
          top: 16px;
          right: -35px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 12px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 10px;
          background: rgba(28,28,34,.88);
          backdrop-filter: blur(15px);
          animation: login-float 5s ease-in-out infinite;
        }

        .floating-card-icon {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          border-radius: 8px;
          color: var(--amber);
          background: rgba(245,173,50,.1);
        }

        .showcase-floating-card strong,
        .showcase-floating-card small {
          display: block;
        }

        .showcase-floating-card strong {
          font-size: 9px;
        }

        .showcase-floating-card small {
          margin-top: 3px;
          color: #85848e;
          font-size: 8px;
        }

        .showcase-bottom {
          position: absolute;
          bottom: -20px;
          left: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          color: #66656f;
          font-size: 8px;
          letter-spacing: 2px;
        }

        .showcase-bottom i {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--amber);
        }

        /* LOGIN CARD */

        .login-form-area {
          width: 100%;
          max-width: 430px;
          justify-self: end;
          animation: login-enter-right 1s .12s ease both;
        }

        .login-card {
          position: relative;
          padding: 36px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.105);
          border-radius: 19px;
          background: linear-gradient(145deg, rgba(28,29,34,.86), rgba(15,16,19,.91));
          box-shadow: 0 35px 100px rgba(0,0,0,.38);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
        }

        .login-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 15%;
          right: 15%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(245,173,50,.65), transparent);
        }

        .form-top {
          margin-bottom: 30px;
        }

        .form-icon {
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          margin-bottom: 22px;
          border: 1px solid rgba(245,173,50,.2);
          border-radius: 13px;
          color: var(--amber);
          background: rgba(245,173,50,.09);
          box-shadow: 0 0 30px rgba(245,173,50,.06);
        }

        .form-overline {
          color: var(--violet);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .form-top h2 {
          margin: 10px 0 8px;
          font: 600 33px 'Space Grotesk', sans-serif;
          letter-spacing: -1.5px;
        }

        .form-top h2 span {
          color: var(--amber);
        }

        .form-top p {
          margin: 0;
          color: #92919b;
          font-size: 11px;
          line-height: 1.8;
        }

        .login-form {
          display: grid;
          gap: 20px;
        }

        .form-field label {
          display: block;
          margin-bottom: 9px;
          color: #c4c2cb;
          font-size: 11px;
          font-weight: 600;
        }

        .input-wrapper {
          min-height: 49px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 14px;
          border: 1px solid #303037;
          border-radius: 10px;
          color: #85848e;
          background: rgba(9,10,12,.55);
          transition: border-color .25s, box-shadow .25s, background .25s;
        }

        .input-wrapper:focus-within {
          border-color: rgba(245,173,50,.7);
          background: rgba(245,173,50,.035);
          box-shadow: 0 0 0 3px rgba(245,173,50,.07);
          color: var(--amber);
        }

        .input-wrapper input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          color: var(--text);
          background: transparent;
          font-family: inherit;
          font-size: 12px;
        }

        .input-wrapper input::placeholder {
          color: #66656f;
        }

        .input-wrapper input:-webkit-autofill,
        .input-wrapper input:-webkit-autofill:hover,
        .input-wrapper input:-webkit-autofill:focus {
          -webkit-text-fill-color: #f3f1ec;
          -webkit-box-shadow: 0 0 0 1000px #151519 inset;
          transition: background-color 5000s ease-in-out 0s;
        }

        .login-submit {
          min-height: 49px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-top: 3px;
          padding: 0 17px;
          border: 0;
          border-radius: 10px;
          color: #17120b;
          background: linear-gradient(105deg, #ffd17d, #efa52c);
          box-shadow: 0 8px 30px rgba(245,173,50,.12);
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: transform .25s, box-shadow .25s, filter .25s;
        }

        .login-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(245,173,50,.25);
          filter: brightness(1.06);
        }

        .login-submit:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-submit:disabled {
          cursor: not-allowed;
          opacity: .6;
        }

        .loading-spinner {
          width: 17px;
          height: 17px;
          border: 2px solid rgba(23,18,11,.25);
          border-top-color: #17120b;
          border-radius: 50%;
          animation: login-rotate .8s linear infinite;
        }

        .login-error {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 12px;
          border: 1px solid rgba(248,113,113,.2);
          border-radius: 9px;
          color: #fca5a5;
          background: rgba(239,68,68,.08);
          font-size: 11px;
        }

        .error-indicator {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #f87171;
          box-shadow: 0 0 9px rgba(248,113,113,.6);
        }

        .form-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 26px 0 19px;
        }

        .form-divider span {
          height: 1px;
          flex: 1;
          background: rgba(255,255,255,.08);
        }

        .form-divider small {
          color: #777680;
          font-size: 8px;
          letter-spacing: 1.5px;
        }

        .secure-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          color: #898891;
          font-size: 10px;
        }

        .secure-note svg {
          color: var(--violet);
        }

        .login-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 28px;
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,.065);
          color: #6d6c76;
          font-size: 8px;
          letter-spacing: .8px;
        }

        .login-card-footer span:first-child {
          color: var(--amber);
          font-weight: 700;
        }

        .login-footer {
          margin-top: 19px;
          text-align: center;
          color: #65646e;
          font-size: 9px;
        }

        /* ANIMATIONS */

        @keyframes login-enter-left {
          from { opacity: 0; transform: translateX(-25px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes login-enter-right {
          from { opacity: 0; transform: translateX(25px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes login-fade-down {
          from { opacity: 0; transform: translateY(-15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes login-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes login-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 12px var(--violet); }
          50% { opacity: .5; box-shadow: 0 0 4px var(--violet); }
        }

        @keyframes login-ring {
          0%, 100% { transform: scale(1); opacity: .7; }
          50% { transform: scale(1.08); opacity: .2; }
        }

        @keyframes login-rotate {
          to { transform: rotate(360deg); }
        }

        /* RESPONSIVE */

        @media (min-width: 1450px) {
          .login-layout {
            gap: 120px;
          }
        }

        @media (max-width: 1000px) {
          .login-layout {
            gap: 35px;
            grid-template-columns: 1fr .9fr;
          }

          .showcase-content h1 {
            font-size: 57px;
          }

          .showcase-visual {
            right: -10px;
            opacity: .55;
          }

          .login-card {
            padding: 28px;
          }
        }

        @media (max-width: 760px) {
          .login-navbar {
            width: calc(100% - 38px);
            min-height: 70px;
          }

          .login-layout {
            width: calc(100% - 38px);
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 45px 0 35px;
          }

          .login-showcase {
            min-height: auto;
          }

          .showcase-content h1 {
            font-size: clamp(47px, 10vw, 64px);
            letter-spacing: -2.8px;
          }

          .showcase-description {
            max-width: 500px;
          }

          .showcase-benefits {
            margin-top: 25px;
          }

          .showcase-visual {
            display: none;
          }

          .showcase-bottom {
            display: none;
          }

          .login-form-area {
            max-width: 500px;
            justify-self: center;
          }

          .login-card {
            padding: 30px;
          }
        }

        @media (max-width: 420px) {
          .login-brand-name {
            font-size: 15px;
          }

          .login-brand-name small {
            font-size: 7px;
          }

          .back-home {
            font-size: 10px;
          }

          .showcase-content h1 {
            font-size: 48px;
          }

          .login-card {
            padding: 24px 20px;
          }

          .form-top h2 {
            font-size: 29px;
          }

          .login-card-footer {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .login-page *,
          .login-page *::before,
          .login-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}

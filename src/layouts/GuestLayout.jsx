// ╔══════════════════════════════════════════════════════════════╗
// ║          GUEST LAYOUT — KOMPONEN 1 (NAVBAR) + 6 (FOOTER)    ║
// ║  Berisi: Navbar/Header  →  NILAI: 20 POIN                   ║
// ║          Footer         →  NILAI: 10 POIN                   ║
// ╚══════════════════════════════════════════════════════════════╝

import { Outlet, Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

// ─── DATA PARTNER (FOOTER — POIN 6) ──────────────────────────
const partners = [
  { name: "GoFood",     emoji: "🍔", color: "#e8293f" },
  { name: "GrabFood",   emoji: "🛵", color: "#00b14f" },
  { name: "ShopeeFood", emoji: "🛍️", color: "#f93", color2: "#f63" },
  { name: "Tokopedia",  emoji: "🟢", color: "#03ac0e" },
  { name: "BCA",        emoji: "🏦", color: "#005ea6" },
  { name: "OVO",        emoji: "💜", color: "#4c3494" },
];

export default function GuestLayout() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeLink, setActiveLink] = useState("hero");
  const location = useLocation();

  useEffect(() => {
    // ── Google Fonts ──
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // ── Scroll listener ──
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      // Highlight active nav
      const sections = ["hero", "about", "products", "testimonials", "footer"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveLink(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setActiveLink(id);
  };

  const navLinks = [
    { label: "Beranda",  id: "hero" },
    { label: "Tentang",  id: "about" },
    { label: "Menu",     id: "products" },
    { label: "Ulasan",   id: "testimonials" },
    { label: "Kontak",   id: "footer" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#1a1a1a", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* ─────────── GLOBAL STYLES ─────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; background: #f0f0f0; }
        ::-webkit-scrollbar-thumb { background: #22c5a7; border-radius: 3px; }

        /* ─── TOPBAR ─── */
        .topbar {
          background: #111;
          padding: 8px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11.5px;
          color: #888;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: .4px;
        }
        .topbar a {
          color: #888; text-decoration: none; margin-left: 18px;
          transition: color .2s;
        }
        .topbar a:hover { color: #22c5a7; }
        .topbar-marquee {
          overflow: hidden; flex: 1; max-width: 300px; margin: 0 24px;
        }
        .topbar-marquee-inner {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 18s linear infinite;
          color: #22c5a7;
          font-size: 11px;
        }
        @keyframes marquee {
          0%   { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        /* ─── NAVBAR (KOMPONEN 1 — 20 POIN) ─── */
        .navbar {
          position: sticky; top: 0; z-index: 9999;
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(0,0,0,0.07);
          padding: 0 48px;
          display: flex; align-items: center; justify-content: space-between;
          height: 68px;
          transition: box-shadow .3s, height .3s;
        }
        .navbar.scrolled {
          box-shadow: 0 4px 32px rgba(0,0,0,0.10);
          height: 62px;
        }
        /* Logo */
        .nav-logo {
          display: flex; align-items: center; gap: 11px;
          text-decoration: none; cursor: pointer;
        }
        .nav-logo-icon {
          width: 42px; height: 42px;
          background: linear-gradient(135deg, #22c5a7, #0fa896);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px;
          box-shadow: 0 4px 14px rgba(34,197,167,0.35);
          transition: transform .25s, box-shadow .25s;
        }
        .nav-logo:hover .nav-logo-icon {
          transform: rotate(-8deg) scale(1.08);
          box-shadow: 0 6px 20px rgba(34,197,167,0.5);
        }
        .nav-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 24px; font-weight: 800;
          color: #111; letter-spacing: -0.5px;
        }
        .nav-logo-dot { color: #22c5a7; }
        /* Menu */
        .nav-menu {
          display: flex; align-items: center; gap: 4px;
          list-style: none;
        }
        .nav-menu li a {
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 500;
          color: #555; text-decoration: none;
          padding: 6px 14px; border-radius: 8px;
          transition: color .2s, background .2s;
          cursor: pointer; display: block;
          letter-spacing: .2px;
          position: relative;
        }
        .nav-menu li a::after {
          content: '';
          position: absolute; bottom: -2px; left: 50%; right: 50%;
          height: 2px; background: #22c5a7; border-radius: 2px;
          transition: left .25s, right .25s;
        }
        .nav-menu li a:hover::after,
        .nav-menu li a.active::after { left: 14px; right: 14px; }
        .nav-menu li a:hover, .nav-menu li a.active { color: #111; background: rgba(34,197,167,0.08); }
        /* Auth Buttons */
        .nav-actions { display: flex; gap: 10px; align-items: center; }
        .btn-login {
          padding: 8px 20px; border: 1.5px solid #22c5a7;
          border-radius: 8px; color: #22c5a7;
          background: transparent;
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
          cursor: pointer; text-decoration: none;
          transition: all .22s; letter-spacing: .3px;
        }
        .btn-login:hover { background: #22c5a7; color: #fff; transform: translateY(-1px); box-shadow: 0 4px 14px rgba(34,197,167,.35); }
        .btn-register {
          padding: 8px 20px; border: none;
          border-radius: 8px; color: #fff;
          background: linear-gradient(135deg, #22c5a7, #0fa896);
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
          cursor: pointer; text-decoration: none;
          transition: all .22s; letter-spacing: .3px;
          box-shadow: 0 3px 12px rgba(34,197,167,.3);
        }
        .btn-register:hover { opacity: .9; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(34,197,167,.45); }

        /* ─── FOOTER (KOMPONEN 6 — 10 POIN) ─── */
        .footer { background: #0f0f0f; color: #aaa; padding: 70px 48px 0; }
        .footer-grid {
          display: grid; grid-template-columns: 2.2fr 1fr 1fr 1.2fr;
          gap: 48px; max-width: 1200px; margin: 0 auto;
          padding-bottom: 50px; border-bottom: 1px solid #1e1e1e;
        }
        .footer-logo-row { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .footer-logo-icon { width: 36px; height: 36px; background: linear-gradient(135deg, #22c5a7,#0fa896); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
        .footer-logo-text { font-family: 'Syne', sans-serif; font-size: 21px; font-weight: 800; color: #fff; }
        .footer-desc { font-size: 13px; color: #555; line-height: 1.85; margin-bottom: 22px; max-width: 280px; }
        .footer-contact-item { display: flex; align-items: flex-start; gap: 10px; font-size: 13px; color: #666; margin-bottom: 10px; line-height: 1.5; }
        .footer-contact-item span:first-child { flex-shrink: 0; }
        .footer-heading { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #fff; margin-bottom: 20px; }
        .footer-links { list-style: none; display: flex; flex-direction: column; gap: 11px; }
        .footer-links li a { font-size: 13px; color: #555; text-decoration: none; transition: color .2s, padding-left .2s; display: inline-block; }
        .footer-links li a:hover { color: #22c5a7; padding-left: 5px; }
        .social-row { display: flex; gap: 9px; flex-wrap: wrap; margin-bottom: 24px; }
        .social-btn {
          width: 38px; height: 38px; border-radius: 10px;
          background: #1a1a1a; border: 1px solid #252525;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; cursor: pointer;
          transition: background .2s, transform .2s;
        }
        .social-btn:hover { background: #22c5a7; border-color: #22c5a7; transform: translateY(-3px); }
        .footer-app-btn {
          display: flex; align-items: center; gap: 10px;
          background: #1a1a1a; border: 1px solid #252525;
          border-radius: 10px; padding: 10px 14px;
          color: #aaa; font-size: 12px;
          cursor: pointer; text-align: left; width: 100%;
          margin-bottom: 8px; transition: border-color .2s;
          font-family: 'DM Sans', sans-serif;
        }
        .footer-app-btn:hover { border-color: #22c5a7; color: #fff; }
        /* Partners strip */
        .partners-section { max-width: 1200px; margin: 38px auto 0; text-align: center; }
        .partners-label { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #333; margin-bottom: 20px; }
        .partners-row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; padding-bottom: 34px; }
        .partner-chip {
          display: flex; align-items: center; gap: 8px;
          background: #161616; border: 1px solid #222;
          border-radius: 10px; padding: 10px 18px;
          font-size: 12px; color: #555;
          transition: border-color .2s, transform .2s;
          cursor: default;
          font-family: 'DM Sans', sans-serif;
        }
        .partner-chip:hover { border-color: #22c5a7; color: #ccc; transform: translateY(-2px); }
        .footer-bottom {
          max-width: 1200px; margin: 0 auto;
          padding: 20px 0 28px;
          display: flex; justify-content: space-between; align-items: center;
          font-size: 12px; color: #333; border-top: 1px solid #191919;
        }
        .footer-bottom a { color: #22c5a7; text-decoration: none; }

        /* ─── SHARED HELPERS ─── */
        .teal { color: #22c5a7; }
        .btn-cta-outline {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 28px;
          border: 1.5px solid #22c5a7; border-radius: 10px;
          color: #22c5a7; background: transparent;
          font-family: 'DM Sans', sans-serif; font-size: 13.5px; font-weight: 500;
          cursor: pointer; text-decoration: none;
          transition: all .22s;
        }
        .btn-cta-outline:hover { background: #22c5a7; color: #fff; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(34,197,167,.3); }
      `}</style>

      {/* ══════════════════════════════════════════════════
          TOPBAR
      ══════════════════════════════════════════════════ */}
      <div className="topbar">
        <span>📞 +62 21 8888 9999 &nbsp;|&nbsp; 📧 hello@sedap.id</span>
        <div className="topbar-marquee">
          <span className="topbar-marquee-inner">
            🎉 Gratis ongkir untuk pesanan pertama! Daftar sekarang dan nikmati kemudahan pesan makanan lezat di Sedap! 🍽️
          </span>
        </div>
        <div>
          <a href="/login">My Account</a>
          <a href="/login">Masuk</a>
          <a href="/registrasi">Daftar</a>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          ⭐ KOMPONEN 1: NAVBAR / HEADER — 20 POIN
          ─ Logo Sedap
          ─ Menu navigasi (5 item)
          ─ Tombol Login & Register → /login & /registrasi
      ══════════════════════════════════════════════════ */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

        {/* LOGO SEDAP */}
        <a href="/guest" className="nav-logo">
          <div className="nav-logo-icon">🍽️</div>
          <span className="nav-logo-text">
            Sedap<span className="nav-logo-dot">.</span>
          </span>
        </a>

        {/* DAFTAR MENU NAVIGASI */}
        <ul className="nav-menu">
          {navLinks.map((m) => (
            <li key={m.label}>
              <a
                className={activeLink === m.id ? "active" : ""}
                onClick={(e) => { e.preventDefault(); scrollTo(m.id); }}
                href="#"
              >
                {m.label}
              </a>
            </li>
          ))}
        </ul>

        {/* TOMBOL LOGIN & REGISTER */}
        <div className="nav-actions">
          <a href="/login"      className="btn-login">Masuk</a>
          <a href="/registrasi" className="btn-register">Daftar Gratis</a>
        </div>
      </nav>

      {/* ── OUTLET (LandingPage masuk di sini) ── */}
      <main style={{ flexGrow: 1 }}>
        <Outlet />
      </main>

      {/* ══════════════════════════════════════════════════
          ⭐ KOMPONEN 6: FOOTER — 10 POIN
          ─ Informasi kontak (alamat, email, telepon)
          ─ Tautan sosial media
          ─ Logo/gambar partner
      ══════════════════════════════════════════════════ */}
      <footer id="footer" className="footer">
        <div className="footer-grid">

          {/* ── BRAND + KONTAK ── */}
          <div>
            <div className="footer-logo-row">
              <div className="footer-logo-icon">🍽️</div>
              <span className="footer-logo-text">Sedap.</span>
            </div>
            <p className="footer-desc">
              Platform pesan antar makanan terpercaya di Indonesia. Cita rasa terbaik, langsung ke pintu Anda — cepat, segar, dan selalu memuaskan.
            </p>
            {/* INFORMASI KONTAK */}
            <div>
              <div className="footer-contact-item">
                <span>📍</span>
                <span>Jl. Kuliner No. 88, Jakarta Selatan 12345</span>
              </div>
              <div className="footer-contact-item">
                <span>📧</span>
                <span>hello@sedap.id</span>
              </div>
              <div className="footer-contact-item">
                <span>📞</span>
                <span>+62 21 8888 9999</span>
              </div>
              <div className="footer-contact-item">
                <span>🕐</span>
                <span>Senin–Minggu, 07.00–22.00 WIB</span>
              </div>
            </div>
          </div>

          {/* ── NAVIGASI ── */}
          <div>
            <p className="footer-heading">Navigasi</p>
            <ul className="footer-links">
              {["Beranda", "Tentang Kami", "Menu", "Promo", "Blog"].map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* ── BANTUAN ── */}
          <div>
            <p className="footer-heading">Bantuan</p>
            <ul className="footer-links">
              {["FAQ", "Cara Pesan", "Lacak Pesanan", "Kebijakan Privasi", "Syarat & Ketentuan"].map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* ── SOSIAL MEDIA + APP ── */}
          <div>
            <p className="footer-heading">Ikuti Kami</p>
            {/* TAUTAN SOSIAL MEDIA */}
            <div className="social-row">
              {[
                { icon: "📘", name: "Facebook" },
                { icon: "📸", name: "Instagram" },
                { icon: "🐦", name: "Twitter/X" },
                { icon: "🎵", name: "TikTok" },
                { icon: "▶️", name: "YouTube" },
              ].map((s) => (
                <button key={s.name} className="social-btn" title={s.name}>{s.icon}</button>
              ))}
            </div>
            <p className="footer-heading" style={{ marginBottom: "12px" }}>Download App</p>
            {[{ icon: "🍎", label: "App Store", sub: "iOS 12.0+" }, { icon: "🤖", label: "Google Play", sub: "Android 7+" }].map((a) => (
              <button key={a.label} className="footer-app-btn">
                <span style={{ fontSize: "20px" }}>{a.icon}</span>
                <span>
                  <span style={{ display: "block", fontWeight: 600, color: "#ccc", fontSize: "12px" }}>{a.label}</span>
                  <span style={{ fontSize: "10px", color: "#444" }}>{a.sub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── LOGO PARTNER ── */}
        <div className="partners-section">
          <p className="partners-label">Partner & Metode Pembayaran</p>
          <div className="partners-row">
            {partners.map((p) => (
              <div key={p.name} className="partner-chip">
                <span>{p.emoji}</span>
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="footer-bottom">
          <span>© 2025 <a href="#">Sedap.</a> Seluruh hak dilindungi.</span>
          <span>Dibuat dengan ❤️ di Indonesia</span>
        </div>
      </footer>
    </div>
  );
}
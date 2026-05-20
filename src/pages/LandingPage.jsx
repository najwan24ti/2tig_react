import { useState } from "react";
import products from "../products.json";
import testimonials from "../testimonials.json";

const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

const StarRating = ({ rating }) => (
  <div style={{ display: "flex", gap: "2px" }}>
    {[1, 2, 3, 4, 5].map((s) => (
      <span key={s} style={{ color: s <= rating ? "#3db8a5" : "#ddd", fontSize: "14px" }}>★</span>
    ))}
  </div>
);

export default function LandingPage() {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("semua");

  const categories = ["semua", ...new Set(products.map((p) => p.category?.toLowerCase()))];
  const filtered =
    activeTab === "semua"
      ? products
      : products.filter((p) => p.category?.toLowerCase() === activeTab);

  return (
    <>
      <style>{`
        .prod-card { background: #fff; border: 1px solid #eee; overflow: hidden; transition: box-shadow .25s, transform .25s; cursor: pointer; position: relative; }
        .prod-card:hover { box-shadow: 0 8px 30px rgba(0,0,0,0.12); transform: translateY(-4px); }
        .prod-card:hover .prod-overlay { opacity: 1; }
        .prod-card:hover .prod-img { transform: scale(1.06); }
        .prod-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.38); display: flex; align-items: center; justify-content: center; gap: 10px; opacity: 0; transition: opacity .25s; z-index: 2; }
        .prod-overlay-btn { background: #3db8a5; color: #fff; border: none; padding: 10px 24px; font-family: 'Oswald', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; }
        .prod-img { width: 100%; height: 100%; object-fit: cover; transition: transform .35s; display: block; }
        .tab-btn { background: transparent; border: 1px solid #ddd; color: #777; padding: 7px 20px; font-family: 'Oswald', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; transition: all .2s; }
        .tab-btn:hover, .tab-btn.active { background: #3db8a5; border-color: #3db8a5; color: #fff; }
        .testi-card { background: #fff; border: 1px solid #eee; padding: 28px; transition: box-shadow .2s; }
        .testi-card:hover { box-shadow: 0 6px 24px rgba(0,0,0,0.08); }
        .feat-card { background: #f9f9f9; border-left: 3px solid #3db8a5; padding: 22px 18px; transition: background .2s; }
        .feat-card:hover { background: #f0faf8; }
        .promo-card { overflow: hidden; position: relative; cursor: pointer; }
        .promo-card:hover .promo-img { transform: scale(1.05); }
        .promo-img { width: 100%; height: 220px; object-fit: cover; transition: transform .4s; filter: brightness(.5); display: block; }
        .section-tag { font-family: 'Open Sans', sans-serif; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #3db8a5; margin-bottom: 8px; }
        .section-title { font-family: 'Oswald', sans-serif; font-size: clamp(26px,3.5vw,38px); font-weight: 700; color: #222; text-transform: uppercase; margin-bottom: 12px; line-height: 1.2; }
        .section-title span { color: #3db8a5; }
        .teal-line { width: 40px; height: 3px; background: #3db8a5; margin-bottom: 22px; border-radius: 2px; }
      `}</style>

      {/* ── HERO ── */}
      <section id="hero" style={{ position: "relative", height: "92vh", minHeight: "560px", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1800&q=85" alt="hero"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.42)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(20,20,20,0.9) 40%, rgba(0,0,0,0.15))" }} />

        <div style={{ position: "relative", zIndex: 2, padding: "0 80px", maxWidth: "660px" }}>
          <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#3db8a5", marginBottom: "14px" }}>✦ Pesan Makanan Terbaik</p>
          <h1 style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(42px,6vw,78px)", fontWeight: "700", lineHeight: "1.05", color: "#fff", textTransform: "uppercase", marginBottom: "20px" }}>
            <span>CITA RASA</span><br />
            <span style={{ color: "#3db8a5" }}>AUTENTIK</span><br />
            <span style={{ fontWeight: "300" }}>DI UJUNG JARI</span>
          </h1>
          <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "15px", color: "#bbb", lineHeight: "1.8", marginBottom: "36px", maxWidth: "460px" }}>
            Sedap menghadirkan ratusan pilihan makanan lezat dari restoran terbaik langsung ke pintu Anda. Cepat, segar, dan selalu memuaskan.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              style={{ padding: "14px 36px", background: "#3db8a5", color: "#fff", border: "none", fontFamily: "'Oswald', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer" }}>
              Lihat Menu
            </button>
            <a href="/registrasi" style={{ textDecoration: "none" }}>
              <button style={{ padding: "14px 36px", background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.4)", fontFamily: "'Oswald', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer" }}>
                Mulai Pesan →
              </button>
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(61,184,165,0.93)", display: "flex" }}>
          {[{ num: "200+", label: "Menu Tersedia" }, { num: "50K+", label: "Pelanggan Puas" }, { num: "4.9★", label: "Rating" }, { num: "30 Min", label: "Estimasi Antar" }].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: "16px 20px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.2)" : "none" }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "22px", fontWeight: "700", color: "#fff" }}>{s.num}</div>
              <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.85)", letterSpacing: "1px", textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROMO CARDS (3 kotak) ── */}
      <section style={{ background: "#f5f5f5", padding: "46px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "18px" }}>
          {[
            { img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80", label: "Makanan Khas", title: "RENDANG SPESIAL", sub: "Masakan Minang terbaik" },
            { img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80", label: "Promo Hari Ini", title: "DISKON 30%", sub: "Nasi Goreng & Mie" },
            { img: "https://images.unsplash.com/photo-1546069901-5ec6a79120b0?w=600&q=80", label: "Pilihan Sehat", title: "MENU SEHAT", sub: "Gizi seimbang tiap hari" },
          ].map((b, i) => (
            <div key={i} className="promo-card">
              <img src={b.img} alt={b.title} className="promo-img" />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px", background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)" }}>
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#3db8a5", marginBottom: "4px" }}>{b.label}</p>
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: "18px", fontWeight: "700", color: "#fff", letterSpacing: "1px" }}>{b.title}</h3>
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "12px", color: "#ccc" }}>{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ background: "#fff", padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "70px", alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="Dapur Sedap"
              style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", bottom: "-20px", right: "-20px", background: "#3db8a5", color: "#fff", padding: "22px", textAlign: "center", minWidth: "96px" }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "26px", fontWeight: "700" }}>2019</div>
              <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>Berdiri Sejak</div>
            </div>
          </div>
          <div style={{ paddingLeft: "16px" }}>
            <p className="section-tag">Tentang Kami</p>
            <div className="teal-line" />
            <h2 className="section-title">KAMI PERCAYA<br /><span>MAKANAN</span> ADALAH<br />BAHASA CINTA</h2>
            <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "14px", color: "#666", lineHeight: "1.9", marginBottom: "18px" }}>
              Sedap lahir dari semangat untuk mendekatkan masyarakat Indonesia dengan cita rasa terbaik. Kami bekerja sama dengan ratusan mitra restoran lokal yang terpercaya.
            </p>
            <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "14px", color: "#666", lineHeight: "1.9", marginBottom: "30px" }}>
              Dengan teknologi terkini, Sedap menjamin pengiriman tepat waktu, makanan tetap segar, dan pengalaman pesan-antar yang menyenangkan setiap saat.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {[{ icon: "⚡", title: "Pengiriman Cepat", desc: "Sampai dalam 30 menit" }, { icon: "🛡️", title: "Terjamin Segar", desc: "Standar kebersihan ketat" }, { icon: "💰", title: "Harga Terjangkau", desc: "Promo harian tersedia" }, { icon: "📍", title: "Jangkauan Luas", desc: "Tersedia di 20+ kota" }].map((f) => (
                <div key={f.title} className="feat-card">
                  <div style={{ fontSize: "20px", marginBottom: "8px" }}>{f.icon}</div>
                  <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "12px", fontWeight: "600", color: "#222", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>{f.title}</div>
                  <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "12px", color: "#888" }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUK UNGGULAN ── */}
      <section id="products" style={{ background: "#f8f8f8", padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <p className="section-tag">Menu Pilihan</p>
            <div className="teal-line" style={{ margin: "0 auto 16px" }} />
            <h2 className="section-title">PRODUK <span>UNGGULAN</span> KAMI</h2>
            <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "14px", color: "#777", maxWidth: "460px", margin: "0 auto" }}>
              Dipilih dari dapur terbaik mitra kami — segar, lezat, siap diantar.
            </p>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "32px", flexWrap: "wrap" }}>
            {categories.map((c) => (
              <button key={c} className={`tab-btn ${activeTab === c ? "active" : ""}`} onClick={() => setActiveTab(c)}>{c}</button>
            ))}
          </div>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "18px" }}>
            {filtered.map((p) => (
              <div key={p.id} className="prod-card" onMouseEnter={() => setHoveredProduct(p.id)} onMouseLeave={() => setHoveredProduct(null)}>
                <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                  <img src={p.image} alt={p.name} className="prod-img" />
                  {p.badge && (
                    <span style={{ position: "absolute", top: "10px", left: "10px", background: "#3db8a5", color: "#fff", fontSize: "10px", fontWeight: "700", fontFamily: "'Oswald', sans-serif", padding: "3px 10px", letterSpacing: "1px", textTransform: "uppercase", zIndex: 3 }}>{p.badge}</span>
                  )}
                  <div className="prod-overlay">
                    <button className="prod-overlay-btn">+ Pesan</button>
                  </div>
                </div>
                <div style={{ padding: "15px 16px 17px" }}>
                  <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#3db8a5", marginBottom: "4px" }}>{p.category}</p>
                  <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: "16px", fontWeight: "600", color: "#222", marginBottom: "10px" }}>{p.name}</h3>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: "17px", fontWeight: "700", color: "#3db8a5" }}>{formatRupiah(p.price)}</span>
                    <button
                      style={{ background: "transparent", border: "1px solid #3db8a5", color: "#3db8a5", padding: "5px 12px", fontSize: "11px", fontFamily: "'Oswald', sans-serif", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", transition: "all .2s" }}
                      onMouseOver={(e) => { e.target.style.background = "#3db8a5"; e.target.style.color = "#fff"; }}
                      onMouseOut={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#3db8a5"; }}
                    >Pesan</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a href="/registrasi" style={{ textDecoration: "none" }}>
              <button style={{ padding: "12px 38px", background: "#1a1a1a", color: "#fff", border: "none", fontFamily: "'Oswald', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", transition: "background .2s" }}
                onMouseOver={(e) => e.target.style.background = "#3db8a5"}
                onMouseOut={(e) => e.target.style.background = "#1a1a1a"}
              >Lihat Semua Menu →</button>
            </a>
          </div>
        </div>
      </section>

      {/* ── BANNER CTA ── */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80" alt="cta"
          style={{ width: "100%", height: "260px", objectFit: "cover", filter: "brightness(.32)", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "18px", textAlign: "center" }}>
          <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#3db8a5" }}>Penawaran Spesial</p>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(24px,4vw,42px)", fontWeight: "700", color: "#fff", textTransform: "uppercase", letterSpacing: "2px" }}>GRATIS ONGKIR UNTUK PESANAN PERTAMA</h2>
          <a href="/registrasi" style={{ textDecoration: "none" }}>
            <button style={{ padding: "12px 34px", background: "#3db8a5", color: "#fff", border: "none", fontFamily: "'Oswald', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer" }}>Daftar Sekarang</button>
          </a>
        </div>
      </section>

      {/* ── TESTIMONI ── */}
      <section id="testimonials" style={{ background: "#fff", padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "46px" }}>
            <p className="section-tag">Ulasan Pelanggan</p>
            <div className="teal-line" style={{ margin: "0 auto 16px" }} />
            <h2 className="section-title">APA KATA <span>MEREKA</span>?</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "18px" }}>
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="testi-card">
                <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "48px", color: "#3db8a5", lineHeight: "1", marginBottom: "10px", opacity: ".25" }}>"</div>
                <StarRating rating={t.rating} />
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "13px", color: "#666", lineHeight: "1.9", margin: "14px 0 20px", minHeight: "76px" }}>{t.review}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "14px", borderTop: "1px solid #f0f0f0" }}>
                  <img src={t.avatar} alt={t.name}
                    style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", border: "2px solid #3db8a5" }}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=3db8a5&color=fff`; }} />
                  <div>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "14px", fontWeight: "600", color: "#222", letterSpacing: ".5px" }}>{t.name}</div>
                    <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "10px", color: "#aaa", textTransform: "uppercase", letterSpacing: ".5px" }}>Pelanggan Setia</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {testimonials.length > 3 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "18px", maxWidth: "800px", margin: "18px auto 0" }}>
              {testimonials.slice(3).map((t) => (
                <div key={t.id} className="testi-card">
                  <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "48px", color: "#3db8a5", lineHeight: "1", marginBottom: "10px", opacity: ".25" }}>"</div>
                  <StarRating rating={t.rating} />
                  <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "13px", color: "#666", lineHeight: "1.9", margin: "14px 0 20px", minHeight: "76px" }}>{t.review}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "14px", borderTop: "1px solid #f0f0f0" }}>
                    <img src={t.avatar} alt={t.name}
                      style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", border: "2px solid #3db8a5" }}
                      onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=3db8a5&color=fff`; }} />
                    <div>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "14px", fontWeight: "600", color: "#222", letterSpacing: ".5px" }}>{t.name}</div>
                      <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "10px", color: "#aaa", textTransform: "uppercase", letterSpacing: ".5px" }}>Pelanggan Setia</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
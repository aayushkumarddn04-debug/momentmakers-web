import { useState, useEffect, useRef } from "react";

// ── Styles ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap');

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  :root {
    --orange: #ff6b35;
    --gold:   #ffd700;
    --bg:     #1a1a1a;
    --bg2:    #2a2a2a;
    --text:   #e0e0e0;
    --muted:  #b0b0b0;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Lato', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
  }

  /* ── HEADER ── */
  .mm-header {
    position: fixed; top: 0; width: 100%; z-index: 1000;
    background: rgba(26,26,26,.95);
    backdrop-filter: blur(15px);
    border-bottom: 1px solid rgba(255,107,53,.1);
    box-shadow: 0 2px 30px rgba(255,107,53,.2);
    transition: box-shadow .3s;
  }
  .mm-header.scrolled { box-shadow: 0 2px 40px rgba(255,107,53,.3); }

  .mm-nav {
    display: flex; justify-content: space-between; align-items: center;
    padding: 1rem 5%; max-width: 1200px; margin: 0 auto;
  }

  .mm-logo {
    text-decoration: none; display: flex; align-items: center; gap: 12px; cursor: pointer;
  }
  .mm-logo-icon {
    width: 64px; height: 48px; flex-shrink: 0;
    filter: drop-shadow(0 0 12px rgba(255,107,53,.4));
    transition: transform .3s, filter .3s;
  }
  .mm-logo:hover .mm-logo-icon { transform: scale(1.1); filter: drop-shadow(0 0 20px rgba(255,107,53,.6)); }
  .mm-logo-text { display: flex; flex-direction: column; line-height: 1.2; }
  .mm-logo-moment { color: #fff; font-size: 1.35rem; font-weight: 300; font-family:'Playfair Display',serif; }
  .mm-logo-makers {
    font-size: 1.35rem; font-weight: 700; font-family:'Playfair Display',serif;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }

  .mm-nav-links { display: flex; list-style: none; gap: 2rem; }
  .mm-nav-links button {
    background: none; border: none; cursor: pointer;
    color: var(--text); font-weight: 500; font-size: 1rem;
    font-family: 'Lato', sans-serif;
    transition: color .3s; position: relative; padding-bottom: 4px;
  }
  .mm-nav-links button::after {
    content: ''; position: absolute; width: 0; height: 2px; bottom: 0; left: 0;
    background: linear-gradient(45deg,var(--gold),var(--orange));
    transition: width .3s;
  }
  .mm-nav-links button:hover { color: var(--orange); }
  .mm-nav-links button:hover::after { width: 100%; }

  /* hamburger */
  .mm-hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; }
  .mm-hamburger span { width: 24px; height: 2px; background: var(--text); transition: all .3s; display: block; }
  .mm-hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(5px,5px); }
  .mm-hamburger.open span:nth-child(2) { opacity: 0; }
  .mm-hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px,-5px); }

  @media(max-width:768px){
    .mm-nav { flex-wrap: wrap; gap: .5rem; }
    .mm-hamburger { display: flex; }
    .mm-nav-links {
      flex-direction: column; width: 100%; gap: .5rem;
      max-height: 0; overflow: hidden; transition: max-height .4s ease;
    }
    .mm-nav-links.open { max-height: 300px; }
    .mm-nav-links button { padding: .5rem 0; }
  }

  /* ── HERO ── */
  .mm-hero {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    text-align: center; position: relative; overflow: hidden;
    background: radial-gradient(ellipse at center, rgba(255,107,53,.15) 0%, rgba(26,26,26,.9) 70%),
                linear-gradient(135deg, rgba(26,26,26,.95), rgba(40,40,40,.8));
  }
  .mm-hero-bg {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(circle at 20% 80%, rgba(255,107,53,.2) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(255,215,0,.15) 0%, transparent 50%);
    animation: heroPulse 4s ease-in-out infinite;
  }
  @keyframes heroPulse { 0%,100%{opacity:1} 50%{opacity:.7} }

  .mm-floating {
    position: absolute; font-size: 3rem; opacity: .1;
    animation: floatEl 6s ease-in-out infinite;
  }
  .mm-floating-1 { top: 20%; left: 10%; animation-delay: 0s; }
  .mm-floating-2 { top: 60%; right: 10%; animation-delay: 2s; }
  .mm-floating-3 { bottom: 20%; left: 20%; animation-delay: 4s; }
  @keyframes floatEl {
    0%,100%{transform:translateY(0) rotate(0) scale(1)}
    25%{transform:translateY(-15px) rotate(5deg) scale(1.05)}
    50%{transform:translateY(-30px) rotate(-5deg) scale(1.1)}
    75%{transform:translateY(-15px) rotate(3deg) scale(1.05)}
  }

  .mm-hero-content { max-width: 800px; padding: 2rem; position: relative; z-index: 2; }
  .mm-hero h1 {
    font-family: 'Playfair Display', serif; font-size: clamp(2.5rem,6vw,4rem);
    margin-bottom: 1rem; min-height: 1.3em;
    background: linear-gradient(45deg,var(--orange),var(--gold),var(--orange),var(--gold));
    background-size: 400% 100%;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    animation: shimmer 3s ease-in-out infinite;
  }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }

  .mm-hero p { font-size: 1.2rem; color: var(--muted); margin-bottom: 2rem; line-height: 1.7; }
  .mm-cta {
    display: inline-block; padding: 1rem 2.5rem;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    color: #fff; border: none; border-radius: 50px; font-weight: 700; font-size: 1rem;
    cursor: pointer; font-family: 'Lato', sans-serif;
    transition: transform .3s, box-shadow .3s;
    box-shadow: 0 10px 30px rgba(255,107,53,.3);
  }
  .mm-cta:hover { transform: translateY(-3px); box-shadow: 0 15px 40px rgba(255,107,53,.45); }

  /* ── SECTIONS SHARED ── */
  .mm-section { padding: 5rem 5%; }
  .mm-services { background: linear-gradient(135deg,var(--bg2),var(--bg)); }
  .mm-gallery  { background: linear-gradient(135deg,var(--bg),var(--bg2)); }
  .mm-about    { background: linear-gradient(135deg,var(--bg2),var(--bg)); }

  .mm-container { max-width: 1200px; margin: 0 auto; }

  .mm-section-title {
    text-align: center; font-family: 'Playfair Display', serif;
    font-size: clamp(2rem,4vw,3rem); margin-bottom: 3rem;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }

  /* fade-in animation */
  .mm-fade { opacity: 0; transform: translateY(40px); transition: opacity .7s ease, transform .7s ease; }
  .mm-fade.mm-visible { opacity: 1; transform: translateY(0); }

  /* ── SERVICES ── */
  .mm-services-grid {
    display: grid; grid-template-columns: repeat(auto-fit,minmax(280px,1fr)); gap: 2rem;
  }
  .mm-card {
    background: linear-gradient(145deg,rgba(45,45,45,.9),rgba(30,30,30,.95));
    padding: 2rem; border-radius: 20px; text-align: center;
    border: 1px solid rgba(255,107,53,.1);
    box-shadow: 0 10px 40px rgba(0,0,0,.4);
    transition: transform .5s cubic-bezier(.4,0,.2,1), box-shadow .5s, border-color .5s;
    position: relative; overflow: hidden;
  }
  .mm-card::before {
    content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
    background: linear-gradient(90deg,transparent,rgba(255,107,53,.12),transparent);
    transition: left .7s ease;
  }
  .mm-card:hover { transform: translateY(-14px) scale(1.02); box-shadow: 0 25px 80px rgba(0,0,0,.6),0 10px 30px rgba(255,107,53,.25); border-color: rgba(255,107,53,.3); }
  .mm-card:hover::before { left: 100%; }

  .mm-card-icon {
    width: 76px; height: 76px; margin: 0 auto 1.25rem;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-size: 2rem; box-shadow: 0 8px 25px rgba(255,107,53,.3);
    transition: transform .6s ease, box-shadow .4s;
  }
  .mm-card:hover .mm-card-icon { transform: rotateY(360deg) scale(1.1); box-shadow: 0 15px 40px rgba(255,107,53,.5); }

  .mm-card h3 { font-family:'Playfair Display',serif; font-size:1.4rem; color:#fff; margin-bottom:.75rem; }
  .mm-card p  { color: var(--muted); line-height: 1.7; }

  /* ── GALLERY ── */
  .mm-gallery-grid {
    display: grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap: 1rem;
    margin-top: 1rem;
  }
  .mm-gallery-item {
    aspect-ratio: 1; border-radius: 15px; overflow: hidden;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    position: relative; cursor: pointer;
    transition: transform .5s cubic-bezier(.4,0,.2,1), box-shadow .5s, border-radius .5s;
  }
  .mm-gallery-item img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; z-index: 3; transition: opacity .4s;
  }
  .mm-gallery-overlay {
    position: absolute; inset: 0; background: linear-gradient(45deg,rgba(255,107,53,.8),rgba(255,215,0,.6));
    opacity: 0; z-index: 4; display: flex; align-items: center; justify-content: center;
    font-size: 3rem; transition: opacity .3s;
  }
  .mm-gallery-item:hover { transform: scale(1.06) rotateZ(1.5deg); box-shadow: 0 20px 50px rgba(255,107,53,.4); border-radius: 22px; }
  .mm-gallery-item:hover .mm-gallery-overlay { opacity: 1; }
  .mm-gallery-item.no-img .mm-gallery-overlay { opacity: .7; }

  /* ── ABOUT ── */
  .mm-about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
  @media(max-width:768px){ .mm-about-grid { grid-template-columns: 1fr; } }
  .mm-about-text h2 {
    font-family:'Playfair Display',serif; font-size: clamp(1.8rem,3vw,2.5rem); margin-bottom: 1.5rem;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .mm-about-text p { font-size: 1.05rem; color: var(--muted); line-height: 1.8; margin-bottom: 1.25rem; }
  .mm-about-img {
    aspect-ratio: 4/3; border-radius: 20px; overflow: hidden;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    display: flex; align-items: center; justify-content: center;
    font-size: 4rem; color: #fff; opacity: .8;
    box-shadow: 0 15px 50px rgba(255,107,53,.3);
  }
  .mm-about-img img { width: 100%; height: 100%; object-fit: cover; }

  /* ── CONTACT ── */
  .mm-contact {
    padding: 5rem 5%;
    background: linear-gradient(135deg,var(--orange),var(--gold));
    color: #fff;
  }
  .mm-contact-grid { max-width:1200px; margin:0 auto; display:grid; grid-template-columns:1fr 1fr; gap:3rem; align-items:start; }
  @media(max-width:768px){ .mm-contact-grid { grid-template-columns:1fr; } }
  .mm-contact h2 { font-family:'Playfair Display',serif; font-size: clamp(1.8rem,3vw,2.5rem); margin-bottom:1.5rem; }
  .mm-contact-info { font-size:1.05rem; line-height:2.2; }
  .mm-contact-info a { color:#fff; text-decoration:none; transition:opacity .3s; }
  .mm-contact-info a:hover { opacity:.8; }

  .mm-contact-form {
    background: rgba(255,255,255,.12); padding: 2rem; border-radius: 20px;
    backdrop-filter: blur(10px);
  }
  .mm-form-group { margin-bottom: 1.25rem; }
  .mm-form-group label { display:block; margin-bottom:.4rem; font-weight:700; font-size:.95rem; }
  .mm-form-group input, .mm-form-group textarea, .mm-form-group select {
    width: 100%; padding: .9rem 1rem; border: none; border-radius: 10px;
    background: rgba(255,255,255,.2); color: #fff; font-size: 1rem;
    font-family:'Lato',sans-serif; outline: none;
    transition: background .3s;
  }
  .mm-form-group input:focus, .mm-form-group textarea:focus { background: rgba(255,255,255,.3); }
  .mm-form-group input::placeholder, .mm-form-group textarea::placeholder { color: rgba(255,255,255,.65); }
  .mm-form-group select option { color: #222; }

  .mm-submit {
    width: 100%; padding: 1rem; background: #fff; color: var(--orange);
    border: none; border-radius: 50px; font-weight: 700; font-size: 1.05rem;
    cursor: pointer; font-family:'Lato',sans-serif;
    transition: transform .3s, box-shadow .3s;
  }
  .mm-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(255,255,255,.3); }
  .mm-submit:disabled { opacity: .7; cursor: not-allowed; }

  /* ── FOOTER ── */
  .mm-footer {
    background: #0d0d0d; color: var(--muted); text-align: center;
    padding: 2rem 5%; border-top: 1px solid rgba(255,107,53,.2);
  }
  .mm-footer p { margin-bottom: .5rem; }
  .mm-social { display:flex; justify-content:center; gap:1rem; margin-top:1rem; }
  .mm-social a {
    width:40px; height:40px;
    background: linear-gradient(45deg,var(--orange),var(--gold));
    border-radius: 50%; display:flex; align-items:center; justify-content:center;
    color:#fff; text-decoration:none; font-size:1.1rem;
    transition: transform .3s;
  }
  .mm-social a:hover { transform: translateY(-3px); }

  /* ── TOAST ── */
  .mm-toast {
    position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
    background: linear-gradient(135deg,var(--orange),var(--gold));
    color: #fff; padding: 1rem 1.5rem; border-radius: 12px;
    font-weight: 700; box-shadow: 0 10px 40px rgba(255,107,53,.4);
    animation: toastIn .4s ease;
  }
  @keyframes toastIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
`;

// ── Logo SVG ─────────────────────────────────────────────────────────────────
const LogoSVG = () => (
  <svg className="mm-logo-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <defs>
      <linearGradient id="cG" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#FFD700" />
        <stop offset="50%"  stopColor="#FF8C42" />
        <stop offset="100%" stopColor="#FF6B35" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="cb"/>
        <feMerge><feMergeNode in="cb"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <path d="M50 80 Q30 60,10 70 Q-20 85,-10 110 Q5 125,35 115 Q55 105,60 85 Q58 75,50 80Z" fill="url(#cG)" filter="url(#glow)" opacity=".9"/>
    <rect x="60" y="90" width="120" height="80" rx="15" ry="15" fill="url(#cG)" filter="url(#glow)"/>
    <circle cx="120" cy="130" r="25" fill="#333" stroke="url(#cG)" strokeWidth="3"/>
    <circle cx="120" cy="130" r="18" fill="#111" stroke="#666" strokeWidth="1"/>
    <circle cx="115" cy="125" r="6" fill="#fff" opacity=".6"/>
    <rect x="85" y="95" width="12" height="8" rx="2" fill="#fff" opacity=".8"/>
    <rect x="140" y="95" width="25" height="12" rx="3" fill="#222" stroke="url(#cG)" strokeWidth="1"/>
    <path d="M20 85 Q40 80,55 90" fill="none" stroke="#FFD700" strokeWidth="2" opacity=".7"/>
    <path d="M15 95 Q35 90,50 100" fill="none" stroke="#FF6B35" strokeWidth="1.5" opacity=".6"/>
    <path d="M10 105 Q30 100,45 110" fill="none" stroke="#FFD700" strokeWidth="1" opacity=".5"/>
    <circle cx="30" cy="95" r="3" fill="#FFD700" opacity=".8"/>
    <circle cx="45" cy="105" r="2" fill="#FF6B35" opacity=".6"/>
  </svg>
);

// ── useFadeIn hook ────────────────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("mm-visible"); obs.unobserve(el); }
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── Typing hook ───────────────────────────────────────────────────────────────
function useTyping(text, speed = 120, delay = 600) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(iv);
      }, speed);
      return () => clearInterval(iv);
    }, delay);
    return () => clearTimeout(t);
  }, [text, speed, delay]);
  return displayed;
}

// ── Services data ─────────────────────────────────────────────────────────────
const SERVICES = [
  { icon: "💒", title: "Wedding Photography",  desc: "Capture every precious moment of your special day with our artistic and professional wedding photography services. From intimate ceremonies to grand celebrations." },
  { icon: "🎉", title: "Event Management",      desc: "Complete event planning and management services to make your celebration perfect. We handle everything from venue selection to coordination on the day." },
  { icon: "👫", title: "Engagement Shoots",     desc: "Beautiful pre-wedding photography sessions that capture the joy and excitement of your engagement. Perfect for save-the-date cards and wedding invitations." },
  { icon: "🏛️", title: "Destination Weddings",  desc: "We travel anywhere to capture your dream destination wedding. Our team ensures every moment is preserved beautifully, no matter the location." },
  { icon: "🎬", title: "Wedding Videography",   desc: "Cinematic wedding films that tell your love story. Professional videography services that capture the emotions and atmosphere of your special day." },
  { icon: "🎨", title: "Photo Albums",           desc: "Beautiful custom photo albums and prints to preserve your memories forever. High-quality materials and artistic layouts that showcase your story." },
];

// ── Gallery images (replace src with your real images) ───────────────────────
const GALLERY = [
  { src: "/images/image1.jpg", alt: "Gallery 1" },
  { src: "/images/image2.jpg", alt: "Gallery 2" },
  { src: "/images/image3.jpg", alt: "Gallery 3" },
  { src: "/images/image4.jpg", alt: "Gallery 4" },
  { src: "/images/image5.jpg", alt: "Gallery 5" },
  { src: "/images/image6.jpg", alt: "Gallery 6" },
];

// ── GalleryItem ───────────────────────────────────────────────────────────────
function GalleryItem({ src, alt }) {
  const ref = useFadeIn();
  const [imgOk, setImgOk] = useState(true);
  return (
    <div ref={ref} className={`mm-gallery-item mm-fade${!imgOk ? " no-img" : ""}`}>
      {imgOk && <img src={src} alt={alt} onError={() => setImgOk(false)} />}
      <div className="mm-gallery-overlay">📷</div>
    </div>
  );
}

// ── ServiceCard ───────────────────────────────────────────────────────────────
function ServiceCard({ icon, title, desc }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="mm-card mm-fade">
      <div className="mm-card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function MomentMakers() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", eventDate:"", service:"", message:"" });

  const title = useTyping("Capturing Love Stories");

  // Refs for sections
  const homeRef    = useRef(null);
  const servicesRef= useRef(null);
  const galleryRef = useRef(null);
  const aboutRef   = useRef(null);
  const contactRef = useRef(null);

  const sectionRefs = { home: homeRef, services: servicesRef, gallery: galleryRef, about: aboutRef, contact: contactRef };

  const scrollTo = (key) => {
    sectionRefs[key]?.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) { showToast("⚠️ Please fill in all required fields."); return; }
    setSubmitting(true);
    setTimeout(() => {
      showToast("✅ Thank you! We'll get back to you soon.");
      setForm({ name:"", email:"", phone:"", eventDate:"", service:"", message:"" });
      setSubmitting(false);
    }, 2000);
  };

  // About fade
  const aboutFadeRef = useFadeIn();
  const contactFadeRef1 = useFadeIn();
  const contactFadeRef2 = useFadeIn();

  return (
    <>
      <style>{css}</style>

      {/* ── HEADER ── */}
      <header className={`mm-header${scrolled ? " scrolled" : ""}`}>
        <nav className="mm-nav">
          <button onClick={() => scrollTo("home")} className="mm-logo" style={{background:"none",border:"none"}}>
            <LogoSVG />
            <div className="mm-logo-text">
              <span className="mm-logo-moment">Moment</span>
              <span className="mm-logo-makers">Makers</span>
            </div>
          </button>

          <button className={`mm-hamburger${menuOpen?" open":""}`} onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            <span/><span/><span/>
          </button>

          <ul className={`mm-nav-links${menuOpen?" open":""}`}>
            {["home","services","gallery","about","contact"].map(k => (
              <li key={k}><button onClick={() => scrollTo(k)}>{k.charAt(0).toUpperCase()+k.slice(1)}</button></li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section ref={homeRef} id="home" className="mm-hero">
        <div className="mm-hero-bg"/>
        <span className="mm-floating mm-floating-1">📷</span>
        <span className="mm-floating mm-floating-2">💐</span>
        <span className="mm-floating mm-floating-3">💍</span>
        <div className="mm-hero-content">
          <h1>{title || "\u00a0"}</h1>
          <p>Professional Wedding Photography &amp; Event Management Services that turn your special moments into timeless memories</p>
          <button className="mm-cta" onClick={() => scrollTo("contact")}>Book Your Session</button>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section ref={servicesRef} id="services" className="mm-section mm-services">
        <div className="mm-container">
          <h2 className="mm-section-title">Our Services</h2>
          <div className="mm-services-grid">
            {SERVICES.map(s => <ServiceCard key={s.title} {...s}/>)}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section ref={galleryRef} id="gallery" className="mm-section mm-gallery">
        <div className="mm-container">
          <h2 className="mm-section-title">Our Work</h2>
          <div className="mm-gallery-grid">
            {GALLERY.map(g => <GalleryItem key={g.src} {...g}/>)}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section ref={aboutRef} id="about" className="mm-section mm-about">
        <div className="mm-container">
          <div ref={aboutFadeRef} className="mm-about-grid mm-fade">
            <div className="mm-about-text">
              <h2>About Moment Makers</h2>
              <p>With years of experience in capturing life's most precious moments, we specialize in wedding photography and comprehensive event management. Our passion lies in telling your unique love story through artistic and emotional imagery.</p>
              <p>We believe every couple deserves to have their special day captured beautifully, with attention to every detail and emotion. Our team combines technical expertise with creative vision to deliver stunning results you'll treasure forever.</p>
              <p>From intimate gatherings to grand celebrations, we're dedicated to making your event planning stress-free and your photos absolutely perfect.</p>
            </div>
            <div className="mm-about-img">
              <img src="/images/image7.jpg" alt="Moment Makers team" onError={e => { e.target.style.display="none"; }}/>
              <span style={{position:"absolute",fontSize:"4rem"}}>📷</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section ref={contactRef} id="contact" className="mm-contact">
        <div className="mm-contact-grid">
          <div ref={contactFadeRef1} className="mm-fade">
            <h2>Get In Touch</h2>
            <div className="mm-contact-info">
              <p><strong>📞 Phone:</strong>{" "}
                <a href="tel:+917763938159">+91 7763938159</a> |{" "}
                <a href="tel:+919430182054">+91 9430182054</a>
              </p>
              <p><strong>📧 Email:</strong>{" "}
                <a href="mailto:momentmakers.jsr@gmail.com">momentmakers.jsr@gmail.com</a>
              </p>
              <p><strong>📍 Location:</strong> Available for local &amp; destination weddings</p>
              <p><strong>⏰ Availability:</strong> Book 6–12 months in advance for best dates</p>
            </div>
          </div>

          <form ref={contactFadeRef2} className="mm-contact-form mm-fade" onSubmit={handleSubmit}>
            {[
              { label:"Full Name *",       name:"name",      type:"text",  placeholder:"Your full name" },
              { label:"Email Address *",   name:"email",     type:"email", placeholder:"your@email.com" },
              { label:"Phone Number",      name:"phone",     type:"tel",   placeholder:"Your phone number" },
              { label:"Event Date",        name:"eventDate", type:"date",  placeholder:"" },
            ].map(f => (
              <div className="mm-form-group" key={f.name}>
                <label>{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder}/>
              </div>
            ))}

            <div className="mm-form-group">
              <label>Service Interested In</label>
              <select name="service" value={form.service} onChange={handleChange}>
                <option value="">Select a service…</option>
                {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
              </select>
            </div>

            <div className="mm-form-group">
              <label>Message</label>
              <textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Tell us about your event and any specific requirements…"/>
            </div>

            <button type="submit" className="mm-submit" disabled={submitting}>
              {submitting ? "Sending…" : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="mm-footer">
        <div className="mm-container">
          <p>© 2024 Moment Makers. All rights reserved.</p>
          <p>Capturing your most precious moments with passion and professionalism.</p>
          <div className="mm-social">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">📷</a>
            <a href="https://facebook.com"  target="_blank" rel="noreferrer" aria-label="Facebook">📘</a>
            <a href="https://wa.me/917763938159" target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>
          </div>
        </div>
      </footer>

      {/* ── TOAST ── */}
      {toast && <div className="mm-toast">{toast}</div>}
    </>
  );
}

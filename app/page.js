"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

/* ========== DATA ========== */
const postpaidPlans = [
  { name: "Infinite 58", amount: "58", features: ["Uncapped 5G Data", "Uncapped Speed", "Unlimited Calls", "10GB Hotspot"], cta: "Choose Plan" },
  { name: "Infinite 98", amount: "98", badge: "Most Popular", features: ["Uncapped 5G Data", "Uncapped Speed", "Unlimited Calls", "30GB Hotspot", "5GB Roaming Data"], cta: "Choose Plan" },
  { name: "Infinite 148", amount: "148", features: ["Uncapped 5G Data", "Uncapped Speed", "Unlimited Calls", "Unlimited Hotspot", "15GB Roaming Data", "Premium Support"], cta: "Choose Plan" },
];
const prepaidPlans = [
  { name: "Prepaid 35", amount: "35", features: ["Uncapped 5G Data", "Uncapped Speed", "5GB Hotspot"], cta: "Buy Now" },
  { name: "Prepaid 55", amount: "55", badge: "Best Value", features: ["Uncapped 5G Data", "Uncapped Speed", "20GB Hotspot", "Unlimited Calls"], cta: "Buy Now" },
  { name: "Prepaid 75", amount: "75", features: ["Uncapped 5G Data", "Uncapped Speed", "40GB Hotspot", "Unlimited Calls", "3GB Roaming"], cta: "Buy Now" },
];
const devices = [
  { brand: "Apple", name: "iPhone 17 Pro Max", monthly: "RM85", tag: "RM0 Upfront", image: "/device-iphone17.png" },
  { brand: "Samsung", name: "Galaxy S26 Ultra", monthly: "RM78", tag: "Pre-Order", image: "/device-s26ultra.png" },
  { brand: "Apple", name: "iPhone 16 Pro", monthly: "RM65", tag: "RM0 Upfront", image: "/device-iphone16.png" },
  { brand: "Samsung", name: "Galaxy Z Fold 7", monthly: "RM92", tag: "NEW", image: "/device-zfold7.png" },
];
const bannerSlides = [
  {
    id: "uncap", theme: "magenta",
    eyebrow: "Malaysia's Most Advanced 5G Network",
    title: "Uncap Yourself.",
    subtitle: "No data cap. No speed cap. Just pure, unlimited 5G connectivity starting from RM35/mth.",
    primaryCta: { label: "Explore Plans", href: "#plans" },
    secondaryCta: { label: "Check Coverage →", href: "#" },
    showPhone: true,
  },
  {
    id: "s26", theme: "dark",
    eyebrow: "Pre-Order Now",
    title: "Samsung Galaxy S26 Ultra",
    subtitle: "RM0 upfront with Infinite 98 plan. The most powerful Galaxy yet, on Malaysia's fastest 5G network.",
    primaryCta: { label: "Pre-Order Now", href: "#devices" },
    secondaryCta: { label: "Learn More →", href: "#" },
    showPhone: false,
  },
  {
    id: "5g", theme: "purple",
    eyebrow: "5g advanced technology",
    title: "Next-Gen Speed.",
    subtitle: "Up to 10Gbps theoretical speeds with 5g advanced. Ultra-low latency for gaming, streaming, and beyond.",
    primaryCta: { label: "Discover 5g advanced", href: "#" },
    secondaryCta: { label: "Coverage Map →", href: "#" },
    showPhone: false,
  },
];
const languages = [
  { code: "EN", label: "English" },
  { code: "BM", label: "Bahasa Malaysia" },
  { code: "CN", label: "中文" },
];

export default function HomePage() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activePlan, setActivePlan] = useState("postpaid");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "bot", text: "Hi there! 👋 I'm Sofia, your YES assistant. How can I help you today?" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);
  const [speedValue, setSpeedValue] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState("Personal");
  const [langOpen, setLangOpen] = useState(false);
  const [activeLang, setActiveLang] = useState("EN");
  const trackRef = useRef(null);
  const dropdownRef = useRef(null);
  const langRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    const target = 847;
    const dur = 2000;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      setSpeedValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveSlide((p) => (p + 1) % bannerSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (trackRef.current) {
      const w = trackRef.current.firstElementChild?.offsetWidth || 0;
      trackRef.current.scrollTo({ left: activeSlide * w, behavior: "smooth" });
    }
  }, [activeSlide]);

  useEffect(() => {
    const els = document.querySelectorAll(
      ".section-header, .plan-card, .device-card, .feature-card, .quick-action, .cta-banner__inner"
    );
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [activePlan]);

  const plans = activePlan === "postpaid" ? postpaidPlans : prepaidPlans;

  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatMessages((prev) => [...prev, { role: "user", text: msg }]);
    setChatInput("");
    setTimeout(() => {
      const lo = msg.toLowerCase();
      let reply = "Thanks for reaching out! I can help with plans, devices, coverage, and more. What would you like to know?";
      if (lo.includes("plan") || lo.includes("price")) reply = "We have great plans starting from RM35/mth (Prepaid) and RM58/mth (Postpaid). All include uncapped 5G data! 📱";
      else if (lo.includes("5g") || lo.includes("coverage")) reply = "Yes 5G coverage is expanding rapidly across Malaysia! Check our coverage map for your area. 🗺️";
      else if (lo.includes("device") || lo.includes("phone")) reply = "We have the latest devices with RM0 upfront and 0% interest! Check the Devices section. 📱✨";
      else if (lo.includes("hello") || lo.includes("hi")) reply = "Hello! 😊 How can I help you today?";
      setChatMessages((prev) => [...prev, { role: "bot", text: reply }]);
    }, 800);
  };

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      {showAnnouncement && (
        <div className="announcement-bar" id="announcement-bar">
          <div className="announcement-bar__inner">
            <span className="announcement-bar__badge">NEW</span>
            <span className="announcement-bar__text">Samsung Galaxy S26 — Pre-order now with <strong>RM0 upfront</strong></span>
            <a href="#" className="announcement-bar__cta">Pre-Order →</a>
            <button className="announcement-bar__close" onClick={() => setShowAnnouncement(false)} aria-label="Close">&times;</button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className={`header${headerScrolled ? " header--scrolled" : ""}`} id="header">
        <div className="header__inner">
          <a href="#" className="header__logo" aria-label="Yes Home">
            <Image src="/yes-logo.png" alt="Yes" width={32} height={32} className="header__logo-img" priority />
          </a>

          {/* Main nav — now includes Get Help beside 5g advanced */}
          <nav className="header__nav" id="main-nav">
            <a href="#plans" className="header__link">Postpaid</a>
            <a href="#plans" className="header__link">Prepaid</a>
            <a href="#devices" className="header__link">Devices</a>
            <a href="#" className="header__link">Broadband</a>
            <a href="#" className="header__link header__link--hot">Promo/Campaign <span className="badge badge--hot">HOT</span></a>
            <a href="#" className="header__link">Yes Gaming</a>
            <a href="#" className="header__link header__link--new">5g advanced <span className="badge badge--new">NEW</span></a>
            <a href="#" className="header__link">Get Help</a>
          </nav>

          {/* Actions: Dropdown + Language */}
          <div className="header__actions">
            {/* Personal / Business / Learning dropdown */}
            <div className={`header__dropdown${dropdownOpen ? " header__dropdown--open" : ""}`} ref={dropdownRef}>
              <button className="header__dropdown-toggle" onClick={() => setDropdownOpen(!dropdownOpen)}>
                {activeSegment}
                <svg className="header__dropdown-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 4.5l3 3 3-3" /></svg>
              </button>
              <div className="header__dropdown-menu">
                {["Personal", "Business", "Learning"].map((seg) => (
                  <a
                    key={seg}
                    href="#"
                    className={`header__dropdown-item${activeSegment === seg ? " header__dropdown-item--active" : ""}`}
                    onClick={(e) => { e.preventDefault(); setActiveSegment(seg); setDropdownOpen(false); }}
                  >
                    {seg}
                  </a>
                ))}
              </div>
            </div>

            <span className="header__separator"></span>

            {/* Language selector */}
            <div className={`header__lang${langOpen ? " header__lang--open" : ""}`} ref={langRef}>
              <button className="header__lang-toggle" onClick={() => setLangOpen(!langOpen)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>
                {activeLang}
                <svg className="header__dropdown-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 4.5l3 3 3-3" /></svg>
              </button>
              <div className="header__lang-menu">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={`header__lang-option${activeLang === lang.code ? " header__lang-option--active" : ""}`}
                    onClick={() => { setActiveLang(lang.code); setLangOpen(false); }}
                  >
                    {lang.code} - {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HERO BANNER — FULL WIDTH */}
      <section className="hero-banner" id="hero">
        <div className="hero-banner__track" ref={trackRef}>
          {bannerSlides.map((slide) => (
            <div className={`hero-banner__slide hero-banner__slide--${slide.theme}`} key={slide.id}>
              <div className="hero-banner__content">
                <div className="hero-banner__text">
                  <p className="hero-banner__eyebrow">{slide.eyebrow}</p>
                  <h1 className="hero-banner__title">{slide.title}</h1>
                  <p className="hero-banner__subtitle">{slide.subtitle}</p>
                  <div className="hero-banner__ctas">
                    <a href={slide.primaryCta.href} className="btn btn--white btn--lg">{slide.primaryCta.label}</a>
                    <a href={slide.secondaryCta.href} className="btn btn--outline-white">{slide.secondaryCta.label}</a>
                  </div>
                </div>
                {slide.showPhone && (
                  <div className="hero-banner__visual">
                    <div className="hero-banner__phone-mockup">
                      <div className="hero-banner__phone-screen">
                        <div className="hero-banner__speed-widget">
                          <div className="hero-banner__speed-ring">
                            <svg viewBox="0 0 120 120">
                              <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.15)" strokeWidth="8" fill="none" />
                              <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.8)" strokeWidth="8" fill="none" strokeDasharray="327" strokeDashoffset="80" strokeLinecap="round" className="hero-banner__speed-circle" />
                            </svg>
                          </div>
                          <div className="hero-banner__speed-value">
                            <span className="hero-banner__speed-number">{speedValue}</span>
                            <span className="hero-banner__speed-unit">Mbps</span>
                          </div>
                        </div>
                        <p className="hero-banner__speed-label">5G Download Speed</p>
                        <div className="hero-banner__signal-bars">
                          <span></span><span></span><span></span><span></span><span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="hero-banner__nav">
          {bannerSlides.map((_, i) => (
            <button key={i} className={`hero-banner__dot${activeSlide === i ? " hero-banner__dot--active" : ""}`} onClick={() => setActiveSlide(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* FEATURES — moved to right after banner to tell the brand story */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-header">
            <p className="section-header__eyebrow">Why Choose Yes</p>
            <h2 className="section-header__title">Built for the Future</h2>
          </div>
          <div className="features__grid">
            {[
              { title: "5G Ultra-Fast", desc: "Experience 20x faster speeds with next-generation 5G Advanced technology and near-zero latency.", grad: "fg1", icon: <><circle cx="24" cy="24" r="22" stroke="url(#fg1)" strokeWidth="2" /><path d="M24 12v12l8 4" stroke="url(#fg1)" strokeWidth="2.5" strokeLinecap="round" /></> },
              { title: "Crystal Clear Calls", desc: "VoLTE-powered calls with no latency, no jitters, and no static. Crisp conversations, all the way.", grad: "fg2", icon: <><path d="M6 32c0-8 6-18 18-18s18 10 18 18" stroke="url(#fg2)" strokeWidth="2.5" strokeLinecap="round" /><circle cx="24" cy="32" r="4" fill="url(#fg2)" /></> },
              { title: "Truly Affordable", desc: "Premium connectivity doesn't have to cost a premium. Reliable, stable, and priced for everyone.", grad: "fg3", icon: <><rect x="8" y="8" width="32" height="32" rx="8" stroke="url(#fg3)" strokeWidth="2.5" /><path d="M18 24l4 4 8-8" stroke="url(#fg3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></> },
              { title: "Connectivity for All", desc: "Because mobile data is a right. Connecting every Malaysian to the digital future.", grad: "fg4", icon: <><circle cx="24" cy="24" r="20" stroke="url(#fg4)" strokeWidth="2.5" /><path d="M15 24a9 9 0 0118 0" stroke="url(#fg4)" strokeWidth="2.5" strokeLinecap="round" /><circle cx="24" cy="24" r="3" fill="url(#fg4)" /></> },
            ].map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-card__icon">
                  <svg viewBox="0 0 48 48" fill="none">
                    {f.icon}
                    <defs><linearGradient id={f.grad} x1="0" y1="0" x2="48" y2="48"><stop stopColor="#ED0080" /><stop offset="1" stopColor="#7B2FBE" /></linearGradient></defs>
                  </svg>
                </div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="quick-actions" id="quick-actions">
        <div className="container">
          <div className="quick-actions__grid">
            {[
              { label: "MyYes App", icon: <><rect x="5" y="2" width="14" height="20" rx="3" /><circle cx="12" cy="18" r="1" /></> },
              { label: "Switch to Yes", icon: <><path d="M8 7h12l-2 13H6L4 3H2" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></> },
              { label: "Coverage", icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></> },
              { label: "Reload", icon: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /> },
              { label: "Pay Bill", icon: <><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8l4.58 3.58a1 1 0 010 1.54L16 16.5" /></> },
              { label: "Track Order", icon: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></> },
            ].map((a) => (
              <a href="#" className="quick-action" key={a.label}>
                <div className="quick-action__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{a.icon}</svg>
                </div>
                <span className="quick-action__label">{a.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="plans" id="plans">
        <div className="container">
          <div className="section-header">
            <p className="section-header__eyebrow">Choose Your Freedom</p>
            <h2 className="section-header__title">Infinite Plans</h2>
            <p className="section-header__desc">Uncapped data. Uncapped speeds. Zero compromise.</p>
          </div>
          <div className="plans__toggle">
            <button className={`plans__toggle-btn${activePlan === "postpaid" ? " plans__toggle-btn--active" : ""}`} onClick={() => setActivePlan("postpaid")}>Postpaid</button>
            <button className={`plans__toggle-btn${activePlan === "prepaid" ? " plans__toggle-btn--active" : ""}`} onClick={() => setActivePlan("prepaid")}>Prepaid</button>
            <div className="plans__toggle-slider" style={{ transform: activePlan === "prepaid" ? "translateX(100%)" : "translateX(0)" }}></div>
          </div>
          <div className="plans__grid">
            {plans.map((plan) => (
              <div className={`plan-card${plan.badge ? " plan-card--featured" : ""}`} key={plan.name}>
                {plan.badge && <div className="plan-card__badge">{plan.badge}</div>}
                <div className="plan-card__header">
                  <span className="plan-card__name">{plan.name}</span>
                  <div className="plan-card__price">
                    <span className="plan-card__currency">RM</span>
                    <span className="plan-card__amount">{plan.amount}</span>
                    <span className="plan-card__period">/mth</span>
                  </div>
                </div>
                <ul className="plan-card__features">
                  {plan.features.map((f) => (
                    <li key={f}><span className="plan-card__check">✓</span> {f}</li>
                  ))}
                </ul>
                <a href="#" className="btn btn--primary btn--full">{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVICES — with real images */}
      <section className="devices" id="devices">
        <div className="container">
          <div className="section-header">
            <p className="section-header__eyebrow">Latest Devices</p>
            <h2 className="section-header__title">Own It Your Way</h2>
            <p className="section-header__desc">RM0 upfront. 0% interest. On the most advanced 5G network.</p>
          </div>
          <div className="devices__carousel">
            {devices.map((d) => (
              <div className="device-card" key={d.name}>
                <div className="device-card__image">
                  <Image src={d.image} alt={d.name} width={300} height={240} style={{ objectFit: "cover" }} />
                </div>
                <div className="device-card__info">
                  <span className="device-card__brand">{d.brand}</span>
                  <h3 className="device-card__name">{d.name}</h3>
                  <div className="device-card__price">
                    <span className="device-card__from">From</span>
                    <span className="device-card__monthly">{d.monthly}<small>/mth</small></span>
                  </div>
                  <span className="device-card__tag">{d.tag}</span>
                  <a href="#" className="btn btn--primary btn--sm">Buy Now</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="cta-banner__bg">
          <div className="cta-banner__orb cta-banner__orb--1"></div>
          <div className="cta-banner__orb cta-banner__orb--2"></div>
        </div>
        <div className="container cta-banner__inner">
          <h2 className="cta-banner__title">Ready to Uncap Yourself?</h2>
          <p className="cta-banner__desc">Switch to Yes today and experience the freedom of unlimited 5G. Keep your number. Zero hassle.</p>
          <div className="cta-banner__actions">
            <a href="#" className="btn btn--white btn--lg">Switch to Yes</a>
            <a href="#" className="btn btn--outline-white btn--lg">Compare Plans</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <Image src="/yes-logo.png" alt="Yes" width={32} height={32} className="footer__logo" />
              <p className="footer__tagline">Uncap Yourself™</p>
              <div className="footer__social">
                <a href="#" aria-label="Facebook" className="footer__social-link"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg></a>
                <a href="#" aria-label="Instagram" className="footer__social-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" /></svg></a>
                <a href="#" aria-label="YouTube" className="footer__social-link"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" /></svg></a>
                <a href="#" aria-label="TikTok" className="footer__social-link"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.47v-7.13a8.16 8.16 0 005.58 2.18V11.3a4.85 4.85 0 01-3-.4v-4.21z" /></svg></a>
              </div>
              <div className="footer__app-badges">
                <a href="#" className="footer__app-badge"><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83z" /></svg> App Store</a>
                <a href="#" className="footer__app-badge"><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M3 20.5v-17a2 2 0 011.16-1.83L14.5 12 4.16 22.33A2 2 0 013 20.5zm17.54-9.87l-3.2-1.84L13.7 12l3.64 3.2 3.2-1.83a1.12 1.12 0 000-1.94v-.8zM5.12 2.1L13.7 12 5.12 21.9a2 2 0 01-.96-1.4V3.5c.02-.5.37-.97.96-1.4z" /></svg> Google Play</a>
              </div>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Plans &amp; Pricing</h4>
              <a href="#" className="footer__link">Postpaid Plans</a>
              <a href="#" className="footer__link">Prepaid Plans</a>
              <a href="#" className="footer__link">Data Add-Ons</a>
              <a href="#" className="footer__link">Home Broadband</a>
              <a href="#" className="footer__link">On-the-Go Broadband</a>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Explore</h4>
              <a href="#" className="footer__link">Switch to Yes</a>
              <a href="#" className="footer__link">Roaming</a>
              <a href="#" className="footer__link">Partners</a>
              <a href="#" className="footer__link">Dealers</a>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Support</h4>
              <a href="#" className="footer__link">FAQ</a>
              <a href="#" className="footer__link">Ask Sofia</a>
              <a href="#" className="footer__link">Email Us</a>
              <a href="#" className="footer__link">Visit Our Store</a>
              <a href="#" className="footer__link">Coverage Map</a>
            </div>
          </div>
          <div className="footer__bottom">
            <p>&copy; 2026 YTL Communications Sdn. Bhd. (793634-V). All rights reserved.</p>
            <div className="footer__bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms &amp; Conditions</a>
              <a href="#">SKMM Notification</a>
            </div>
          </div>
        </div>
      </footer>

      {/* CHAT WIDGET */}
      <div className="chat-widget" id="chat-widget">
        <button className="chat-widget__btn" onClick={() => setChatOpen(!chatOpen)} aria-label="Ask Sofia">
          <svg className="chat-widget__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
          Ask Sofia
        </button>
        <div className="chat-widget__panel" style={{ display: chatOpen ? "flex" : "none" }}>
          <div className="chat-widget__header">
            <span>Ask Sofia</span>
            <button className="chat-widget__close" onClick={() => setChatOpen(false)}>&times;</button>
          </div>
          <div className="chat-widget__body">
            {chatMessages.map((msg, i) => (
              <div className={`chat-widget__message chat-widget__message--${msg.role}`} key={i}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>
          <div className="chat-widget__input">
            <input
              type="text"
              placeholder="Type your message..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
            />
            <button className="btn btn--primary btn--sm" onClick={handleChatSend}>Send</button>
          </div>
        </div>
      </div>
    </>
  );
}

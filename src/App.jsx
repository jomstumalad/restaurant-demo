import { useState, useEffect, useRef } from "react";

/* ── GOOGLE FONTS injected once ── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
    :root {
      --gold: #c9a84c;
      --gold2: #e8cc80;
      --cream: #faf7f2;
      --ink: #0e0c0a;
      --ink2: #1c1a16;
      --muted: #7a7060;
      --border: rgba(201,168,76,0.18);
    }
    [data-theme="dark"] {
      --cream: #0e0c0a;
      --ink: #faf7f2;
      --ink2: #1c1a16;
      --muted: #a09880;
      --border: rgba(201,168,76,0.18);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--cream); color: var(--ink); font-family: 'DM Sans', sans-serif; transition: background .4s, color .4s; }
    .serif { font-family: 'Cormorant Garamond', Georgia, serif; }

    /* Loading screen */
    .loader { position:fixed;inset:0;background:var(--ink2);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9999;transition:opacity .8s,visibility .8s; }
    .loader.gone { opacity:0;visibility:hidden; }
    .loader-line { width:1px;height:0;background:var(--gold);animation:growLine 1.2s ease forwards .3s; }
    .loader-text { font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;color:var(--gold);letter-spacing:8px;margin-top:24px;opacity:0;animation:fadeUp .8s ease forwards 1s; }
    @keyframes growLine { to { height: 80px; } }
    @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }

    /* Scroll reveal */
    .reveal { opacity:0;transform:translateY(32px);transition:opacity .8s ease,transform .8s ease; }
    .reveal.visible { opacity:1;transform:none; }
    .reveal-left { opacity:0;transform:translateX(-32px);transition:opacity .8s ease,transform .8s ease; }
    .reveal-left.visible { opacity:1;transform:none; }
    .reveal-right { opacity:0;transform:translateX(32px);transition:opacity .8s ease,transform .8s ease; }
    .reveal-right.visible { opacity:1;transform:none; }

    /* Scrollbar */
    ::-webkit-scrollbar { width:4px; }
    ::-webkit-scrollbar-track { background:transparent; }
    ::-webkit-scrollbar-thumb { background:var(--gold);border-radius:2px; }

    /* Nav */
    nav { position:fixed;top:0;left:0;right:0;z-index:100;transition:all .4s; }
    nav.scrolled { background:rgba(14,12,10,0.88);backdrop-filter:blur(20px);border-bottom:1px solid var(--border); }
    [data-theme="light"] nav.scrolled { background:rgba(250,247,242,0.88); }

    /* Hero */
    .hero-bg { position:absolute;inset:0;background:linear-gradient(160deg,#0e0c0a 0%,#1c1a10 50%,#0e0c0a 100%); }
    .hero-grain { position:absolute;inset:0;opacity:.04;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px; }
    .hero-circle { position:absolute;border-radius:50%;border:1px solid var(--border);pointer-events:none; }

    /* Menu cards */
    .menu-card { background:var(--cream);border:1px solid var(--border);border-radius:2px;transition:transform .3s,box-shadow .3s,border-color .3s; }
    .menu-card:hover { transform:translateY(-4px);box-shadow:0 20px 60px rgba(201,168,76,.12);border-color:var(--gold); }
    [data-theme="dark"] .menu-card { background:#141210; }

    /* Gallery cards */
    .gallery-card { overflow:hidden;border-radius:2px;position:relative; }
    .gallery-card img,.gallery-card .img-fill { transition:transform .6s ease; }
    .gallery-card:hover .img-fill { transform:scale(1.06); }
    .gallery-overlay { position:absolute;inset:0;background:linear-gradient(to top,rgba(14,12,10,.9) 0%,transparent 60%);opacity:0;transition:opacity .4s; }
    .gallery-card:hover .gallery-overlay { opacity:1; }

    /* Testimonial */
    .test-card { border:1px solid var(--border);border-radius:2px;transition:border-color .3s; }
    .test-card:hover { border-color:var(--gold); }
    [data-theme="dark"] .test-card { background:#111009; }

    /* Form */
    .form-input { width:100%;background:transparent;border:none;border-bottom:1px solid var(--border);padding:12px 0;font-family:'DM Sans',sans-serif;font-size:14px;color:var(--ink);outline:none;transition:border-color .3s; }
    .form-input:focus { border-color:var(--gold); }
    .form-input::placeholder { color:var(--muted); }

    /* Buttons */
    .btn-gold { background:var(--gold);color:#0e0c0a;font-family:'DM Sans',sans-serif;font-weight:500;font-size:13px;letter-spacing:2px;text-transform:uppercase;padding:14px 32px;border:none;cursor:pointer;transition:background .3s,transform .2s; }
    .btn-gold:hover { background:var(--gold2);transform:translateY(-1px); }
    .btn-outline { background:transparent;color:var(--gold);font-family:'DM Sans',sans-serif;font-weight:500;font-size:13px;letter-spacing:2px;text-transform:uppercase;padding:13px 32px;border:1px solid var(--gold);cursor:pointer;transition:all .3s; }
    .btn-outline:hover { background:var(--gold);color:#0e0c0a; }

    /* Divider */
    .gold-line { width:40px;height:1px;background:var(--gold);display:inline-block; }

    /* Filter tabs */
    .filter-tab { background:transparent;border:1px solid var(--border);color:var(--muted);font-family:'DM Sans',sans-serif;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;padding:8px 20px;cursor:pointer;transition:all .3s; }
    .filter-tab.active,.filter-tab:hover { background:var(--gold);color:#0e0c0a;border-color:var(--gold); }

    /* Stars */
    .star { color:var(--gold);font-size:14px; }

    @media(max-width:768px){
      .hide-mobile { display:none!important; }
      .mobile-stack { flex-direction:column!important; }
      .mobile-full { width:100%!important; }
    }
  `}</style>
);

/* ── HOOKS ── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal,.reveal-left,.reveal-right");
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return scrolled;
}

/* ── COMPONENTS ── */

function Loader({ done }) {
  return (
    <div className={`loader${done ? " gone" : ""}`}>
      <div className="loader-line" />
      <div className="loader-text">SAVOR</div>
    </div>
  );
}

function Nav({ theme, setTheme, menuOpen, setMenuOpen }) {
  const scrolled = useScrolled();
  const links = ["About", "Menu", "Gallery", "Testimonials", "Reservation", "Contact"];
  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <a href="#hero" style={{ textDecoration: "none" }}>
          <span className="serif" style={{ fontSize: 26, fontWeight: 300, color: "#c9a84c", letterSpacing: 4 }}>SAVOR</span>
          <span style={{ display: "block", fontSize: 9, letterSpacing: 5, color: "#c9a84c", opacity: 0.7, textTransform: "uppercase", marginTop: -4 }}>Bistro</span>
        </a>
        <div className="hide-mobile" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(250,247,242,0.7)", textDecoration: "none", transition: "color .2s" }}
              onMouseEnter={e => e.target.style.color = "#c9a84c"} onMouseLeave={e => e.target.style.color = "rgba(250,247,242,0.7)"}>{l}</a>
          ))}
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
            style={{ background: "none", border: "1px solid var(--border)", padding: "6px 12px", cursor: "pointer", color: "#c9a84c", fontSize: 14, borderRadius: 2 }}>
            {theme === "dark" ? "☀" : "◑"}
          </button>
        </div>
        <button className="hide-desktop" onClick={() => setMenuOpen(o => !o)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "#c9a84c", fontSize: 22, padding: 4 }}
          aria-label="Toggle menu">☰</button>
      </div>
      {/* Mobile nav */}
      {menuOpen && (
        <div style={{ background: "rgba(14,12,10,.97)", padding: "20px 32px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 16 }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              style={{ fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "rgba(250,247,242,0.7)", textDecoration: "none" }}>{l}</a>
          ))}
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
            style={{ background: "none", border: "1px solid var(--border)", padding: "8px 16px", cursor: "pointer", color: "#c9a84c", fontSize: 13, width: "fit-content" }}>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div className="hero-bg" />
      <div className="hero-grain" />
      {/* Decorative circles */}
      <div className="hero-circle" style={{ width: 600, height: 600, top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.06 }} />
      <div className="hero-circle" style={{ width: 400, height: 400, top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.1 }} />
      <div className="hero-circle" style={{ width: 200, height: 200, top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.15 }} />
      {/* Food image areas — styled divs as placeholders */}
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "45%", overflow: "hidden" }} className="hide-mobile">
        <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#1c160a,#2a1f08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>🍽</div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #0e0c0a 0%, transparent 40%)" }} />
      </div>
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "0 32px", width: "100%" }}>
        <div style={{ maxWidth: 600 }}>
          <p style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a84c", marginBottom: 24, opacity: 0, animation: "fadeUp .8s ease forwards .6s" }}>
            Est. 2019 · Metro Manila
          </p>
          <h1 className="serif" style={{ fontSize: "clamp(52px,8vw,96px)", fontWeight: 300, lineHeight: 1.0, color: "#faf7f2", marginBottom: 28, letterSpacing: -1, opacity: 0, animation: "fadeUp .8s ease forwards .8s" }}>
            Where Every<br /><em style={{ color: "#c9a84c" }}>Bite</em><br />Tells a Story
          </h1>
          <p style={{ fontSize: 16, color: "rgba(250,247,242,0.55)", lineHeight: 1.8, marginBottom: 40, fontWeight: 300, maxWidth: 440, opacity: 0, animation: "fadeUp .8s ease forwards 1s" }}>
            An elevated dining experience crafted from the finest seasonal ingredients, where Filipino heritage meets contemporary cuisine.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", opacity: 0, animation: "fadeUp .8s ease forwards 1.2s" }}>
            <button className="btn-gold" onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>View Menu</button>
            <button className="btn-outline" onClick={() => document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" })}>Reserve Table</button>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0, animation: "fadeUp .8s ease forwards 1.6s" }}>
        <span style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "rgba(250,247,242,0.4)" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #c9a84c, transparent)" }} />
      </div>
    </section>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
      <span className="gold-line" />
      <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a84c" }}>{children}</span>
    </div>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "120px 32px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div className="reveal-left">
          <SectionLabel>Our Story</SectionLabel>
          <h2 className="serif" style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 300, lineHeight: 1.15, marginBottom: 28, letterSpacing: -0.5 }}>
            A Passion for<br /><em style={{ color: "#c9a84c" }}>Honest</em> Cooking
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: 20, fontSize: 15 }}>
            Founded in 2019 by Chef Marco Reyes, Savor Bistro was born from a simple belief — that extraordinary food starts with exceptional ingredients and uncompromising technique.
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: 36, fontSize: 15 }}>
            Nestled in the heart of Bonifacio Global City, our 40-seat dining room is an intimate sanctuary where time slows, conversation deepens, and every plate arrives as an act of care.
          </p>
          <div style={{ display: "flex", gap: 40 }}>
            {[["40+", "Seasonal Dishes"], ["5", "Years of Excellence"], ["98%", "Guest Satisfaction"]].map(([n, l]) => (
              <div key={l}>
                <div className="serif" style={{ fontSize: 36, fontWeight: 300, color: "#c9a84c" }}>{n}</div>
                <div style={{ fontSize: 12, letterSpacing: 1, color: "var(--muted)", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal-right" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { emoji: "👨‍🍳", title: "Chef Marco", sub: "Executive Chef" },
            { emoji: "🌿", title: "Farm to Table", sub: "Local Sourcing" },
            { emoji: "🍷", title: "Wine Cellar", sub: "300+ Labels" },
            { emoji: "⭐", title: "Fine Dining", sub: "Private Events" },
          ].map(c => (
            <div key={c.title} style={{ background: "var(--border)", border: "1px solid var(--border)", padding: "28px 20px", borderRadius: 2, textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{c.emoji}</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 400 }}>{c.title}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, letterSpacing: 1 }}>{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const MENU_DATA = {
  Appetizers: [
    { name: "Burrata & Heirloom Tomato", desc: "Stracciatella, basil oil, fleur de sel, toasted sourdough", price: "₱680", tag: "Chef's Pick" },
    { name: "Seared Foie Gras", desc: "Brioche, fig compote, aged balsamic reduction", price: "₱1,200" },
    { name: "Tuna Tartare", desc: "Avocado, yuzu vinaigrette, sesame tuile, micro shiso", price: "₱750" },
    { name: "French Onion Soup", desc: "Cave-aged Gruyère, beef consommé, thyme crouton", price: "₱520" },
  ],
  "Main Course": [
    { name: "Wagyu Beef Tenderloin", desc: "Truffle pomme purée, bone marrow jus, seasonal micro herbs", price: "₱2,800", tag: "Signature" },
    { name: "Pan-Seared Sea Bass", desc: "Saffron bouillabaisse, fennel confit, rouille toast", price: "₱1,450" },
    { name: "Duck Confit", desc: "Lentilles du Puy, cherry gastrique, duck crackling", price: "₱1,380" },
    { name: "Wild Mushroom Risotto", desc: "Porcini, chanterelle, aged Parmigiano, white truffle oil", price: "₱980" },
  ],
  Desserts: [
    { name: "Valrhona Chocolate Fondant", desc: "Tahitian vanilla ice cream, gold leaf, praline crumble", price: "₱520", tag: "Must Try" },
    { name: "Crème Brûlée", desc: "Madagascar vanilla, caramelized crust, seasonal berries", price: "₱420" },
    { name: "Tarte Tatin", desc: "Caramelized Fuji apple, crème fraîche, calvados", price: "₱480" },
    { name: "Cheese Board", desc: "Selection of 5 artisan cheeses, honeycomb, crackers", price: "₱880" },
  ],
  Drinks: [
    { name: "Sommelier's Selection", desc: "Rotating daily curated glass pour, paired to your meal", price: "₱480" },
    { name: "Saffron Spritz", desc: "Prosecco, saffron cordial, orange bitters, edible flower", price: "₱380", tag: "House Special" },
    { name: "Cold Brew Negroni", desc: "Gin, Campari, sweet vermouth, cold brew coffee float", price: "₱420" },
    { name: "Virgin Garden Elixir", desc: "Pressed cucumber, yuzu, ginger, tonic, fresh herbs", price: "₱280" },
  ],
};

function MenuCard({ item }) {
  return (
    <div className="menu-card" style={{ padding: "24px 28px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="serif" style={{ fontSize: 18, fontWeight: 400 }}>{item.name}</span>
            {item.tag && (
              <span style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#c9a84c", border: "1px solid #c9a84c", padding: "2px 8px", borderRadius: 1 }}>{item.tag}</span>
            )}
          </div>
          <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{item.desc}</p>
        </div>
        <div className="serif" style={{ fontSize: 20, color: "#c9a84c", fontWeight: 400, whiteSpace: "nowrap" }}>{item.price}</div>
      </div>
    </div>
  );
}

function Menu() {
  const cats = Object.keys(MENU_DATA);
  const [active, setActive] = useState(cats[0]);
  return (
    <section id="menu" style={{ padding: "120px 32px", background: "var(--ink2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }} className="reveal">
          <SectionLabel>Our Menu</SectionLabel>
          <h2 className="serif" style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 300, color: "#faf7f2", letterSpacing: -0.5 }}>
            Crafted with <em style={{ color: "#c9a84c" }}>Intention</em>
          </h2>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 48, flexWrap: "wrap" }} className="reveal">
          {cats.map(c => (
            <button key={c} className={`filter-tab${active === c ? " active" : ""}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
          {MENU_DATA[active].map((item, i) => (
            <div key={item.name} className="reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <MenuCard item={item} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }} className="reveal">
          <p style={{ fontSize: 12, letterSpacing: 2, color: "rgba(250,247,242,0.35)", textTransform: "uppercase" }}>
            Menus change seasonally · Dietary accommodations available
          </p>
        </div>
      </div>
    </section>
  );
}

const GALLERY = [
  { emoji: "🥩", label: "Wagyu Tenderloin", span: "tall" },
  { emoji: "🦐", label: "Tiger Prawns" },
  { emoji: "🍮", label: "Crème Brûlée" },
  { emoji: "🍷", label: "Wine Selection", span: "wide" },
  { emoji: "🌿", label: "Herb Garden" },
  { emoji: "🍰", label: "Chocolate Fondant" },
];

function Gallery() {
  return (
    <section id="gallery" style={{ padding: "120px 32px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }} className="reveal">
        <SectionLabel>Gallery</SectionLabel>
        <h2 className="serif" style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 300, letterSpacing: -0.5 }}>
          Featured <em style={{ color: "#c9a84c" }}>Dishes</em>
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "auto", gap: 16 }} className="reveal">
        {GALLERY.map((g, i) => (
          <div key={g.label} className="gallery-card"
            style={{ gridColumn: g.span === "wide" ? "span 2" : "span 1", gridRow: g.span === "tall" ? "span 2" : "span 1", minHeight: g.span === "tall" ? 420 : 200, cursor: "pointer" }}>
            <div className="img-fill" style={{ width: "100%", height: "100%", minHeight: "inherit", background: `linear-gradient(135deg, #1a1409, #2a1f08)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: g.span === "tall" ? 72 : 48 }}>
              {g.emoji}
            </div>
            <div className="gallery-overlay" />
            <div style={{ position: "absolute", bottom: 20, left: 20, opacity: 0, transition: "opacity .4s" }} className="gallery-label">
              <span className="serif" style={{ fontSize: 20, color: "#faf7f2", fontWeight: 300 }}>{g.label}</span>
            </div>
          </div>
        ))}
      </div>
      <style>{`.gallery-card:hover .gallery-label{opacity:1!important}`}</style>
    </section>
  );
}

const REVIEWS = [
  { name: "Alexandra M.", role: "Food Critic, Tatler PH", text: "Savor Bistro delivers what most fine dining establishments only promise — genuine emotion on a plate. Chef Marco's wagyu is the best I've had in Manila.", stars: 5 },
  { name: "James Lim", role: "Regular Guest", text: "We've celebrated three anniversaries here. The service is impeccable and the wine pairing program is genuinely world-class. Our home away from home.", stars: 5 },
  { name: "Sofia Garcia", role: "Lifestyle Blogger", text: "From the foie gras starter to the chocolate fondant, every course told a coherent story. This is what modern Filipino fine dining looks like.", stars: 5 },
];

function Stars({ n }) {
  return <div>{Array.from({ length: n }).map((_, i) => <span key={i} className="star">★</span>)}</div>;
}

function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: "120px 32px", background: "var(--ink2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }} className="reveal">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="serif" style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 300, color: "#faf7f2", letterSpacing: -0.5 }}>
            What Guests <em style={{ color: "#c9a84c" }}>Say</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {REVIEWS.map((r, i) => (
            <div key={r.name} className="test-card reveal" style={{ padding: "36px 32px", animationDelay: `${i * 0.15}s` }}>
              <Stars n={r.stars} />
              <p className="serif" style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.7, color: "#faf7f2", margin: "20px 0 24px", fontStyle: "italic" }}>"{r.text}"</p>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#faf7f2" }}>{r.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3, letterSpacing: 0.5 }}>{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reservation() {
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "", guests: "2", notes: "" });
  const [sent, setSent] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = e => { e.preventDefault(); setSent(true); };
  return (
    <section id="reservation" style={{ padding: "120px 32px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }} className="reveal">
        <SectionLabel>Reservations</SectionLabel>
        <h2 className="serif" style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 300, letterSpacing: -0.5 }}>
          Book Your <em style={{ color: "#c9a84c" }}>Table</em>
        </h2>
        <p style={{ color: "var(--muted)", marginTop: 16, fontSize: 15 }}>Reservations recommended · Walk-ins subject to availability</p>
      </div>
      {sent ? (
        <div className="reveal" style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>✦</div>
          <h3 className="serif" style={{ fontSize: 32, fontWeight: 300, marginBottom: 12 }}>Reservation Confirmed</h3>
          <p style={{ color: "var(--muted)" }}>We look forward to welcoming you. A confirmation has been sent to {form.email}.</p>
          <button className="btn-outline" style={{ marginTop: 32 }} onClick={() => setSent(false)}>Make Another Reservation</button>
        </div>
      ) : (
        <form onSubmit={submit} className="reveal">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 40px" }}>
            {[
              { label: "Full Name", key: "name", type: "text", placeholder: "Juan dela Cruz" },
              { label: "Email Address", key: "email", type: "email", placeholder: "juan@email.com" },
              { label: "Date", key: "date", type: "date", placeholder: "" },
              { label: "Time", key: "time", type: "time", placeholder: "" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 36 }}>
                <label style={{ fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: 8 }}>{f.label}</label>
                <input className="form-input" type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={set(f.key)} required />
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 36 }}>
            <label style={{ fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: 8 }}>Number of Guests</label>
            <select className="form-input" value={form.guests} onChange={set("guests")}
              style={{ cursor: "pointer", background: "transparent" }}>
              {["1", "2", "3", "4", "5", "6", "7", "8+"].map(n => <option key={n} value={n}>{n} {n === "1" ? "Guest" : "Guests"}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 48 }}>
            <label style={{ fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: 8 }}>Special Requests</label>
            <textarea className="form-input" placeholder="Allergies, special occasions, seating preferences..." rows={3} value={form.notes} onChange={set("notes")}
              style={{ resize: "vertical", borderBottom: "none", border: "1px solid var(--border)", padding: 14 }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <button className="btn-gold" type="submit">Confirm Reservation</button>
          </div>
        </form>
      )}
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "120px 32px", background: "var(--ink2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div className="reveal-left">
          <SectionLabel>Find Us</SectionLabel>
          <h2 className="serif" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 300, color: "#faf7f2", marginBottom: 40, letterSpacing: -0.5 }}>
            Come <em style={{ color: "#c9a84c" }}>Visit</em> Us
          </h2>
          {[
            { icon: "📍", title: "Address", lines: ["Ground Floor, One BGC Tower", "32nd Street, Bonifacio Global City", "Taguig, Metro Manila"] },
            { icon: "📞", title: "Phone", lines: ["+63 917 123 4567", "Mon–Sun, 12PM–11PM"] },
            { icon: "✉", title: "Email", lines: ["reservations@savorbistro.ph", "events@savorbistro.ph"] },
          ].map(c => (
            <div key={c.title} style={{ display: "flex", gap: 20, marginBottom: 32 }}>
              <div style={{ width: 44, height: 44, border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{c.icon}</div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#c9a84c", marginBottom: 6 }}>{c.title}</div>
                {c.lines.map(l => <div key={l} style={{ fontSize: 14, color: "rgba(250,247,242,0.65)", lineHeight: 1.7 }}>{l}</div>)}
              </div>
            </div>
          ))}
        </div>
        <div className="reveal-right">
          {/* Map placeholder */}
          <div style={{ width: "100%", height: 380, background: "linear-gradient(135deg,#1a1409,#0e0c0a)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, borderRadius: 2 }}>
            <div style={{ fontSize: 40 }}>🗺</div>
            <span className="serif" style={{ color: "#c9a84c", fontSize: 16, fontWeight: 300, letterSpacing: 2 }}>BGC, Taguig</span>
            <span style={{ fontSize: 12, color: "rgba(250,247,242,0.3)", letterSpacing: 1 }}>Embed Google Maps here</span>
          </div>
          <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["Mon – Fri", "12PM – 2AM"], ["Sat – Sun", "11AM – 2AM"]].map(([d, h]) => (
              <div key={d} style={{ border: "1px solid var(--border)", padding: "16px 20px" }}>
                <div style={{ fontSize: 11, letterSpacing: 2, color: "#c9a84c", textTransform: "uppercase", marginBottom: 6 }}>{d}</div>
                <div style={{ fontSize: 15, color: "#faf7f2" }}>{h}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#080706", padding: "64px 32px 40px", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 60, marginBottom: 64 }}>
          <div>
            <div className="serif" style={{ fontSize: 32, fontWeight: 300, color: "#c9a84c", letterSpacing: 4, marginBottom: 8 }}>SAVOR</div>
            <div style={{ fontSize: 10, letterSpacing: 4, color: "rgba(201,168,76,0.5)", textTransform: "uppercase", marginBottom: 20 }}>Bistro</div>
            <p style={{ fontSize: 13, color: "rgba(250,247,242,0.4)", lineHeight: 1.8, maxWidth: 240 }}>Fine dining rooted in Filipino heritage, elevated through contemporary craft.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              {["Instagram", "Facebook", "TikTok"].map(s => (
                <button key={s} style={{ background: "none", border: "1px solid var(--border)", padding: "7px 14px", color: "rgba(250,247,242,0.45)", fontSize: 11, letterSpacing: 1, cursor: "pointer", transition: "all .2s" }}
                  onMouseEnter={e => { e.target.style.borderColor = "#c9a84c"; e.target.style.color = "#c9a84c"; }}
                  onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "rgba(250,247,242,0.45)"; }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          {[
            { title: "Navigate", links: ["About", "Menu", "Gallery", "Reservations", "Contact"] },
            { title: "Dining", links: ["Private Events", "Wine Program", "Chef's Table", "Tasting Menu", "Gift Cards"] },
            { title: "Opening Hours", links: ["Mon–Fri: 12PM–2AM", "Sat–Sun: 11AM–2AM", "Kitchen closes 11PM", "Bar open until 2AM"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "#c9a84c", marginBottom: 20 }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} style={{ fontSize: 13, color: "rgba(250,247,242,0.4)", marginBottom: 10, lineHeight: 1.6 }}>{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 12, color: "rgba(250,247,242,0.25)" }}>© 2026 Savor Bistro. All rights reserved.</span>
          <span className="serif" style={{ fontSize: 13, color: "rgba(201,168,76,0.4)", letterSpacing: 2 }}>Crafted with care in Metro Manila</span>
        </div>
      </div>
    </footer>
  );
}

/* ── RESPONSIVE OVERRIDES (mobile patching) ── */
const MobileStyle = () => (
  <style>{`
    @media(max-width:768px){
      .hide-mobile{display:none!important}
      .hide-desktop{display:flex!important}
      section > div, section > form { padding-left:0!important;padding-right:0!important; }
      [style*="grid-template-columns: 1fr 1fr"],[style*="gridTemplateColumns:'1fr 1fr'"] { grid-template-columns:1fr!important; gap:40px!important; }
      [style*="grid-template-columns: 2fr 1fr"] { grid-template-columns:1fr!important; gap:32px!important; }
      [style*="grid-template-columns: repeat(3, 1fr)"] { grid-template-columns:1fr 1fr!important; }
      .gallery-card[style*="span 2"],[style*="gridColumn:'span 2'"]{ grid-column:span 1!important; }
    }
  `}</style>
);

/* ── APP ROOT ── */
export default function App() {
  const [theme, setTheme] = useState("dark");
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(t);
  }, []);

  useScrollReveal();

  return (
    <>
      <FontLink />
      <MobileStyle />
      <Loader done={loaded} />
      <Nav theme={theme} setTheme={setTheme} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
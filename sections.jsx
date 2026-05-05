/* global React, PORTFOLIO_DATA, Icon, Magnet, Modal, SectionHead, useReveal, useScrollY */
const { useState, useEffect, useRef } = React;
const D = window.PORTFOLIO_DATA;

// =====================================================================
// NAV
// =====================================================================
function Nav() {
  const y = useScrollY();
  const scrolled = y > 40;
  const [open, setOpen] = useState(false);
  const links = [
    { href: '#work', label: 'Work' },
    { href: '#automations', label: 'Automations' },
    { href: '#design', label: 'Design' },
    { href: '#video', label: 'Video' },
    { href: '#youtube', label: 'YouTube' },
    { href: '#contact', label: 'Contact' },
  ];
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: scrolled ? '14px 0' : '24px 0',
      transition: 'padding 0.3s, background 0.3s',
      background: scrolled ? 'rgba(6,9,26,0.72)' : 'transparent',
      backdropFilter: scrolled ? 'blur(18px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'inherit' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--display)', fontSize: 18, color: '#06091a', fontWeight: 600,
          }}>A</div>
          <div style={{ lineHeight: 1.1 }}>
            <div className="font-mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em' }}>ALI AMIN</div>
            <div className="text-dim" style={{ fontSize: 12 }}>Creative Strategist</div>
          </div>
        </a>

        <div className="nav-desktop" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-dim"
              style={{ padding: '8px 14px', fontSize: 14, textDecoration: 'none', borderRadius: 999 }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'}
              onMouseLeave={(e) => e.currentTarget.style.color = ''}
            >{l.label}</a>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <a href={D.identity.cv} download className="btn font-mono" style={{ fontSize: 11, padding: '10px 16px' }}>
            <Icon.download style={{ width: 14, height: 14 }} /> CV
          </a>
          <a href={`mailto:${D.identity.email}`} className="btn btn-primary font-mono" style={{ fontSize: 11, padding: '10px 16px' }}>
            Hire me <Icon.arrow style={{ width: 14, height: 14 }} />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

// =====================================================================
// HERO
// =====================================================================
function Hero() {
  const ref = useReveal();
  const y = useScrollY();
  return (
    <header id="top" ref={ref} style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 100, paddingBottom: 80 }}>
      <div className="container" style={{ width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)', gap: 48, alignItems: 'center' }} className="hero-grid">

          {/* LEFT */}
          <div>
            <div className="reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 999, border: '1px solid var(--line-strong)', background: 'rgba(255,255,255,0.04)', marginBottom: 32 }}>
              <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: 999, background: '#22c55e', display: 'inline-block', boxShadow: '0 0 12px #22c55e' }}></span>
              <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.12em' }}>AVAILABLE FOR REMOTE WORK · Q2 2026</span>
            </div>

            <h1 className="font-display reveal reveal-delay-1" style={{
              fontSize: 'clamp(56px, 9vw, 128px)',
              margin: '0 0 32px',
              lineHeight: 0.95,
            }}>
              I build <span className="italic accent">AI systems</span><br />
              that quietly do<br />
              the work of <span className="italic">five</span> people.
            </h1>

            <p className="text-dim reveal reveal-delay-2" style={{ fontSize: 19, lineHeight: 1.55, maxWidth: 580, margin: '0 0 40px' }}>
              {D.identity.sub}
            </p>

            <div className="reveal reveal-delay-3" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 56 }}>
              <Magnet><a href="#work" className="btn btn-primary">See selected work <Icon.arrow style={{ width: 14, height: 14 }} /></a></Magnet>
              <Magnet><a href={D.identity.youtube} target="_blank" rel="noreferrer" className="btn"><Icon.youtube style={{ width: 14, height: 14 }} /> Watch on YouTube</a></Magnet>
              <Magnet><a href={`mailto:${D.identity.email}`} className="btn"><Icon.mail style={{ width: 14, height: 14 }} /> Get in touch</a></Magnet>
            </div>

            {/* Stats strip */}
            <div className="reveal reveal-delay-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--line)', paddingTop: 24 }}>
              {[
                { v: '4+', l: 'years shipping for international clients' },
                { v: '20h', l: 'avg. weekly hours saved per client' },
                { v: '100s', l: 'students taught online' },
              ].map((s, i) => (
                <div key={i} style={{ paddingRight: 16, borderRight: i < 2 ? '1px solid var(--line)' : 'none', paddingLeft: i > 0 ? 24 : 0 }}>
                  <div className="font-display" style={{ fontSize: 44, lineHeight: 1, color: 'var(--accent)' }}>{s.v}</div>
                  <div className="text-faint" style={{ fontSize: 12, marginTop: 8, lineHeight: 1.4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — photo with halo */}
          <div className="reveal reveal-delay-2 hero-photo-col" style={{ position: 'relative', height: 'clamp(480px, calc(100vh - 180px), 680px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* orbiting tag chips */}
            <div style={{ position: 'absolute', inset: 0, transform: `translateY(${y * 0.05}px)` }}>
              <FloatTag top="8%" left="-2%" delay={0}>n8n agents</FloatTag>
              <FloatTag top="22%" right="-6%" delay={0.4}>Claude API</FloatTag>
              <FloatTag bottom="22%" left="-8%" delay={0.8}>full-stack</FloatTag>
              <FloatTag bottom="6%" right="2%" delay={1.2}>motion · design</FloatTag>
            </div>

            {/* halo */}
            <div style={{ position: 'absolute', width: 460, height: 460, borderRadius: '50%' }}>
              <div className="photo-halo"></div>
            </div>

            {/* concentric rings */}
            <svg width="500" height="500" viewBox="0 0 500 500" style={{ position: 'absolute', opacity: 0.4 }} className="spin-slow">
              <circle cx="250" cy="250" r="240" fill="none" stroke="var(--line-strong)" strokeDasharray="2 6" />
              <circle cx="250" cy="250" r="200" fill="none" stroke="var(--line)" />
              <circle cx="250" cy="250" r="160" fill="none" stroke="var(--line-strong)" strokeDasharray="1 8" />
            </svg>

            {/* photo */}
            <div style={{ position: 'relative', width: 380, height: 'clamp(420px, 74%, 560px)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'linear-gradient(180deg, rgba(125,249,255,0.08), rgba(167,139,250,0.10))', border: '1px solid var(--line-strong)' }}>
              <img src={D.identity.photo} alt="Ali Amin" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%', transform: `translateY(${y * -0.04}px) scale(1.08)` }} />
              {/* badge */}
              <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, padding: 14, borderRadius: 'var(--radius-sm)', background: 'rgba(6,9,26,0.7)', backdropFilter: 'blur(10px)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 999, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06091a', fontFamily: 'var(--display)', fontSize: 18 }}>A</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>Ali Amin</div>
                  <div className="font-mono text-faint" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{D.identity.location}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }} className="reveal reveal-delay-5">
        <div className="font-mono text-faint" style={{ fontSize: 10, letterSpacing: '0.2em' }}>SCROLL</div>
        <div style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, var(--accent), transparent)' }}></div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-photo-col { display: none !important; }
        }
      `}</style>
    </header>
  );
}

function FloatTag({ children, top, left, right, bottom, delay = 0 }) {
  return (
    <div style={{ position: 'absolute', top, left, right, bottom, animation: `float 6s ease-in-out ${delay}s infinite` }}>
      <div className="glass" style={{ padding: '10px 16px', borderRadius: 999, fontSize: 13, fontFamily: 'var(--mono)', whiteSpace: 'nowrap', backdropFilter: 'blur(20px)' }}>
        <span className="accent" style={{ marginRight: 8 }}>·</span>{children}
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}

// =====================================================================
// MARQUEE — tools ticker
// =====================================================================
function Marquee() {
  const items = [...D.marquee, ...D.marquee];
  return (
    <section style={{ padding: '40px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'rgba(255,255,255,0.015)' }}>
      <div className="marquee">
        <div className="marquee-track" style={{ '--marquee-duration': `${window.__TWEAKS.marqueeSpeed}s` }}>
          {items.map((it, i) => (
            <span key={i} className="font-mono" style={{ fontSize: 16, color: 'var(--ink-dim)', display: 'inline-flex', alignItems: 'center', gap: 56 }}>
              <span style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
                <Icon.spark style={{ width: 14, height: 14, color: 'var(--accent)' }} />
                {it}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// ABOUT
// =====================================================================
function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} style={{ padding: '120px 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80 }} className="about-grid">
          <div>
            <SectionHead num="01" kicker="ABOUT" title={<>Builder, <span className="italic accent">strategist</span>, teacher.</>} />
          </div>
          <div className="reveal reveal-delay-2">
            <p style={{ fontSize: 22, lineHeight: 1.55, color: 'var(--ink)', margin: '0 0 32px', fontFamily: 'var(--display)' }}>
              I'm based in Rawalpindi and work with teams across the UK, US, and EU. My day splits between shipping production AI for clients and teaching the same patterns on YouTube.
            </p>
            <p className="text-dim" style={{ fontSize: 17, lineHeight: 1.65, margin: '0 0 32px' }}>
              I think most "AI products" are demos in disguise. The work I'm proud of is unglamorous — n8n flows that quietly recover thousands in revenue, scripts that turn a day of editing into twelve minutes, chatbots that actually resolve tickets instead of looping. If it doesn't move a number, I'm not interested.
            </p>
            <p className="text-dim" style={{ fontSize: 17, lineHeight: 1.65, margin: 0 }}>
              On the side, I run <span className="accent">@AgenticAli</span> — a YouTube channel teaching the same automations and AI workflows in plain English. Hundreds of people have shipped their first agent because of it.
            </p>

            {/* Experience timeline */}
            <div style={{ marginTop: 56, borderTop: '1px solid var(--line)', paddingTop: 32 }}>
              {D.experience.map((e, i) => (
                <div key={i} className="reveal" style={{ display: 'grid', gridTemplateColumns: '160px 1fr auto', gap: 24, padding: '20px 0', borderBottom: '1px solid var(--line)', alignItems: 'baseline' }}>
                  <div className="font-mono text-faint" style={{ fontSize: 12, letterSpacing: '0.08em' }}>{e.years}</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 500 }}>{e.role}</div>
                    <div className="text-dim" style={{ fontSize: 14, marginTop: 4 }}>{e.note}</div>
                  </div>
                  <div className="text-faint" style={{ fontSize: 13 }}>{e.org}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}

// =====================================================================
// WORK INDEX — switcher with animated tab
// =====================================================================
function WorkIndex({ onOpen }) {
  const ref = useReveal();
  const [tab, setTab] = useState('automations');

  useEffect(() => {
    const t = setTimeout(() => {
      const section = document.getElementById('work');
      if (!section) return;
      const wh = window.innerHeight;
      section.querySelectorAll('.reveal:not(.in)').forEach(n => {
        const r = n.getBoundingClientRect();
        if (r.top < wh - 20 && r.bottom > 0) n.classList.add('in');
      });
    }, 60);
    return () => clearTimeout(t);
  }, [tab]);

  const tabs = [
    { id: 'automations', label: 'AI Automations', icon: Icon.bot, count: D.automations.length, color: 'var(--accent)' },
    { id: 'web', label: 'Web Development', icon: Icon.globe, count: D.web.length, color: 'var(--accent-2)' },
    { id: 'design', label: 'Graphic Design', icon: Icon.brush, count: D.design.length, color: '#fbbf24' },
    { id: 'video', label: 'Video / Motion', icon: Icon.film, count: D.video.length, color: '#f472b6' },
  ];

  return (
    <section id="work" ref={ref} style={{ padding: '120px 0', position: 'relative' }}>
      <div className="container">
        <SectionHead num="02" kicker="SELECTED WORK" title={<>Four crafts. <span className="italic accent">One studio.</span></>}
          sub="Each category gets its own template. Tap a card to open the full case study." />

        <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40, padding: 6, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--line)', borderRadius: 999, width: 'fit-content' }}>
          {tabs.map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{
                  padding: '10px 18px', borderRadius: 999, border: 'none', cursor: 'pointer',
                  background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: active ? 'var(--ink)' : 'var(--ink-dim)',
                  fontFamily: 'var(--body)', fontSize: 13, fontWeight: active ? 500 : 400,
                  display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'all 0.2s',
                }}>
                <t.icon style={{ width: 14, height: 14, color: active ? t.color : 'currentColor' }} />
                {t.label}
                <span className="font-mono text-faint" style={{ fontSize: 10 }}>{String(t.count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        <div key={tab} style={{ animation: 'fadeIn 0.4s' }}>
          {tab === 'automations' && <AutomationsGrid onOpen={onOpen} />}
          {tab === 'web' && <WebGrid onOpen={onOpen} />}
          {tab === 'design' && <DesignGrid onOpen={onOpen} />}
          {tab === 'video' && <VideoGrid onOpen={onOpen} />}
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// AUTOMATIONS GRID — n8n node-graph aesthetic
// =====================================================================
function AutomationsGrid({ onOpen }) {
  return (
    <div id="automations" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }} className="auto-grid">
      {D.automations.map((p) => {
        const hasImg = p.images && p.images.length > 0;
        return (
          <div key={p.id} className="glass hover-card reveal" style={{ padding: 0, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
            onClick={() => onOpen({ kind: 'automation', data: p })}>

            {/* Image preview or node-graph header */}
            <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
              {hasImg ? (
                <>
                  <img src={p.images[0]} alt={p.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(6,9,26,0.92))' }} />
                </>
              ) : (
                <div style={{ height: '100%', background: 'linear-gradient(135deg, var(--surface) 0%, rgba(13,19,48,0.6) 100%)', position: 'relative' }}>
                  <NodeGraph />
                </div>
              )}
              <span className="chip chip-accent" style={{ position: 'absolute', top: 12, left: 12 }}>
                <Icon.bot style={{ width: 11, height: 11 }} /> AI · n8n
              </span>
              <Icon.arrowUR style={{ width: 18, height: 18, color: 'var(--ink-dim)', position: 'absolute', top: 14, right: 14 }} />
            </div>

            <div style={{ padding: 24 }}>
              <h3 className="font-display" style={{ fontSize: 28, margin: '0 0 6px', lineHeight: 1.1 }}>{p.title}</h3>
              <p className="text-dim" style={{ fontSize: 13, margin: '0 0 20px' }}>{p.tagline}</p>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, padding: '14px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', marginBottom: 14 }}>
                <div className="font-display accent" style={{ fontSize: 32, lineHeight: 1 }}>{p.metric.value}</div>
                <div className="text-faint" style={{ fontSize: 12 }}>{p.metric.label}</div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {p.stack.map(s => <span key={s} className="chip" style={{ fontSize: 10 }}>{s}</span>)}
              </div>
            </div>
          </div>
        );
      })}
      <style>{`
        @media (max-width: 720px) { .auto-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

// Decorative node-graph SVG for automation cards
function NodeGraph() {
  return (
    <svg style={{ position: 'absolute', top: -20, right: -20, width: 240, height: 200, opacity: 0.18, pointerEvents: 'none' }} viewBox="0 0 240 200">
      <defs>
        <linearGradient id="ng" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <path d="M40 60 Q90 60 120 100 T200 140" stroke="url(#ng)" strokeWidth="1" fill="none" />
      <path d="M40 100 Q90 130 120 100" stroke="url(#ng)" strokeWidth="1" fill="none" />
      <path d="M120 100 L200 60" stroke="url(#ng)" strokeWidth="1" fill="none" />
      {[[40,60],[40,100],[120,100],[200,60],[200,140]].map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="8" fill="var(--bg)" stroke="url(#ng)" strokeWidth="1.2" />
          <circle cx={p[0]} cy={p[1]} r="2" fill="var(--accent)" />
        </g>
      ))}
    </svg>
  );
}

// =====================================================================
// WEB GRID — full-bleed screenshot cards
// =====================================================================
function WebGrid({ onOpen }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }} className="auto-grid">
      {D.web.map(p => {
        const hasImg = p.images && p.images.length > 0;
        return (
          <div key={p.id} className="glass hover-card reveal"
            style={{ padding: 0, cursor: 'pointer', overflow: 'hidden', position: 'relative', height: hasImg ? 360 : 'auto' }}
            onClick={() => onOpen({ kind: 'web', data: p })}>

            {hasImg ? (
              <>
                {/* Full-bleed screenshot */}
                <img src={p.images[0]} alt={p.title}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />

                {/* Gradient overlay — dark at bottom */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(3,3,3,0) 30%, rgba(3,3,3,0.82) 68%, rgba(3,3,3,0.97) 100%)' }} />

                {/* Top badges */}
                <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="chip chip-accent" style={{ fontSize: 9, backdropFilter: 'blur(10px)' }}>
                    <Icon.globe style={{ width: 10, height: 10 }} /> WEB
                  </span>
                  <div style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.12)' }}>
                    <Icon.arrowUR style={{ width: 14, height: 14, color: 'rgba(255,255,255,0.8)' }} />
                  </div>
                </div>

                {/* Info at bottom */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                    <h3 className="font-display" style={{ fontSize: 26, margin: 0, lineHeight: 1.1 }}>{p.title}</h3>
                    <span className="font-mono accent" style={{ fontSize: 11, flexShrink: 0, marginLeft: 12 }}>{p.metric.value}</span>
                  </div>
                  <p className="text-dim" style={{ fontSize: 12, margin: '0 0 12px', lineHeight: 1.4 }}>{p.tagline}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.stack.map(s => <span key={s} className="chip" style={{ fontSize: 9 }}>{s}</span>)}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Browser chrome for no-image entries */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--line)', background: 'rgba(0,0,0,0.2)' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 999, background: '#ff5f57' }}></span>
                    <span style={{ width: 10, height: 10, borderRadius: 999, background: '#febc2e' }}></span>
                    <span style={{ width: 10, height: 10, borderRadius: 999, background: '#28c840' }}></span>
                  </div>
                  <div className="font-mono text-faint" style={{ flex: 1, textAlign: 'center', fontSize: 11, padding: '4px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 6 }}>
                    {p.id.replace(/-/g, '')}.com
                  </div>
                  <Icon.arrowUR style={{ width: 14, height: 14, color: 'var(--ink-faint)' }} />
                </div>
                <div style={{ height: 200, background: 'linear-gradient(135deg, var(--accent-2) 0%, var(--surface) 50%, var(--accent) 100%)', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 24, background: 'rgba(6,9,26,0.6)', borderRadius: 8, padding: 20, backdropFilter: 'blur(8px)' }}>
                    <div style={{ width: '60%', height: 14, background: 'rgba(255,255,255,0.2)', borderRadius: 4, marginBottom: 12 }}></div>
                    <div style={{ width: '90%', height: 8, background: 'rgba(255,255,255,0.12)', borderRadius: 4, marginBottom: 6 }}></div>
                    <div style={{ width: '80%', height: 8, background: 'rgba(255,255,255,0.12)', borderRadius: 4, marginBottom: 24 }}></div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <div style={{ flex: 1, height: 56, background: 'rgba(125,249,255,0.2)', borderRadius: 6 }}></div>
                      <div style={{ flex: 1, height: 56, background: 'rgba(167,139,250,0.2)', borderRadius: 6 }}></div>
                    </div>
                  </div>
                </div>
                <div style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                    <h3 className="font-display" style={{ fontSize: 28, margin: 0, lineHeight: 1.1 }}>{p.title}</h3>
                    <span className="font-mono accent" style={{ fontSize: 11 }}>{p.metric.value}</span>
                  </div>
                  <p className="text-dim" style={{ fontSize: 14, margin: '0 0 18px' }}>{p.tagline}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.stack.map(s => <span key={s} className="chip" style={{ fontSize: 10 }}>{s}</span>)}
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

// =====================================================================
// DESIGN GRID — color-mosaic template
// =====================================================================
function DesignGrid({ onOpen }) {
  return (
    <div id="design" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="design-grid">
      {D.design.map(p => (
        <div key={p.id} className="glass hover-card reveal" style={{ padding: 0, cursor: 'pointer', overflow: 'hidden' }}
          onClick={() => onOpen({ kind: 'design', data: p })}>
          <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', position: 'relative', background: 'var(--surface)' }}>
            {p.images && p.images.length > 0 ? (
              <img src={p.images[0]} alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '2fr 1fr', gridTemplateRows: '1fr 1fr', gap: 0 }}>
                <div style={{ background: p.palette[0], gridRow: 'span 2' }}></div>
                <div style={{ background: p.palette[1] }}></div>
                <div style={{ background: p.palette[2] }}></div>
              </div>
            )}
          </div>
        </div>
      ))}
      <style>{`
        @media (max-width: 900px) { .design-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .design-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

// =====================================================================
// VIDEO GRID — cinematic strip template
// =====================================================================
function VideoGrid({ onOpen }) {
  return (
    <div id="video" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }} className="auto-grid">
      {D.video.map((p, i) => (
        <div key={p.id} className="glass hover-card reveal" style={{ padding: 0, cursor: 'pointer', overflow: 'hidden', position: 'relative' }}
          onClick={() => onOpen({ kind: 'video', data: p })}>
          <div style={{ height: 240, position: 'relative', background: `linear-gradient(135deg, hsl(${(i * 67) % 360}, 70%, 30%), hsl(${(i * 67 + 60) % 360}, 80%, 15%))`, overflow: 'hidden' }}>
            {/* film frame markers */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 18, background: '#000', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '12px 0' }}>
              {[...Array(6)].map((_, k) => <div key={k} style={{ width: 10, height: 14, background: 'rgba(255,255,255,0.15)', margin: '0 auto', borderRadius: 1 }}></div>)}
            </div>
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 18, background: '#000', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '12px 0' }}>
              {[...Array(6)].map((_, k) => <div key={k} style={{ width: 10, height: 14, background: 'rgba(255,255,255,0.15)', margin: '0 auto', borderRadius: 1 }}></div>)}
            </div>
            {/* play button */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: 999, background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}>
                <Icon.play style={{ width: 22, height: 22, color: '#06091a', marginLeft: 3 }} />
              </div>
            </div>
            {/* timecode */}
            <div className="font-mono" style={{ position: 'absolute', bottom: 14, right: 30, fontSize: 11, padding: '4px 8px', background: 'rgba(0,0,0,0.6)', borderRadius: 4, letterSpacing: '0.08em' }}>{p.duration}</div>
          </div>
          <div style={{ padding: 24 }}>
            <h3 className="font-display" style={{ fontSize: 26, margin: '0 0 4px', lineHeight: 1.1 }}>{p.title}</h3>
            <p className="text-faint font-mono" style={{ fontSize: 11, margin: 0, letterSpacing: '0.06em' }}>{p.tagline}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// =====================================================================
// YOUTUBE
// =====================================================================
function YouTube() {
  const ref = useReveal();
  const yt = D.youtube;
  return (
    <section id="youtube" ref={ref} style={{ padding: '120px 0', position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64, alignItems: 'start' }} className="yt-grid">
          <div>
            <SectionHead num="03" kicker="YOUTUBE · TEACHING" title={<>I teach the same things <span className="italic accent">I ship.</span></>}
              sub={yt.blurb} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
              {yt.topics.map(t => <span key={t} className="chip">{t}</span>)}
            </div>
            <Magnet><a href={yt.url} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Icon.youtube style={{ width: 14, height: 14 }} /> Watch {yt.handle}
            </a></Magnet>
          </div>

          <div className="reveal reveal-delay-2" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {yt.videos.map((v, i) => (
              <a key={i} href={yt.url} target="_blank" rel="noreferrer" className="glass hover-card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 16, textDecoration: 'none', color: 'inherit' }}>
                <div style={{ width: 140, height: 80, borderRadius: 8, overflow: 'hidden', flexShrink: 0, position: 'relative', background: `linear-gradient(135deg, hsl(${i * 47}, 80%, 30%), hsl(${i * 47 + 60}, 80%, 15%))` }}>
                  {v.thumb && (
                    <img src={v.thumb} alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  )}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent 50%)' }} />
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.18)' }}>
                    <Icon.play style={{ width: 12, height: 12, color: '#fff', marginLeft: 2 }} />
                  </div>
                  <span className="font-mono" style={{ position: 'absolute', bottom: 6, right: 6, fontSize: 10, padding: '2px 5px', background: 'rgba(0,0,0,0.78)', borderRadius: 3, letterSpacing: '0.04em' }}>{v.length}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.3 }}>{v.title}</div>
                  <div className="text-faint font-mono" style={{ fontSize: 11, marginTop: 4, letterSpacing: '0.06em' }}>{v.views} views</div>
                </div>
                <Icon.arrowUR style={{ width: 14, height: 14, color: 'var(--ink-faint)', flexShrink: 0 }} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .yt-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

// =====================================================================
// TOOLS
// =====================================================================
function Tools() {
  const ref = useReveal();
  return (
    <section id="tools" ref={ref} style={{ padding: '120px 0' }}>
      <div className="container">
        <SectionHead num="04" kicker="STACK" title={<>Tools I <span className="italic accent">actually</span> use.</>}
          sub="No résumé padding. Each one is in active rotation." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }} className="tools-grid">
          {D.tools.map((g, i) => (
            <div key={g.group} className="glass reveal" style={{ padding: 28 }}>
              <div className="section-num" style={{ marginBottom: 18 }}>
                <span>{String(i + 1).padStart(2, '0')}</span><span>·</span><span>{g.group.toUpperCase()}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {g.items.map(t => <span key={t} className="chip" style={{ fontSize: 11, padding: '6px 12px' }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 720px) { .tools-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  );
}

// =====================================================================
// CONTACT
// =====================================================================
function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} style={{ padding: '120px 0 80px', position: 'relative' }}>
      <div className="container">
        <div className="glass reveal" style={{ padding: 'clamp(40px, 6vw, 80px)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(125,249,255,0.18), transparent 70%)' }}></div>
          <div className="section-num" style={{ marginBottom: 24, justifyContent: 'center', display: 'inline-flex', position: 'relative' }}>
            <span>05</span><span>·</span><span>CONTACT</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(48px, 8vw, 96px)', margin: '0 0 24px', lineHeight: 0.95, position: 'relative' }}>
            Let's build something <span className="italic accent">unreasonable.</span>
          </h2>
          <p className="text-dim" style={{ fontSize: 18, maxWidth: 580, margin: '0 auto 40px', lineHeight: 1.6, position: 'relative' }}>
            Got an automation that should exist? A site that needs shipping yesterday? A team that needs an AI lead? I read every email.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', position: 'relative', marginBottom: 40 }}>
            <Magnet><a href={`mailto:${D.identity.email}`} className="btn btn-primary"><Icon.mail style={{ width: 14, height: 14 }} /> {D.identity.email}</a></Magnet>
            <Magnet><a href={D.identity.cv} download className="btn"><Icon.download style={{ width: 14, height: 14 }} /> Download CV</a></Magnet>
          </div>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', position: 'relative' }}>
            {[
              { icon: Icon.youtube, href: D.identity.youtube, label: 'YouTube' },
              { icon: Icon.linkedin, href: D.identity.linkedin, label: 'LinkedIn' },
              { icon: Icon.github, href: D.identity.github, label: 'GitHub' },
              { icon: Icon.mail, href: `mailto:${D.identity.email}`, label: 'Email' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                style={{ width: 44, height: 44, borderRadius: 999, border: '1px solid var(--line-strong)', background: 'rgba(255,255,255,0.03)', color: 'var(--ink-dim)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = ''; e.currentTarget.style.borderColor = ''; }}
                aria-label={s.label}>
                <s.icon style={{ width: 16, height: 16 }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// FOOTER
// =====================================================================
function Footer() {
  return (
    <footer style={{ padding: '40px 0', borderTop: '1px solid var(--line)' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="font-mono text-faint" style={{ fontSize: 11, letterSpacing: '0.1em' }}>
          © 2026 ALI AMIN · CRAFTED IN RAWALPINDI
        </div>
        <div className="font-mono text-faint" style={{ fontSize: 11, letterSpacing: '0.1em' }}>
          BUILT WITH <span className="accent">CLAUDE</span> · CARE · AND COFFEE
        </div>
      </div>
    </footer>
  );
}

// =====================================================================
// CASE STUDY MODAL CONTENT
// =====================================================================
function CaseStudy({ item }) {
  if (!item) return null;
  const { kind, data } = item;
  const accent = kind === 'design' ? data.palette?.[1] : 'var(--accent)';

  // Design modal: image gallery only, no text/data
  if (kind === 'design') {
    const imgs = data.images || [];
    return (
      <div style={{ padding: 'clamp(20px, 3vw, 32px)' }}>
        {imgs.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {imgs.map((img, i) => (
              <img key={i} src={img} alt=""
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'var(--radius)', background: 'var(--surface)' }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: 360, borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            {data.palette.map((c, i) => <div key={i} style={{ background: c }} />)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: 'clamp(28px, 4vw, 56px)' }}>
      <div className="font-mono accent" style={{ fontSize: 11, letterSpacing: '0.16em', marginBottom: 16 }}>
        {kind === 'automation' && 'AI · AUTOMATION'}
        {kind === 'web' && 'WEB · DEVELOPMENT'}
        {kind === 'video' && 'VIDEO · MOTION'}
      </div>
      <h2 className="font-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '0 0 12px', lineHeight: 1.05 }}>
        {data.title}
      </h2>
      <p className="text-dim" style={{ fontSize: 18, margin: '0 0 24px' }}>{data.tagline}</p>

      {kind === 'web' && data.link && (
        <div style={{ marginBottom: 28 }}>
          <a href={data.link} target="_blank" rel="noreferrer" className="btn btn-primary">
            Visit live site <Icon.arrowUR style={{ width: 14, height: 14 }} />
          </a>
        </div>
      )}

      {/* hero visual */}
      {data.images && data.images.length > 0 ? (
        <div style={{ marginBottom: 32, borderRadius: 'var(--radius)', overflow: 'hidden' }}>
          {data.images.length === 1 ? (
            <img src={data.images[0]} alt={data.title}
              style={{ width: '100%', height: 300, objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
          ) : (
            <div className="modal-img-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 4 }}>
              <img src={data.images[0]} alt={data.title}
                style={{ width: '100%', height: 280, objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {data.images.slice(1).map((img, i) => (
                  <img key={i} src={img} alt={data.title}
                    style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'top', display: 'block', minHeight: 0, height: `${Math.floor(280 / data.images.slice(1).length)}px` }} />
                ))}
              </div>
              <style>{`@media (max-width: 600px) { .modal-img-grid { grid-template-columns: 1fr !important; } }`}</style>
            </div>
          )}
          {/* Palette swatch strip for design entries */}
          {kind === 'design' && data.palette && (
            <div style={{ display: 'flex', height: 32 }}>
              {data.palette.map((c, i) => (
                <div key={i} style={{ flex: 1, background: c, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="font-mono" style={{ fontSize: 8, color: 'rgba(255,255,255,0.55)', mixBlendMode: 'difference', letterSpacing: '0.08em' }}>{c}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : kind === 'design' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: 200, borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: 32 }}>
          {data.palette.map((c, i) => (
            <div key={i} style={{ background: c, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 12 }}>
              <span className="font-mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', mixBlendMode: 'difference', letterSpacing: '0.1em' }}>{c}</span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ height: 240, borderRadius: 'var(--radius)', background: kind === 'video' ? 'linear-gradient(135deg, #1a0d2e, #06091a)' : 'linear-gradient(135deg, var(--accent-2), var(--surface), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32, position: 'relative', overflow: 'hidden' }}>
          {kind === 'video' && <Icon.play style={{ width: 56, height: 56, color: '#fff' }} />}
          {kind === 'automation' && <NodeGraph />}
          <div className="font-mono" style={{ position: 'absolute', top: 16, left: 20, fontSize: 11, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.6)' }}>// {data.id}</div>
        </div>
      )}

      {/* Metric / stats row */}
      {data.metric && (
        <div style={{ display: 'flex', gap: 32, padding: '24px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', marginBottom: 32 }}>
          <div>
            <div className="font-display" style={{ fontSize: 48, lineHeight: 1, color: accent }}>{data.metric.value}</div>
            <div className="text-faint font-mono" style={{ fontSize: 11, marginTop: 6, letterSpacing: '0.08em' }}>{data.metric.label.toUpperCase()}</div>
          </div>
        </div>
      )}

      {/* Body */}
      {data.summary && (
        <p style={{ fontSize: 19, lineHeight: 1.55, fontFamily: 'var(--display)', margin: '0 0 32px' }}>{data.summary}</p>
      )}

      {data.problem && <CaseBlock label="Problem" body={data.problem} />}
      {data.solution && <CaseBlock label="Solution" body={data.solution} />}
      {data.result && <CaseBlock label="Result" body={data.result} accent />}

      {/* Stack / tools */}
      {(data.stack || data.tools) && (
        <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--line)' }}>
          <div className="font-mono text-faint" style={{ fontSize: 11, letterSpacing: '0.16em', marginBottom: 12 }}>STACK</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(data.stack || data.tools).map(s => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

function CaseBlock({ label, body, accent }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '20px 0', borderBottom: '1px solid var(--line)' }}>
      <div className="font-mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: accent ? 'var(--accent)' : 'var(--ink-faint)', paddingTop: 4 }}>
        {label.toUpperCase()}
      </div>
      <div style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--ink-dim)' }}>{body}</div>
    </div>
  );
}

// Expose
Object.assign(window, {
  Nav, Hero, Marquee, About, WorkIndex, YouTube, Tools, Contact, Footer, CaseStudy,
});

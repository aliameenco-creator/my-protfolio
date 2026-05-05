/* global React */
const { useState, useEffect, useRef, useCallback } = React;

// ===== Hooks =====
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const collect = () => el.matches('.reveal') ? [el, ...el.querySelectorAll('.reveal')] : [...el.querySelectorAll('.reveal')];
    const check = () => {
      const wh = window.innerHeight;
      collect().forEach(n => {
        if (n.classList.contains('in')) return;
        const r = n.getBoundingClientRect();
        // Reveal if: in viewport, OR in first 1.5x viewport from top of doc
        const docTop = r.top + window.scrollY;
        if ((r.top < wh - 60 && r.bottom > 0) || docTop < wh * 1.5) n.classList.add('in');
      });
    };
    const raf = requestAnimationFrame(check);
    const onScroll = () => check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const t1 = setTimeout(check, 120);
    const t2 = setTimeout(check, 500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1); clearTimeout(t2);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return ref;
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return y;
}

// ===== Icons (lightweight inline SVG) =====
const Icon = {
  arrow: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  arrowUR: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 17 17 7M9 7h8v8"/></svg>,
  download: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v13M6 11l6 6 6-6M5 21h14"/></svg>,
  play: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  github: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5z"/></svg>,
  linkedin: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v15H.22zM8 8h4.37v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V23h-4.56v-6.68c0-1.6-.03-3.66-2.23-3.66-2.24 0-2.58 1.74-2.58 3.54V23H8z"/></svg>,
  youtube: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>,
  mail: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  close: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>,
  spark: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2 13.6 8.4 20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z"/></svg>,
  dot: (p) => <svg viewBox="0 0 8 8" {...p}><circle cx="4" cy="4" r="3" fill="currentColor"/></svg>,
  layers: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/></svg>,
  globe: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>,
  brush: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 3v9a3 3 0 0 0 6 0V3"/><path d="M9 21v-3a3 3 0 0 1 6 0v3"/></svg>,
  film: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4M3 12h18"/></svg>,
  bot: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M9 13h.01M15 13h.01M9 17h6"/></svg>,
};

// ===== Magnetic button (subtle pull on hover) =====
function Magnet({ children, strength = 0.25, className = "", ...props }) {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = (e.clientX - cx) * strength;
    const dy = (e.clientY - cy) * strength;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }, [strength]);
  const reset = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform = '';
  }, []);
  return (
    <span ref={ref} className={className} onMouseMove={onMove} onMouseLeave={reset}
      style={{ display: 'inline-block', transition: 'transform 0.4s cubic-bezier(.2,.7,.3,1)' }} {...props}>
      {children}
    </span>
  );
}

// ===== Modal =====
function Modal({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(960px, 96vw)', maxHeight: '90vh', overflow: 'auto',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(180deg, rgba(20,26,60,0.92), rgba(8,12,32,0.92))',
          border: '1px solid var(--line-strong)',
          backdropFilter: 'blur(20px)',
          animation: 'slideUp 0.4s cubic-bezier(.2,.7,.3,1)',
          boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6)',
        }}>
        <button onClick={onClose} aria-label="Close"
          style={{
            position: 'absolute', top: 18, right: 18, width: 36, height: 36,
            borderRadius: 999, border: '1px solid var(--line-strong)',
            background: 'rgba(255,255,255,0.04)', color: 'var(--ink)', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', zIndex: 5,
          }}>
          <Icon.close style={{ width: 16, height: 16 }} />
        </button>
        {children}
      </div>
    </div>
  );
}

// ===== Section heading =====
function SectionHead({ num, kicker, title, sub, align = "left" }) {
  return (
    <div className="reveal" style={{ marginBottom: 56, textAlign: align, maxWidth: 720, marginLeft: align === 'center' ? 'auto' : 0, marginRight: align === 'center' ? 'auto' : 0 }}>
      <div className="section-num" style={{ marginBottom: 16, justifyContent: align === 'center' ? 'center' : 'flex-start', display: 'inline-flex' }}>
        <span>{num}</span><span>·</span><span>{kicker}</span>
      </div>
      <h2 className="font-display" style={{ fontSize: 'clamp(40px, 6vw, 72px)', margin: '0 0 18px', lineHeight: 1.05 }}>
        {title}
      </h2>
      {sub && <p className="text-dim" style={{ fontSize: 17, lineHeight: 1.6, margin: 0, maxWidth: 580 }}>{sub}</p>}
    </div>
  );
}

// Expose
Object.assign(window, {
  useReveal, useScrollY,
  Icon, Magnet, Modal, SectionHead,
});

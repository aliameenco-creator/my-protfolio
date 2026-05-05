/* global React, ReactDOM, PORTFOLIO_DATA, useTweaks, TweaksPanel,
   TweakSection, TweakSlider, TweakColor, TweakToggle, TweakRadio, TweakSelect,
   Nav, Hero, Marquee, About, WorkIndex, YouTube, Tools, Contact, Footer, CaseStudy, Modal */

const { useState, useEffect } = React;

function App() {
  const [t, setTweak] = useTweaks(window.__TWEAKS);
  const [active, setActive] = useState(null); // case study item

  // Apply tweaks to root + body data attrs
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--accent-2', t.accent2);
    r.style.setProperty('--bg', t.bg);
    r.style.setProperty('--surface', t.surface);
    r.style.setProperty('--display', `"${t.displayFont}", serif`);
    r.style.setProperty('--body', `"${t.bodyFont}", system-ui, sans-serif`);
    r.style.setProperty('--mono', `"${t.monoFont}", ui-monospace, monospace`);
    r.style.setProperty('--display-weight', t.displayWeight);

    document.body.dataset.grain = String(!!t.grain);
    document.body.dataset.grid = String(!!t.grid);
    document.body.dataset.auroras = String(!!t.auroras);
    document.body.dataset.scanlines = String(!!t.scanlines);
    document.body.dataset.corners = t.cornerStyle;
    document.body.dataset.cardEffect = t.cardEffect;
    document.body.dataset.cursorGlow = String(!!t.cursorGlow);

    // marquee speed
    const tracks = document.querySelectorAll('.marquee-track');
    tracks.forEach(el => el.style.setProperty('--marquee-duration', `${t.marqueeSpeed}s`));
  }, [t]);

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <WorkIndex onOpen={setActive} />
      <YouTube />
      <Tools />
      <Contact />
      <Footer />

      <Modal open={!!active} onClose={() => setActive(null)}>
        <CaseStudy item={active} />
      </Modal>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakColor label="Accent" value={t.accent} onChange={(v) => setTweak('accent', v)} />
        <TweakColor label="Accent 2" value={t.accent2} onChange={(v) => setTweak('accent2', v)} />
        <TweakColor label="Background" value={t.bg} onChange={(v) => setTweak('bg', v)} />
        <TweakColor label="Surface" value={t.surface} onChange={(v) => setTweak('surface', v)} />

        <TweakSection label="Atmosphere" />
        <TweakToggle label="Auroras" value={t.auroras} onChange={(v) => setTweak('auroras', v)} />
        <TweakToggle label="Grid" value={t.grid} onChange={(v) => setTweak('grid', v)} />
        <TweakToggle label="Grain" value={t.grain} onChange={(v) => setTweak('grain', v)} />
        <TweakToggle label="Scanlines" value={t.scanlines} onChange={(v) => setTweak('scanlines', v)} />
        <TweakToggle label="Cursor glow" value={t.cursorGlow} onChange={(v) => setTweak('cursorGlow', v)} />

        <TweakSection label="Type" />
        <TweakSelect label="Display font" value={t.displayFont}
          options={['Instrument Serif', 'Fraunces', 'Playfair Display', 'EB Garamond', 'Cormorant Garamond', 'Geist']}
          onChange={(v) => setTweak('displayFont', v)} />
        <TweakSelect label="Body font" value={t.bodyFont}
          options={['Geist', 'IBM Plex Sans', 'Manrope', 'DM Sans', 'Space Grotesk']}
          onChange={(v) => setTweak('bodyFont', v)} />
        <TweakSelect label="Mono font" value={t.monoFont}
          options={['Geist Mono', 'IBM Plex Mono', 'JetBrains Mono', 'Space Mono']}
          onChange={(v) => setTweak('monoFont', v)} />
        <TweakSlider label="Display weight" value={t.displayWeight} min={300} max={700} step={100}
          onChange={(v) => setTweak('displayWeight', v)} />

        <TweakSection label="Layout" />
        <TweakRadio label="Corners" value={t.cornerStyle}
          options={['sharp', 'soft', 'round']}
          onChange={(v) => setTweak('cornerStyle', v)} />
        <TweakRadio label="Cards" value={t.cardEffect}
          options={['glass', 'flat', 'outline']}
          onChange={(v) => setTweak('cardEffect', v)} />
        <TweakSlider label="Marquee speed" value={t.marqueeSpeed} min={20} max={120} step={5} unit="s"
          onChange={(v) => setTweak('marqueeSpeed', v)} />
      </TweaksPanel>
    </>
  );
}

// Inject required Google Fonts dynamically (so font tweaks work)
(() => {
  const fonts = ['Fraunces', 'Playfair Display', 'EB Garamond', 'Cormorant Garamond', 'IBM Plex Sans', 'Manrope', 'DM Sans', 'Space Grotesk', 'IBM Plex Mono', 'JetBrains Mono', 'Space Mono'];
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?' + fonts.map(f => `family=${f.replace(/ /g, '+')}:wght@300;400;500;600;700`).join('&') + '&display=swap';
  document.head.appendChild(link);
})();

ReactDOM.createRoot(document.getElementById('app')).render(<App />);

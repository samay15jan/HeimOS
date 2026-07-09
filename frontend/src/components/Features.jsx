import React from 'react';

const FEATURES = [
  {
    glow: 'arch',
    title: 'Arch, Automated',
    desc: 'Hassle-free installation with smart defaults and zero bloat.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 21h3.2l1.7-4.4h6.2L16.8 21H20L12 2zm0 5.8l2.3 6H9.7l2.3-6z" fill="currentColor" /></svg>
    ),
  },
  {
    glow: 'grub',
    title: 'Intervals GRUB Theme',
    desc: 'Dynamic, pywal-powered theming that brings your boot to life.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 4L2 12l6 8M4.5 9h1.5M4.5 15h1.5" /><path d="M16 4l6 8-6 8M19.5 9H18M19.5 15H18" /></svg>
    ),
  },
  {
    glow: 'caelestia',
    title: 'Caelestia Shell',
    desc: 'A modern shell experience crafted for focus and flow.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6l7 6-7 6" /><path d="M14 18h6" /></svg>
    ),
  },
  {
    glow: 'kde',
    title: 'KDE Plasma Bigscreen',
    desc: 'Turn any screen into a beautiful, cinematic experience.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M9 20h6M12 16v4" /></svg>
    ),
  },
  {
    glow: 'docker',
    title: 'Docker Hackintosh',
    desc: 'Run macOS in a container. Simple, isolated, and powerful.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" /><path d="M12 2v20M3 7l9 5 9-5" /></svg>
    ),
  },
];

export default function Features({ aiWaveCanvasRef }) {
  return (
    <section className="features" id="features">
      <div className="section-head reveal">
        <span className="eyebrow">Built for your home</span>
        <h2 className="section-title">Powerful by <em>design.</em><br />Personal by <em>nature.</em></h2>
      </div>

      <div className="feature-grid">
        {FEATURES.map((f) => (
          <article key={f.glow} className="glass-card feature-card tilt-card reveal" data-glow={f.glow}>
            <div className="feature-icon" data-icon={f.glow}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <span className="card-underline" />
          </article>
        ))}
      </div>

      <div className="glass-card ai-card tilt-card reveal">
        <div className="ai-card-left">
          <div className="ai-icon">
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M12 2a4 4 0 0 0-4 4c0 1 .3 1.7.8 2.3A4 4 0 0 0 6 12a4 4 0 0 0 1.5 3.1A4 4 0 0 0 8 19a4 4 0 0 0 4 3 4 4 0 0 0 4-3 4 4 0 0 0 .5-3.9A4 4 0 0 0 18 12a4 4 0 0 0-2.8-3.7c.5-.6.8-1.3.8-2.3a4 4 0 0 0-4-4z" />
              <path d="M12 2v20M9 8h1.5M9 12h1.5M9 16h1.5M13.5 8H15M13.5 12H15M13.5 16H15" />
            </svg>
          </div>
          <div>
            <h3>AI Ready with Ollama</h3>
            <p>Run local AI models seamlessly with Ollama. Private, powerful, and fully under your control.</p>
          </div>
        </div>
        <div className="ai-card-right" aria-hidden="true">
          <canvas id="aiWave" ref={aiWaveCanvasRef} />
        </div>
      </div>
    </section>
  );
}

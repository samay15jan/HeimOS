import React from 'react';

export default function Editions() {
  return (
    <section className="editions" id="editions">
      <div className="section-head reveal">
        <span className="eyebrow">Choose your home</span>
        <h2 className="section-title">Three paths. <em>One home.</em></h2>
        <p className="section-sub">Pick the experience that fits your vision.</p>
      </div>

      <div className="edition-grid">

        <article className="glass-card edition-card edition-server tilt-card reveal">
          <div className="edition-art" />
          <div className="edition-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6l6 5-6 5" /><path d="M13 17h7" /></svg>
          </div>
          <h3>Server</h3>
          <p className="edition-desc">Base Arch with the HeimOS Shell.</p>
          <ul className="edition-list">
            <li>Self-hosting automation</li>
            <li>Immich, Portainer, Jellyfin &amp; more</li>
            <li>Minimal, fast &amp; headless ready</li>
          </ul>
          <button className="edition-cta">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" /></svg>
            Power your infrastructure.
          </button>
        </article>

        <article className="glass-card edition-card edition-minimal tilt-card reveal">
          <div className="edition-art" />
          <div className="edition-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="16" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /></svg>
          </div>
          <h3>Minimal</h3>
          <p className="edition-desc">i3wm with my customizations.</p>
          <ul className="edition-list">
            <li>i3 window manager</li>
            <li>Custom themes &amp; configs</li>
            <li>Lightweight &amp; productive</li>
            <li>Built for speed and control</li>
          </ul>
          <button className="edition-cta">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l9-7 9 7" /><path d="M5 10v9a1 1 0 0 0 1 1h3v-6h6v6h3a1 1 0 0 0 1-1v-9" /></svg>
            Your home. Your workflow.
          </button>
        </article>

        <article className="glass-card edition-card edition-elite tilt-card reveal">
          <div className="edition-art" />
          <div className="edition-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M12 2l2.2 6.8H21l-5.6 4.1 2.1 6.9L12 15.8 6.5 19.8l2.1-6.9L3 8.8h6.8L12 2z" /></svg>
          </div>
          <h3>Elite</h3>
          <p className="edition-desc">The complete HeimOS experience.</p>
          <ul className="edition-list">
            <li>Caelestia-dots ecosystem</li>
            <li>Intervals GRUB Theme</li>
            <li>Deep customization &amp; theming</li>
            <li>Curated for the ultimate setup</li>
          </ul>
          <button className="edition-cta">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8l4 2 5-6 5 6 4-2-2 10H5L3 8z" /></svg>
            For those who want it all.
          </button>
        </article>

      </div>
    </section>
  );
}

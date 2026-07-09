import React from 'react';
import Logo from '../../assets/logo.png'

const VISUALIZER_BARS = 20;

export default function Hero({ refs }) {
  const {
    heroRef, heroArtRef, starsCanvasRef, particlesRef,
    musicCardRef, playBtnRef, iconPlayRef, iconPauseRef, visualizerRef, audioRef,
    githubCardRef, logoTextRef, logoBarsRef, heroSubtitleRef, scrollIndicatorRef,
  } = refs;

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-bg-layer" id="heroParallax">
        <img src="/assets/hero-jalmahal.webp" alt="" className="hero-art" id="heroArt" ref={heroArtRef} />
        <div className="hero-gradient-overlay" />
        <canvas id="starsCanvas" className="stars-canvas" ref={starsCanvasRef} />
        <div className="ripple-overlay" />
        <div className="particles" id="particles" ref={particlesRef} />
      </div>

      {/* Music player card */}
      <div className="glass-card music-card" id="musicCard" ref={musicCardRef}>
        <div className="visualizer" id="visualizer" ref={visualizerRef}>
          {Array.from({ length: VISUALIZER_BARS }).map((_, i) => <span key={i} />)}
        </div>
        <button className="play-btn" id="playBtn" ref={playBtnRef} aria-label="Play ambient track">
          <svg id="iconPlay" ref={iconPlayRef} width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 1.5L12.5 7L2 12.5V1.5Z" fill="currentColor" />
          </svg>
          <svg id="iconPause" ref={iconPauseRef} width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ display: 'none' }}>
            <rect x="2" y="1.5" width="3.2" height="11" rx="0.8" fill="currentColor" />
            <rect x="8.8" y="1.5" width="3.2" height="11" rx="0.8" fill="currentColor" />
          </svg>
        </button>
        <audio ref={audioRef} id="bgAudio" src="https://samay15jan.pages.dev/sources/bg.mp3" preload="none" loop crossOrigin="anonymous" />
      </div>

      {/* GitHub card */}
      <a className="glass-card github-card" id="githubCard" ref={githubCardRef} href="https://github.com/samay15jan/HeimOS" target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.67 5.34-5.21 5.62.41.36.77 1.06.77 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.2.66.79.55 4.51-1.51 7.77-5.77 7.77-10.78C23.02 5.24 18.27.5 12 .5z" />
        </svg>
        <span>Star on GitHub</span>
      </a>

      <div className="hero-content">
        <div className="logo-wrap" id="logoWrap">
          <img
            id="logoBars" ref={logoBarsRef}
            aria-hidden="true"
            src={Logo}
            alt=""
            className="logo-image"
          />
          <h1 className="logo-text" id="logoText" ref={logoTextRef}>Home</h1>
        </div>
        <p className="hero-subtitle" id="heroSubtitle" ref={heroSubtitleRef}>an Arch based operating system</p>
      </div>

      <div className="scroll-indicator" id="scrollIndicator" ref={scrollIndicatorRef}>
        <span className="scroll-pill"><span className="scroll-dot" /></span>
        <span className="scroll-label">Scroll to explore</span>
      </div>
    </section>
  );
}

import React, { useRef, useState } from 'react';
import Loader from './components/Loader.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Editions from './components/Editions.jsx';
import Gallery from './components/Gallery.jsx';
import {
  usePrefersReducedMotion,
  useIntroSequence,
  useCursorFlare,
  useStarfield,
  useParticles,
  useHeroParallax,
  useAudioVisualizer,
  useAIWave,
  useTiltCards,
  useScrollReveal,
} from './hooks/useMotion.js';

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [loaderDone, setLoaderDone] = useState(false);

  // Loader
  const loaderRef = useRef(null);
  const loaderMarkRef = useRef(null);

  // Cursor flare
  const flareRef = useRef(null);

  // Hero
  const heroRef = useRef(null);
  const heroArtRef = useRef(null);
  const starsCanvasRef = useRef(null);
  const particlesRef = useRef(null);
  const musicCardRef = useRef(null);
  const playBtnRef = useRef(null);
  const iconPlayRef = useRef(null);
  const iconPauseRef = useRef(null);
  const visualizerRef = useRef(null);
  const audioRef = useRef(null);
  const githubCardRef = useRef(null);
  const logoTextRef = useRef(null);
  const logoBarsRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  // Features
  const aiWaveCanvasRef = useRef(null);

  // Loader + logo morph intro
  useIntroSequence({
    reduced,
    loaderRef,
    loaderMarkRef,
    textRef: logoTextRef,
    barsRef: logoBarsRef,
    subtitleRef: heroSubtitleRef,
    scrollIndRef: scrollIndicatorRef,
    musicCardRef,
    githubCardRef,
    onLoaderDone: () => setLoaderDone(true),
  });

  useCursorFlare(flareRef, reduced);
  useStarfield(starsCanvasRef, heroRef, reduced);
  useParticles(particlesRef, reduced);
  useHeroParallax(heroArtRef, heroRef, reduced);
  useAudioVisualizer({ btnRef: playBtnRef, audioRef, barsContainerRef: visualizerRef, iconPlayRef, iconPauseRef });
  useAIWave(aiWaveCanvasRef, reduced);
  useTiltCards(reduced, [loaderDone]);
  useScrollReveal([loaderDone]);

  const heroRefs = {
    heroRef, heroArtRef, starsCanvasRef, particlesRef,
    musicCardRef, playBtnRef, iconPlayRef, iconPauseRef, visualizerRef, audioRef,
    githubCardRef, logoTextRef, logoBarsRef, heroSubtitleRef, scrollIndicatorRef,
  };

  return (
    <>
      <Loader ref={loaderRef} markRef={loaderMarkRef} />

      <div className="cursor-flare" id="cursorFlare" ref={flareRef} />

      <div className="grain" />
      <div className="vignette" />

      <Hero refs={heroRefs} />
      <Features aiWaveCanvasRef={aiWaveCanvasRef} />
      <Editions />
      <Gallery />
    </>
  );
}

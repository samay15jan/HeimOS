import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Detects prefers-reduced-motion once on mount (matches script.js behaviour). */
export function usePrefersReducedMotion() {
  const ref = useRef(false);
  ref.current = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  return ref.current;
}

/**
 * Loader intro timeline, followed by the "Home -> Heim -> HeimOS" logo morph.
 * Mirrors the two chained IIFEs in script.js (loader + logo morph).
 */
export function useIntroSequence({
  reduced,
  loaderRef,
  loaderMarkRef,
  textRef,
  barsRef,
  subtitleRef,
  scrollIndRef,
  musicCardRef,
  githubCardRef,
  onLoaderDone,
}) {
  useEffect(() => {
    const loader = loaderRef.current;
    const mark = loaderMarkRef.current;
    const text = textRef.current;
    const bars = barsRef.current;
    const subtitle = subtitleRef.current;
    const scrollInd = scrollIndRef.current;
    const musicCard = musicCardRef.current;
    const githubCard = githubCardRef.current;

    const startHeroText = () => {
      if (!text) return;
      const tl = gsap.timeline();
      tl.from(text, { y: 26, duration: 0.45, ease: 'power3.out' }, 0)
        .to(bars, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0.05)
        .to({}, { duration: 0.22 }) // hold "Home"
        .to(text, {
          filter: 'blur(9px)', scale: 1.06, duration: 0.18, ease: 'power2.in',
          onComplete: () => { text.textContent = 'Heim'; },
        })
        .to(text, { filter: 'blur(0px)', scale: 1, duration: 0.26, ease: 'power3.out' })
        .to({}, { duration: 0.2 }) // hold "Heim"
        .to(text, {
          filter: 'blur(9px)', scale: 1.06, duration: 0.18, ease: 'power2.in',
          onComplete: () => { text.innerHTML = 'Heim<span class="accent">OS</span>'; },
        })
        .to(text, { filter: 'blur(0px)', scale: 1, duration: 0.3, ease: 'power3.out' })
        .to(bars, { opacity: 0, height: 0, duration: 0.25, ease: 'power2.in' }, '-=0.12')
        .to(subtitle, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.1')
        .from(subtitle, { y: 14, duration: 0.5, ease: 'power3.out' }, '<')
        .to(musicCard, { opacity: 1, duration: 0.45, ease: 'power2.out' }, '-=0.3')
        .from(musicCard, { y: -14, duration: 0.45, ease: 'power2.out' }, '<')
        .to(githubCard, { opacity: 1, duration: 0.45, ease: 'power2.out' }, '<')
        .from(githubCard, { y: -14, duration: 0.45, ease: 'power2.out' }, '<')
        .to(scrollInd, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.15');
    };

    if (!loader) return;

    if (reduced) {
      loader.style.display = 'none';
      if (text) text.innerHTML = 'Heim<span class="accent">OS</span>';
      onLoaderDone && onLoaderDone();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        loader.style.display = 'none';
        onLoaderDone && onLoaderDone();
        startHeroText();
      },
    });
    tl.to(mark, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
      .to({}, { duration: 0.2 })
      .to(mark, { opacity: 0, scale: 0.8, duration: 0.1, ease: 'power2.in' })
      .to(loader, { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, '-=0.25');

    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
}

/** Cursor flare that trails the pointer and expands over interactive elements. */
export function useCursorFlare(flareRef, reduced) {
  useEffect(() => {
    const flare = flareRef.current;
    if (!flare || reduced) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let shown = false;
    let rafId;

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { flare.classList.add('active'); shown = true; }
    };
    const onDown = () => flare.classList.add('expand');
    const onUp = () => flare.classList.remove('expand');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    const hoverEls = document.querySelectorAll('a, button, .glass-card');
    const onEnter = () => flare.classList.add('expand');
    const onLeave = () => flare.classList.remove('expand');
    hoverEls.forEach((el) => {
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointerleave', onLeave);
    });

    function raf() {
      cx += (mx - cx) * 0.14;
      cy += (my - cy) * 0.14;
      flare.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(raf);
    }
    raf();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      hoverEls.forEach((el) => {
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
      });
    };
  }, [flareRef, reduced]);
}

/** Hero starfield + occasional shooting stars, drawn on a canvas. */
export function useStarfield(canvasRef, heroRef, reduced) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    let w, h, dpr;
    const stars = [];
    const shooting = [];
    let rafId;
    let shootTimer = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars.length = 0;
      const count = Math.floor((w * h) / 9000);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.65,
          r: Math.random() * 1.2 + 0.2,
          tw: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.005,
        });
      }
    }
    window.addEventListener('resize', resize);
    resize();

    function spawnShooting() {
      shooting.push({
        x: Math.random() * w,
        y: -20,
        len: Math.random() * 60 + 40,
        speed: Math.random() * 3 + 3,
        life: 0,
        maxLife: Math.random() * 40 + 60,
      });
    }

    function tick() {
      if (!reduced) {
        ctx.clearRect(0, 0, w, h);
        stars.forEach((s) => {
          s.tw += s.speed;
          const a = 0.35 + Math.sin(s.tw) * 0.35;
          ctx.beginPath();
          ctx.fillStyle = `rgba(255,255,255,${Math.max(0, a)})`;
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        shootTimer++;
        if (shootTimer > 140) { spawnShooting(); shootTimer = 0; }
        for (let i = shooting.length - 1; i >= 0; i--) {
          const s = shooting[i];
          s.y += s.speed; s.life++;
          const alpha = 1 - s.life / s.maxLife;
          if (alpha <= 0 || s.y > h) { shooting.splice(i, 1); continue; }
          const grad = ctx.createLinearGradient(s.x, s.y - s.len, s.x, s.y);
          grad.addColorStop(0, 'rgba(255,220,180,0)');
          grad.addColorStop(1, `rgba(255,220,180,${alpha * 0.85})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - s.len);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef, heroRef, reduced]);
}

/** Injects floating dust/ember particles into the hero background. */
export function useParticles(containerRef, reduced) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduced) return;
    const n = window.innerWidth < 720 ? 14 : 26;
    const created = [];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = Math.random() * 3 + 1;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
      const dur = Math.random() * 14 + 12;
      p.style.animationDuration = dur + 's';
      p.style.animationDelay = (Math.random() * dur) + 's';
      container.appendChild(p);
      created.push(p);
    }
    return () => created.forEach((p) => p.remove());
  }, [containerRef, reduced]);
}

/** Hero art parallax reacting to scroll position and pointer movement. */
export function useHeroParallax(artRef, heroRef, reduced) {
  useEffect(() => {
    const art = artRef.current;
    const hero = heroRef.current;
    if (!art || !hero || reduced) return;

    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        art.style.setProperty('--py', (y * 0.12) + 'px');
      }
    };
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: nx * 14, duration: 1.2, ease: 'power2.out', overwrite: 'auto',
        onUpdate: () => art.style.setProperty('--px', obj.v + 'px'),
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    hero.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('scroll', onScroll);
      hero.removeEventListener('pointermove', onPointerMove);
    };
  }, [artRef, heroRef, reduced]);
}

/** Ambient track playback with a live frequency-driven visualizer. */
export function useAudioVisualizer({ btnRef, audioRef, barsContainerRef, iconPlayRef, iconPauseRef }) {
  const stateRef = useRef({ ctxAudio: null, analyser: null, dataArr: null, source: null, playing: false, rafId: null });

  useEffect(() => {
    const btn = btnRef.current;
    const audioEl = audioRef.current;
    if (!btn || !audioEl) return;

    const getBars = () => Array.from(barsContainerRef.current?.querySelectorAll('span') ?? []);

    function buildAudioGraph() {
      const st = stateRef.current;
      st.ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
      st.analyser = st.ctxAudio.createAnalyser();
      st.analyser.fftSize = 64;
      st.analyser.smoothingTimeConstant = 0.8;
      st.dataArr = new Uint8Array(st.analyser.frequencyBinCount);
      st.source = st.ctxAudio.createMediaElementSource(audioEl);
      st.source.connect(st.analyser);
      st.analyser.connect(st.ctxAudio.destination);
    }

    function draw() {
      const st = stateRef.current;
      const bars = getBars();
      st.analyser.getByteFrequencyData(st.dataArr);
      const step = Math.max(1, Math.floor(st.dataArr.length / bars.length));
      bars.forEach((b, i) => {
        const v = st.dataArr[i * step] / 255;
        b.style.height = Math.max(4, v * 24 + Math.random() * 2) + 'px';
      });
      st.rafId = requestAnimationFrame(draw);
    }

    function idleDraw() {
      getBars().forEach((b) => { b.style.height = '4px'; });
    }

    const onClick = async () => {
      const st = stateRef.current;
      if (!st.ctxAudio) buildAudioGraph();
      if (st.ctxAudio.state === 'suspended') await st.ctxAudio.resume();

      st.playing = !st.playing;
      if (iconPlayRef.current) iconPlayRef.current.style.display = st.playing ? 'none' : 'block';
      if (iconPauseRef.current) iconPauseRef.current.style.display = st.playing ? 'block' : 'none';
      btn.setAttribute('aria-label', st.playing ? 'Pause ambient track' : 'Play ambient track');

      if (st.playing) {
        try { await audioEl.play(); } catch (err) { /* autoplay/network restrictions */ }
        draw();
      } else {
        audioEl.pause();
        cancelAnimationFrame(st.rafId);
        setTimeout(idleDraw, 250);
      }
    };

    btn.addEventListener('click', onClick);
    return () => {
      btn.removeEventListener('click', onClick);
      cancelAnimationFrame(stateRef.current.rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Soft animated dot-wave rendered behind the "AI Ready" card. */
export function useAIWave(canvasRef, reduced) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    let w, h, dpr, rafId;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    const dots = [];
    const cols = 46, rows = 7;
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        dots.push({ x, y, phase: Math.random() * Math.PI * 2 });
      }
    }
    let t = 0;
    function draw() {
      t += 0.018;
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        const px = (d.x / (cols - 1)) * w;
        const baseY = h * 0.55;
        const wave = Math.sin(t + d.x * 0.35) * (h * 0.28) * Math.sin(d.x / cols * Math.PI);
        const py = baseY + wave + (d.y - rows / 2) * 4;
        const alpha = 0.15 + Math.abs(Math.sin(t * 0.6 + d.phase)) * 0.35;
        ctx.beginPath();
        ctx.fillStyle = `rgba(167,139,250,${alpha})`;
        ctx.arc(px, py, 1.4, 0, Math.PI * 2);
        ctx.fill();
      });
      rafId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef, reduced]);
}

/** Cursor-reactive 3D tilt + directional glow for any `.tilt-card` in the DOM. */
export function useTiltCards(reduced, deps = []) {
  useEffect(() => {
    if (reduced) return;
    const cards = document.querySelectorAll('.tilt-card');
    const MAX_ROT = 7;
    const cleanups = [];

    cards.forEach((card) => {
      let raf = null;
      function onMove(e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty('--mx', (x * 100) + '%');
          card.style.setProperty('--my', (y * 100) + '%');
          card.style.setProperty('--rx', ((x - 0.5) * MAX_ROT * 2) + 'deg');
          card.style.setProperty('--ry', (-(y - 0.5) * MAX_ROT * 2) + 'deg');
        });
      }
      const onEnter = () => card.classList.add('tilting');
      const onLeave = () => {
        card.classList.remove('tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      };
      card.addEventListener('pointerenter', onEnter);
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('pointerenter', onEnter);
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}

/** GSAP ScrollTrigger reveal for `.reveal`, `.feature-card`, `.edition-card`. */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const triggers = [];

    document.querySelectorAll('.reveal').forEach((el) => {
      triggers.push(
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      );
    });

    gsap.utils.toArray('.feature-card').forEach((el, i) => {
      triggers.push(
        gsap.to(el, {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: (i % 5) * 0.07,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      );
    });
    gsap.utils.toArray('.edition-card').forEach((el, i) => {
      triggers.push(
        gsap.to(el, {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: i * 0.09,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      );
    });

    return () => {
      triggers.forEach((tw) => tw.scrollTrigger && tw.scrollTrigger.kill());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

'use client';
import { useEffect, useRef } from 'react';
import { socials } from '../data/site';

export default function Hero() {
  const heroRef = useRef(null), cvRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current, cv = cvRef.current, cx = cv.getContext('2d');
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const L = [...hero.querySelectorAll('.omy span')];
    let W, H, pts = [], m = { x: -999, y: -999 }, raf;
    const themeObserver = new MutationObserver(() => { if (rm) draw(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const size = () => {
      const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = r.width * dpr; cv.height = r.height * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      W = r.width; H = r.height; pts = [];
      const g = 34; for (let y = g / 2; y < H; y += g) for (let x = g / 2; x < W; x += g) pts.push([x, y]);
      if (rm) draw();
    };
    const draw = () => {
      cx.clearRect(0, 0, W, H);
      const particleColor = document.documentElement.dataset.theme === 'light' ? 'rgba(26,25,32,.14)' : 'rgba(236,233,226,.14)';
      for (const [p, q] of pts) {
        const dx = p - m.x, dy = q - m.y, d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 180);
        cx.fillStyle = f > 0 ? `rgba(${122 - f * 60 | 0},${92 + f * 50 | 0},255,${.25 + f * .75})` : particleColor;
        cx.beginPath(); cx.arc(p + dx / (d || 1) * f * 14, q + dy / (d || 1) * f * 14, 1.2 + f * 3, 0, 6.3); cx.fill();
      }
      if (!rm) raf = requestAnimationFrame(draw);
    };
    const move = e => {
      const r = hero.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top;
      if (rm) draw();
      L.forEach(s => { const b = s.getBoundingClientRect(); s.style.transform = `translate(${(e.clientX - b.left - b.width / 2) / innerWidth * -26}px,${(e.clientY - b.top - b.height / 2) / innerHeight * -26}px)`; });
    };
    const leave = () => { m.x = m.y = -999; L.forEach(s => (s.style.transform = '')); if (rm) draw(); };
    size(); draw();
    addEventListener('resize', size); hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave);
    return () => { themeObserver.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); };
  }, []);

  return (
    <header id="hero" ref={heroRef}>
      <canvas id="bg" ref={cvRef} aria-hidden="true" />
      <div className="hg">
        <div>
          <h1 className="omy" aria-label="RYQ"><span>R</span><span>Y</span><span>Q</span></h1>
          <div className="roles">BSIT STUDENT<br />ASPIRING SOFTWARE DEVELOPER</div>
          <p className="intro">Exploring technology, building solutions, and turning ideas into meaningful digital experiences.</p>
          <div className="cta"><a className="btn pri" href="/resume.pdf" target="_blank" rel="noopener noreferrer">View resume</a><a className="btn" href="#contact">Contact me</a></div>
          <div className="soc">{socials.map(s => <a key={s.name} href={s.href}>{s.name}</a>)}</div>
        </div>
      </div>
    </header>
  );
}

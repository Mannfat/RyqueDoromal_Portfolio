'use client';
import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/portfolio';

function Stage({ p }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false), [rain, setRain] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: .3 });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  const tilt = e => {
    const el = ref.current, r = el.getBoundingClientRect();
    el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 5 + 'deg');
    el.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 5 + 'deg');
  };
  const reset = () => { ref.current.style.setProperty('--ry', '0deg'); ref.current.style.setProperty('--rx', '0deg'); };
  return (
    <div ref={ref} className={`stage${seen ? ' in' : ''}${rain ? ' rain' : ''}`} onPointerMove={tilt} onPointerLeave={reset}>
      <div dangerouslySetInnerHTML={{ __html: p.v() }} />
      {p.t === 'Rain Detection System' && (
        <button className="tgl" aria-pressed={rain} onClick={() => setRain(!rain)}>{rain ? 'Stop rain' : 'Simulate rain'}</button>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <div id="cases">
      {projects.map(p => (
        <article className="case" key={p.t}>
          <Stage p={p} />
          <div>
            <p className="cat">{p.cat}</p><h3>{p.t}</h3><p>{p.d}</p>
            <div className="tags">{p.tags.map(x => <span key={x}>{x}</span>)}</div>
          </div>
        </article>
      ))}
    </div>
  );
}

'use client';
import { useEffect, useRef } from 'react';
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const c = ref.current;
    const move = e => { c.style.opacity = 1; c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; };
    const over = e => c.classList.toggle('h', !!e.target.closest('a,button,summary,.chip'));
    addEventListener('pointermove', move); document.addEventListener('pointerover', over);
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerover', over); };
  }, []);
  return <div id="cur" ref={ref} aria-hidden="true" />;
}

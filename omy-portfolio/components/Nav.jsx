'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
const items = [['about','About'],['stack','Tech stack'],['projects','Projects'],['journey','Journey'],['education','Education'],['certs','Certificates'],['contact','Contact'],['journal','Journal']];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState('dark');
  const pathname = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);
  useEffect(() => {
    const savedTheme = window.localStorage.getItem('ryq-theme');
    const initialTheme = savedTheme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);
  }, []);
  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem('ryq-theme', nextTheme);
    setTheme(nextTheme);
    setOpen(false);
  }
  return (
    <nav className={open ? 'open' : ''} aria-label="Main">
      <span className="logo">RYQ</span>
      <button className="burger" aria-expanded={open} aria-controls="lk" onClick={() => setOpen(!open)}>Menu</button>
      <div className="lk" id="lk">
        {items.map(([id, t]) => {
          const href = id === 'journal' ? '/journal' : `${pathname === '/journal' ? '/' : ''}#${id}`;
          return <a key={id} href={href} className={active === id || (id === 'journal' && pathname === '/journal') ? 'on' : ''} onClick={() => setOpen(false)}>{t}</a>;
        })}
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'light'}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {theme === 'dark' ? (
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </>
            )}
          </svg>
        </button>
      </div>
    </nav>
  );
}

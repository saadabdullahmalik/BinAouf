import { useEffect, useState } from 'react';

const PAGES = [
  { id: 'home',     label: 'Home'     },
  { id: 'products', label: 'Products' },
  { id: 'about',    label: 'About Us' },
  { id: 'process',  label: 'Process'  },
  { id: 'contact',  label: 'Contact'  },
];

export default function Nav({ currentPage, onNav, onOpenMobile }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const handler = () => setSolid(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={solid ? 'solid' : ''}>
      <div className="nav-logo" onClick={() => onNav('home')}>
        Bin <span>Aouf</span>
        <span className="nav-logo-dot" />
      </div>

      <ul className="nav-links">
        {PAGES.map(p => (
          <li key={p.id}>
            <button
              className={currentPage === p.id ? 'active-nav' : ''}
              onClick={() => onNav(p.id)}
            >
              {p.label}
            </button>
          </li>
        ))}
        <li>
          <button className="nav-quote-btn" onClick={() => onNav('contact')}>
            Request Quote
          </button>
        </li>
      </ul>

      <div className="burger" onClick={onOpenMobile} aria-label="Open menu">
        <span /><span /><span />
      </div>
    </nav>
  );
}

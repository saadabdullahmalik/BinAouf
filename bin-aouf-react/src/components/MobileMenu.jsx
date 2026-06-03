const PAGES = [
  { id: 'home',     label: 'Home'     },
  { id: 'products', label: 'Products' },
  { id: 'about',    label: 'About'    },
  { id: 'process',  label: 'Process'  },
  { id: 'contact',  label: 'Contact'  },
];

export default function MobileMenu({ open, onClose, onNav }) {
  const go = (id) => { onNav(id); onClose(); };
  return (
    <div className={`mobile-menu${open ? ' open' : ''}`} role="dialog" aria-modal="true">
      <button className="mob-close" onClick={onClose} aria-label="Close menu">✕</button>
      {PAGES.map(p => (
        <button key={p.id} className="mobile-menu-item" onClick={() => go(p.id)}>
          {p.label}
        </button>
      ))}
    </div>
  );
}

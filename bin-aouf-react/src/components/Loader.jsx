import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div id="loader" className={hidden ? 'hide' : ''}>
      <div className="loader-emblem" />
      <div className="loader-logo">Bin <span>Aouf</span></div>
      <div className="loader-sub">Premium Himalayan Salt</div>
      <div className="loader-bar"><div className="loader-fill" /></div>
    </div>
  );
}

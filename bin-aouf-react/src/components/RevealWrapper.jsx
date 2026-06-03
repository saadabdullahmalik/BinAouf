import { useEffect, useRef } from 'react';

export default function RevealWrapper({
  children, className = 'reveal', style, as: Tag = 'div',
  stagger = 0, onClick,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (stagger) el.style.transitionDelay = `${stagger}s`;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          obs.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [stagger]);

  return (
    <Tag ref={ref} className={className} style={style} onClick={onClick}>
      {children}
    </Tag>
  );
}

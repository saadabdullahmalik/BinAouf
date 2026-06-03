const items = [
  'Edible Salt','Animal Lick Salt','Bath and Spa Salt','Salt Décor and Lamps',
  'Bulk Export','ISO Certified','Halal Certified','Worldwide Shipping',
  'Custom Packaging','Private Label',
];

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

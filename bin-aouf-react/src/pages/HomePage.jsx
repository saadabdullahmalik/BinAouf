import Ticker from '../components/Ticker';
import Footer from '../components/Footer';
import RevealWrapper from '../components/RevealWrapper';
import AnimatedCounter from '../components/AnimatedCounter';

const CrystalSVG = () => (
  <svg className="crystal-svg" viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cg1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fdf0e8" stopOpacity=".95"/>
        <stop offset="100%" stopColor="#e8c4a0" stopOpacity=".7"/>
      </linearGradient>
      <linearGradient id="cg2" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c47058" stopOpacity=".9"/>
        <stop offset="100%" stopColor="#8a3a28" stopOpacity=".8"/>
      </linearGradient>
      <linearGradient id="cg3" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#e8d0b8" stopOpacity=".85"/>
        <stop offset="100%" stopColor="#d4a882" stopOpacity=".6"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <polygon points="150,20 260,100 260,260 150,340 40,260 40,100" fill="url(#cg1)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
    <polygon points="150,20 260,100 150,160" fill="url(#cg2)" opacity=".7"/>
    <polygon points="150,20 40,100 150,160" fill="url(#cg3)" opacity=".6"/>
    <polygon points="40,100 260,100 150,160" fill="rgba(255,255,255,0.18)"/>
    <polygon points="40,100 150,160 40,260" fill="url(#cg2)" opacity=".5"/>
    <polygon points="260,100 260,260 150,160" fill="url(#cg1)" opacity=".4"/>
    <polygon points="150,160 260,260 150,340 40,260" fill="url(#cg3)" opacity=".6"/>
    {[[90,80,3,'2s'],[210,120,2,'1.5s'],[150,50,2.5,'2.5s'],[70,200,1.5,'3s'],[230,250,2,'2.2s']].map(([cx,cy,r,dur],i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="white" opacity=".8" filter="url(#glow)">
        <animate attributeName="opacity" values="0.8;0.15;0.8" dur={dur} repeatCount="indefinite"/>
      </circle>
    ))}
  </svg>
);

const categories = [
  { id:'edible', icon:'🧂', name:'Edible Salt',      desc:'Fine grain, coarse, iodized and gourmet cooking salt for retail and food industry.', bg:'linear-gradient(155deg,#e89a7a,#7a3020)' },
  { id:'animal', icon:'🐄', name:'Animal Lick Salt',  desc:'Natural mineral blocks for cattle, horses, sheep and goats.',                          bg:'linear-gradient(155deg,#c47058,#5c2318)' },
  { id:'bath',   icon:'🛁', name:'Bath & Spa Salt',   desc:'Therapeutic bath salts, body scrubs, foot soaks and spa gift sets.',                     bg:'linear-gradient(155deg,#e8b090,#7a3828)', wide:true },
  { id:'decor',  icon:'🕯️', name:'Décor & Lamps',     desc:'Hand-carved salt lamps, tea light holders, cooking slabs and artisan décor pieces.',     bg:'linear-gradient(155deg,#d4876b,#5c2318)', wide:true },
  { id:'custom', icon:'🎨', name:'Custom & Bulk',     desc:'Private label, container orders and mixed consignments.',                                 bg:'linear-gradient(155deg,#c9a96e,#5c2318)' },
];

const whyCards = [
  { icon:'🏭', n:'01', title:'Direct from Source',    desc:'We source directly from Khewra, Warcha and Kalabagh mines. No middlemen, better pricing, guaranteed purity.' },
  { icon:'🔬', n:'02', title:'Lab Tested Every Batch', desc:'Every batch independently tested for NaCl purity, 84 trace minerals, and heavy metals before shipment.' },
  { icon:'📦', n:'03', title:'Custom Private Label',   desc:'Full private label service. Your brand, your packaging design, our salt. Low MOQ for startups.' },
  { icon:'🚢', n:'04', title:'Global Export Ready',    desc:'FOB Karachi or CIF to any port. Full documentation including COA, Halal cert and phytosanitary.' },
];

const testimonials = [
  { init:'M', quote:'"Bin Aouf has been our go-to supplier for two years. Consistent quality, excellent packaging, and smooth shipping every time."', name:'Marcus Weber',    loc:'Health Foods Distributor · Germany 🇩🇪' },
  { init:'S', quote:'"We import their bath salts and décor lamps for our spa chain. The quality is exceptional and our customers absolutely love it."', name:'Sarah Mitchell',  loc:'Spa Chain Owner · United States 🇺🇸' },
  { init:'A', quote:'"Bin Aouf provided custom packaging with our logo and competitive bulk pricing on animal lick blocks. Highly recommended!"',       name:'Ahmed Al-Rashidi', loc:'Agricultural Supplies · UAE 🇦🇪' },
];

export default function HomePage({ onNav, onNavProducts }) {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Sourced from Khewra · Warcha · Kalabagh
          </div>
          <h1 className="hero-h1">
            Nature's Purest<br />
            <em>Salt</em> Delivered<br />
            to the World
          </h1>
          <p className="hero-sub">Crafted by Nature. Perfected by Bin Aouf.</p>
          <p className="hero-p">
            Premium Himalayan pink salt, ethically sourced from Pakistan's ancient mines.
            Edible, wellness, décor, and livestock salt for global buyers.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => onNav('products')}>Explore Products →</button>
            <button className="btn-outline" onClick={() => onNav('contact')}>Request a Quote</button>
          </div>
          <div className="hero-divider">
            <div className="hero-stats">
              <div className="hero-stat">
                <AnimatedCounter end={250} suffix="M+" />
                <span className="stat-l">Years Old Salt</span>
              </div>
              <div className="hero-stat">
                <AnimatedCounter end={98} suffix="%" />
                <span className="stat-l">NaCl Purity</span>
              </div>
              <div className="hero-stat">
                <AnimatedCounter end={40} suffix="+" />
                <span className="stat-l">Countries Served</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-visual">
            <div className="hero-visual-overlay" />
            <div className="hero-circles">
              <div className="hc hc1" /><div className="hc hc2" /><div className="hc hc3" />
            </div>
            <div className="crystal-wrap"><CrystalSVG /></div>
          </div>
          <div className="hero-badge-strip">
            {['ISO 22000','Halal Certified','FDA Compliant','40+ Countries'].map(item => (
              <div key={item} className="hbs-item"><span className="hbs-icon">◆</span>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <Ticker />

      {/* ── CATEGORIES ── */}
      <section className="home-cats">
        <RevealWrapper className="home-cats-header reveal">
          <div className="tag center">Product Categories</div>
          <h2 className="sec-title" style={{marginBottom:'14px'}}>
            Salt in Every<br /><em>Form and Purpose</em>
          </h2>
          <p style={{fontSize:'14px',color:'var(--muted)',maxWidth:'480px',margin:'0 auto 28px',fontWeight:300,lineHeight:1.85}}>
            Five complete product ranges sourced directly from Pakistan's finest ancient mines.
          </p>
          <button className="btn-primary" onClick={() => onNav('products')}>View All Products →</button>
        </RevealWrapper>

        <div className="cats-grid">
          {categories.map((cat, i) => (
            <RevealWrapper
              key={cat.id}
              className={`cat-card reveal${cat.wide ? ' wide' : ''}`}
              stagger={i * 0.07}
              onClick={() => onNavProducts(cat.id)}
            >
              <div className="cat-img-bg" style={{background: cat.bg}} />
              <div className="cat-overlay" />
              <div className="cat-body">
                <span className="cat-icon">{cat.icon}</span>
                <div className="cat-name">{cat.name}</div>
                <div className="cat-desc">{cat.desc}</div>
                <span className="cat-cta">Explore Range →</span>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      {/* ── WHY ── */}
      <section className="home-why">
        <RevealWrapper style={{textAlign:'center',marginBottom:'4px'}}>
          <div className="tag center">Why Bin Aouf</div>
          <h2 className="sec-title">Your Trusted Himalayan<br /><em>Salt Partner</em></h2>
        </RevealWrapper>
        <div className="why-grid">
          {whyCards.map((c, i) => (
            <RevealWrapper key={i} className="why-card reveal" stagger={i * 0.08}>
              <div className="why-card-number">{c.n}</div>
              <div className="why-icon">{c.icon}</div>
              <div className="why-title">{c.title}</div>
              <div className="why-desc">{c.desc}</div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="home-testi">
        <RevealWrapper style={{textAlign:'center',marginBottom:'52px',position:'relative',zIndex:1}}>
          <div className="tag center light">Client Testimonials</div>
          <h2 className="sec-title white">
            Trusted Globally,<br /><em>Proven by Results</em>
          </h2>
        </RevealWrapper>
        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <RevealWrapper key={i} className="testi-card reveal" stagger={i * 0.1}>
              <div className="stars">★★★★★</div>
              <div className="testi-text">{t.quote}</div>
              <div className="testi-author">
                <div className="testi-avatar">{t.init}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-loc">{t.loc}</div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      <Footer onNav={onNav} onNavProducts={onNavProducts} />
    </>
  );
}

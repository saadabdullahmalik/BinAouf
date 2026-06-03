import Footer from '../components/Footer';
import RevealWrapper from '../components/RevealWrapper';
import AnimatedCounter from '../components/AnimatedCounter';

const stats = [
  { n: 98,  suffix: '%',  label: 'NaCl Purity'       },
  { n: 84,  suffix: '+',  label: 'Trace Minerals'     },
  { n: 40,  suffix: '+',  label: 'Countries Served'   },
  { prefix:'', n: 250, suffix: 'M', label: 'Years Old Salt' },
];

const feats = [
  { icon:'✅', title:'Lab Tested',       desc:'Every batch independently tested for NaCl purity, 84 trace minerals, and heavy metals.' },
  { icon:'📦', title:'Private Label',    desc:'Full private label service with custom packaging design. Low MOQs for new brands.' },
  { icon:'🚢', title:'Global Shipping',  desc:'FOB Karachi or CIF your port. We handle all documentation, customs, and freight.' },
  { icon:'🤝', title:'Dedicated Support',desc:'Assigned account manager via WhatsApp, email, or video call.' },
  { icon:'🏭', title:'Direct Source',    desc:'No middlemen. We purchase directly from miners and run our own processing unit.' },
  { icon:'⚡', title:'Fast Turnaround',  desc:'Standard orders dispatched in 7–15 days. Samples within 3–5 days.' },
];

const timeline = [
  { year:'2008', title:'Founded in Punjab',      desc:'Started as a wholesale supplier of raw Himalayan salt to local distributors.' },
  { year:'2012', title:'First Export',           desc:'Shipped our first container of edible salt to the UAE and Germany.' },
  { year:'2016', title:'Processing Facility',    desc:'Built our own grading, washing, and packaging facility in Sargodha district.' },
  { year:'2019', title:'Décor & Spa Range',      desc:'Expanded into Himalayan salt lamps, bath salts, and wellness products.' },
  { year:'2024', title:'40+ Countries Served',   desc:'Now exporting worldwide with full private label services for international brands.' },
];

const certs = [
  { icon:'🏅', name:'ISO 22000',        desc:'Food Safety Management System certified. Our processing facility meets international food handling standards.' },
  { icon:'🌙', name:'Halal Certified',  desc:'All edible products carry a valid Halal certificate, suitable for Muslim-majority markets worldwide.' },
  { icon:'🇺🇸', name:'FDA Compliant',  desc:'Our edible salt products comply with US FDA food safety regulations for North American distribution.' },
  { icon:'🌿', name:'Natural & Organic', desc:'No additives, no artificial colouring, no anti-caking agents. Pure as nature intended.' },
];

const mines = [
  { n:'01', icon:'⛰️', name:'Khewra Salt Mine',   loc:'📍 Jhelum District, Punjab',    desc:'The second largest salt mine on Earth and most famous source of Himalayan pink salt. Primary source for edible salt, décor lamps, and bath salt ranges.',          stats:[['600M','Tons Reserve'],['365m','Depth'],['82','Tunnels']] },
  { n:'02', icon:'🏔️', name:'Warcha Salt Mine',   loc:'📍 Sargodha District, Punjab',  desc:'Known for deep red crystals with up to 99% NaCl content. Primary source for food-grade iodized salt and high-purity animal lick blocks.',                         stats:[['99%','NaCl Purity'],['Deep','Red Crystal'],['Food','Grade']] },
  { n:'03', icon:'💎', name:'Kalabagh Salt Mine',  loc:'📍 Mianwali District, Punjab',  desc:'Situated along the Indus River, prized for livestock nutrition and specialty food applications. Primary source for animal lick blocks.',                            stats:[['84+','Minerals'],['Rock','Salt Grade'],['Indus','Region']] },
];

export default function AboutPage({ onNav, onNavProducts }) {
  return (
    <>
      <div className="about-banner">
        <div className="tag">Who We Are</div>
        <h1 className="sec-title white">Born from the<br /><em>Mountains of Pakistan</em></h1>
        <p style={{marginTop:'14px'}}>Bin Aouf is a Pakistan-based exporter of premium Himalayan salt products, sourcing directly from Khewra, Warcha, and Kalabagh since 2008.</p>
      </div>

      <div className="about-split">
        <RevealWrapper className="about-split-left reveal-l">
          <div className="tag">Our Mission</div>
          <h2 className="sec-title" style={{fontSize:'clamp(24px,3vw,40px)',marginBottom:'20px'}}>
            Bringing Pakistan's<br /><em>Mineral Heritage</em> to the World
          </h2>
          <p>Bin Aouf was founded by a family with deep roots in the salt trade. Over 15 years, we have grown from a local wholesale supplier into a fully integrated Himalayan salt exporter, operating our own processing facility and shipping to 40+ countries worldwide.</p>
          <p>Our mission is simple: deliver the purest, most authentic Himalayan salt products on earth, with integrity, transparency, and quality that speaks for itself.</p>
          <div className="about-boxes">
            {stats.map((s, i) => (
              <div key={i} className="about-box">
                <AnimatedCounter end={s.n} suffix={s.suffix} prefix={s.prefix || ''} />
                <div className="ab-l">{s.label}</div>
              </div>
            ))}
          </div>
        </RevealWrapper>

        <RevealWrapper className="about-split-right reveal-r">
          <div className="tag">Why Choose Us</div>
          <h2 className="sec-title" style={{fontSize:'clamp(24px,3vw,40px)',marginBottom:'20px'}}>
            Quality You Can<br /><em>Trust & Verify</em>
          </h2>
          <p>Every product leaving our facility is lab-tested, graded, and packaged to international export standards. We welcome third-party inspections and provide full documentation.</p>
          <div className="feats">
            {feats.map((f, i) => (
              <div key={i} className="feat">
                <div className="feat-icon">{f.icon}</div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>

      <div className="about-story-sec">
        <div className="story-inner">
          <RevealWrapper className="reveal-l">
            <div className="story-card">
              <span className="story-big-icon">⛰️</span>
              <div className="story-caption">Khewra Salt Mines</div>
              <div className="story-sub">Punjab, Pakistan · 2nd Largest in the World</div>
              <div className="story-body">
                From deep within the ancient Himalayan salt range, we bring nature's finest mineral treasure to the world — untouched, unprocessed, and full of life-giving minerals.
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper className="reveal-r">
            <div className="tag">Our Journey</div>
            <h2 className="sec-title" style={{fontSize:'clamp(26px,3vw,42px)',marginBottom:'20px'}}>
              A Legacy of<br /><em>Salt & Trust</em>
            </h2>
            <p style={{fontSize:'14px',color:'var(--muted)',lineHeight:1.9,fontWeight:300,marginBottom:'14px'}}>
              Bin Aouf began as a small family operation supplying local markets in Punjab. Over the years, we grew our expertise, invested in modern processing facilities, and began exporting to international buyers worldwide.
            </p>
            <div className="timeline">
              {timeline.map((tl, i) => (
                <div key={i} className="tl-item">
                  <div className="tl-year">{tl.year}</div>
                  <div className="tl-text"><h5>{tl.title}</h5><p>{tl.desc}</p></div>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </div>

      <div className="certs-sec">
        <RevealWrapper style={{textAlign:'center'}}>
          <div className="tag center light">Our Credentials</div>
          <h2 className="sec-title white" style={{textAlign:'center'}}>Certified, Tested &<br /><em>Globally Compliant</em></h2>
        </RevealWrapper>
        <div className="certs-grid">
          {certs.map((c, i) => (
            <RevealWrapper key={i} className="cert-card reveal" stagger={i * 0.08}>
              <div className="cert-icon">{c.icon}</div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-desc">{c.desc}</div>
            </RevealWrapper>
          ))}
        </div>
      </div>

      <div className="mines-sec">
        <RevealWrapper style={{textAlign:'center'}}>
          <div className="tag center">Our Salt Sources</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>Three World-Class<br /><em>Mine Sources</em></h2>
        </RevealWrapper>
        <div className="mines-grid">
          {mines.map((m, i) => (
            <RevealWrapper key={i} className="mine-card reveal" stagger={i * 0.1}>
              <div className="mine-bg-n">{m.n}</div>
              <span className="mine-icon">{m.icon}</span>
              <div className="mine-name">{m.name}</div>
              <div className="mine-loc">{m.loc}</div>
              <div className="mine-desc">{m.desc}</div>
              <div className="mine-stats">
                {m.stats.map(([n, l], j) => (
                  <div key={j} className="mine-stat">
                    <span className="mine-stat-n">{n}</span>
                    <div className="mine-stat-l">{l}</div>
                  </div>
                ))}
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>

      <Footer onNav={onNav} onNavProducts={onNavProducts} />
    </>
  );
}

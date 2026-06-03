import Footer from '../components/Footer';
import RevealWrapper from '../components/RevealWrapper';

const steps = [
  { n:'01', icon:'⛏️', title:'Mine & Extract', desc:'Raw salt carefully extracted using hand tools and controlled methods to preserve crystal integrity.' },
  { n:'02', icon:'🔄', title:'Wash & Grade',   desc:'Salt crystals are washed with purified water, sorted, and graded by size and colour.' },
  { n:'03', icon:'🔬', title:'Lab Test',        desc:'Every batch independently tested for NaCl purity, 84 trace minerals, heavy metals, and microbiology.' },
  { n:'04', icon:'📦', title:'Pack & Brand',    desc:'Products packed in your specified packaging with custom branding, labels, and batch codes.' },
  { n:'05', icon:'✈️', title:'Ship Worldwide',  desc:'Shipped via sea, air, or land with full export documentation and real-time logistics tracking.' },
];

const details = [
  { n:'01', icon:'⛏️', title:'Extraction & Mining',   desc:'Our mining operations at Khewra, Warcha, and Kalabagh follow strict ethical and environmental standards.', list:['Room-and-pillar mining method','Skilled miners with 20+ years experience','Three mine sources for different grades'] },
  { n:'02', icon:'🏭', title:'Processing & Grading',  desc:'At our Sargodha facility, raw salt is washed, dried, then crushed and sieved to consistent particle sizes.', list:['Purified water washing only','Sieving: 0–1mm up to 20mm+','Separate food-grade and décor lines'] },
  { n:'03', icon:'🔬', title:'Laboratory Testing',    desc:'Before any batch is packaged, it undergoes comprehensive testing at our in-house and independent certified lab.', list:['NaCl purity minimum 97%','84 trace mineral ICP analysis','Heavy metals within WHO limits','E.coli and Salmonella screening'] },
  { n:'04', icon:'🎨', title:'Packaging & Branding',  desc:'From bulk sack filling to premium retail gift box assembly with custom labels for private label clients.', list:['Food-grade inner lining for edible products','Custom label design and digital printing','NDA available for brand protection'] },
  { n:'05', icon:'📋', title:'Documentation',         desc:'Complete trade documents for every shipment, experienced with customs across all major markets.', list:['Commercial Invoice and Packing List','COA and MSDS','Phytosanitary and Halal Certificate','Certificate of Origin, SGS on request'] },
  { n:'06', icon:'🚢', title:'Worldwide Shipping',    desc:'Shipping from Port Qasim Karachi via sea freight and Lahore and Karachi airports via air.', list:['FCL and LCL sea freight','Air freight for urgent orders','FOB Karachi, CIF, DDP available','Real-time shipment tracking provided'] },
];

const qChecks = [
  { label:'NaCl Purity Test', detail:'Minimum 97%, typically 98–99% for food grade' },
  { label:'84 Trace Mineral ICP Analysis', detail:'Full mineral profile in COA' },
  { label:'Heavy Metals Screening', detail:'As, Pb, Cd, Hg all within WHO safe limits' },
  { label:'Microbiological Test', detail:'E.coli, Salmonella negative' },
  { label:'Moisture & pH', detail:'Consistent results batch to batch' },
];

const qSteps = [
  { n:'1', title:'Raw Material Inspection',  desc:'All raw salt from mines is visually inspected and batch-sampled before processing.' },
  { n:'2', title:'In-Process Quality Checks',desc:'Grading machines calibrated daily. Sieving and colour sorting checked every 2 hours.' },
  { n:'3', title:'Pre-Packaging Lab Test',   desc:'A sample from every production batch sent to our lab before packaging is approved.' },
  { n:'4', title:'Pre-Shipment Final Check', desc:'Packed cartons randomly opened and inspected for weight, integrity, and labelling.' },
];

export default function ProcessPage({ onNav, onNavProducts }) {
  return (
    <>
      <div className="process-banner">
        <div className="tag">How It Works</div>
        <h1 className="sec-title white">From Ancient Mine<br /><em>to Your Doorstep</em></h1>
        <p style={{marginTop:'14px'}}>Every Bin Aouf product follows a rigorous 5-step journey from hand-picked raw salt inside Pakistan's mines, through our processing facility, quality lab, and packaging centre, to delivery at your port worldwide.</p>
      </div>

      <div className="proc-steps-sec">
        <RevealWrapper style={{textAlign:'center'}}>
          <div className="tag center">The Journey</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>Our 5-Step<br /><em>Process</em></h2>
        </RevealWrapper>
        <RevealWrapper className="proc-steps-grid reveal">
          {steps.map((s, i) => (
            <div key={i} className="proc-step">
              <div className="proc-num">{s.n}</div>
              <span className="proc-step-icon">{s.icon}</span>
              <div className="proc-step-title">{s.title}</div>
              <div className="proc-step-desc">{s.desc}</div>
            </div>
          ))}
        </RevealWrapper>
      </div>

      <div className="proc-detail-sec">
        <div className="proc-detail-grid">
          {details.map((d, i) => (
            <RevealWrapper key={i} className="pdc reveal" stagger={i * 0.07}>
              <div className="pdc-big">{d.n}</div>
              <span className="pdc-icon">{d.icon}</span>
              <div className="pdc-title">{d.title}</div>
              <div className="pdc-desc">{d.desc}</div>
              <ul className="pdc-list">
                {d.list.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </RevealWrapper>
          ))}
        </div>
      </div>

      <div className="quality-sec">
        <div className="quality-inner">
          <RevealWrapper className="quality-visual reveal-l">
            <span className="q-big-icon">🔬</span>
            <h3>Our Quality Promise</h3>
            <p>Every batch of Bin Aouf salt is independently tested before it leaves our facility.</p>
            <div className="q-checks">
              {qChecks.map((qc, i) => (
                <div key={i} className="qc">
                  <div className="qc-icon">✅</div>
                  <div className="qc-text"><strong>{qc.label}:</strong> {qc.detail}</div>
                </div>
              ))}
            </div>
          </RevealWrapper>

          <RevealWrapper className="reveal-r">
            <div className="tag">Quality Assurance</div>
            <h2 className="sec-title" style={{fontSize:'clamp(26px,3vw,42px)',marginBottom:'18px'}}>
              Tested at Every<br /><em>Stage</em>
            </h2>
            <p style={{fontSize:'14px',color:'var(--muted)',lineHeight:1.9,fontWeight:300,marginBottom:'24px'}}>
              We welcome pre-shipment inspection by SGS, Bureau Veritas, or any third-party inspector of your choice at buyer's cost.
            </p>
            <div className="quality-steps">
              {qSteps.map((qs, i) => (
                <div key={i} className="qs">
                  <div className="qs-num">{qs.n}</div>
                  <div className="qs-content"><h5>{qs.title}</h5><p>{qs.desc}</p></div>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </div>

      <Footer onNav={onNav} onNavProducts={onNavProducts} />
    </>
  );
}

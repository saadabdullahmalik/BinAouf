import { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import RevealWrapper from '../components/RevealWrapper';

const TABS = [
  { id:'edible',  label:'🧂 Edible Salt'      },
  { id:'animal',  label:'🐄 Animal Lick'       },
  { id:'bath',    label:'🛁 Bath & Spa'         },
  { id:'decor',   label:'🕯️ Décor & Lamps'     },
  { id:'tiles',   label:'🟫 Salt Tiles'         },
  { id:'bricks',  label:'🧱 Salt Bricks'        },
  { id:'custom',  label:'🎨 Custom & Bulk'      },
];

const PANELS = {
  edible: {
    tag:'Edible Salt Range', title:'Premium Food Grade', titleEm:'Himalayan Salt',
    desc:'Our edible salt line covers everything from ultra-fine table salt to coarse grinder salt and specialty gourmet varieties. All food-grade, ISO 22000 certified, and available with or without iodization.',
    specs:[['NaCl Purity','97 – 99%'],['Trace Minerals','84+ including Mg, K, Ca'],['Certification','ISO 22000, Halal, FDA'],['Iodization','Available on request'],['Min Order','100kg sample / 1 ton bulk'],['Lead Time','7 – 15 days production']],
    items:[
      {bg:'linear-gradient(155deg,#f0c0a0,#c07050)',icon:'🧂',cat:'Best Seller · Food Grade',name:'Fine Grain Table Salt',desc:'Ultra-fine milled Himalayan pink salt for everyday cooking, baking, and table use. No anti-caking agents.',tags:['0–1mm','Food Grade','No Additives']},
      {bg:'linear-gradient(155deg,#e0a888,#b06040)',icon:'⚗️',cat:'Cooking · Grinder Ready',name:'Coarse Himalayan Salt',desc:'Medium to coarse grind, ideal for salt grinders, brining, BBQ rubs, pickling, and gourmet cooking.',tags:['2–5mm','Grinder Ready']},
      {bg:'linear-gradient(155deg,#d4a882,#9b5040)',icon:'💎',cat:'Gourmet · Specialty',name:'Rock Salt Chunks',desc:'Large natural pink salt rocks for high-capacity mill grinders and rustic gourmet presentation.',tags:['5–20mm','Gourmet']},
      {bg:'linear-gradient(155deg,#c9a96e,#8a4828)',icon:'🏷️',cat:'Fortified · Retail',name:'Iodized Himalayan Salt',desc:'Premium Himalayan salt enriched with iodine to meet global health standards.',tags:['Iodized','FDA Compliant']},
      {bg:'linear-gradient(155deg,#e8d0b0,#a07050)',icon:'🎁',cat:'Gift · Premium Retail',name:'Gourmet Salt Gift Set',desc:'A curated set of 3–4 varieties in a premium wooden or kraft gift box.',tags:['Gift Box','Private Label']},
      {bg:'linear-gradient(155deg,#b08060,#6a3818)',icon:'🏗️',cat:'Industrial · Food Processing',name:'Bulk Industrial Salt',desc:'High-volume industrial food-grade salt in 25kg, 50kg PP woven bags or 1-ton jumbo bags.',tags:['25kg / 50kg','Jumbo Bag']},
    ],
    pack:[{h:'Pack Sizes',p:'100g · 200g · 500g · 1kg · 5kg · 25kg/50kg sacks · 1-ton jumbo bags'},{h:'Packaging',p:'Private label · Kraft pouches · Shaker jars · Gift boxes · Custom print'},{h:'Export Terms',p:'FOB Karachi · CIF available · MOQ 1 ton · Full docs included'}],
  },
  animal: {
    tag:'Animal Lick Salt', title:'Natural Mineral Salt', titleEm:'for Livestock',
    desc:'100% natural Himalayan rock salt blocks and granules with 84+ trace minerals, essential for cattle, horses, sheep, goats, and other livestock. No binders, no additives.',
    specs:[['NaCl Content','96–99%'],['Trace Minerals','84+ natural minerals'],['Certification','ISO · Halal · EU Feed Compliant'],['Block Sizes','1kg / 2kg / 3kg / 5kg / 10kg'],['Min Order','500kg / Full container'],['Rope Hole','Available on all blocks']],
    items:[
      {bg:'linear-gradient(155deg,#c47058,#5c2318)',icon:'🐄',cat:'Best Seller · Cattle & Sheep',name:'Plain Pink Lick Blocks',desc:'100% natural, hand-shaped salt with a rope hole for easy hanging. Boosts immunity, milk production, and digestion.',tags:['2kg / 5kg / 10kg','Rope Hole']},
      {bg:'linear-gradient(155deg,#d4876b,#7a3020)',icon:'🐎',cat:'Equine · Horses',name:'Horse Lick Blocks',desc:'Specially sized lick blocks for horses. Replenishes electrolytes, supports muscle function and coat condition.',tags:['3kg / 10kg','Equine Grade']},
      {bg:'linear-gradient(155deg,#b06040,#4a1a10)',icon:'🐑',cat:'Small Livestock',name:'Goat & Sheep Lick Blocks',desc:'Smaller format lick blocks ideal for goats, sheep, and deer with hanging hole.',tags:['1kg / 2kg','Compact']},
      {bg:'linear-gradient(155deg,#e8a870,#8a4020)',icon:'⚗️',cat:'Mineral-Enriched',name:'Fortified Mineral Lick Blocks',desc:'Custom-enriched with added Magnesium, Selenium, or Calcium. Produced to your specific formula on request.',tags:['Custom Formula','Vet Recommended']},
      {bg:'linear-gradient(155deg,#c08060,#6a3010)',icon:'🌾',cat:'Feed Mixing · Agricultural',name:'Loose Granular Feed Salt',desc:'1–5mm granular Himalayan salt for mixing directly into compound animal feeds.',tags:['1–5mm','Feed Mix']},
      {bg:'linear-gradient(155deg,#d4a070,#7a3818)',icon:'🧲',cat:'Retail Display',name:'Retail-Boxed Lick Salt',desc:'Individual lick blocks in printed retail boxes with your brand logo. Ready for pet store shelves.',tags:['Retail Box','Private Label']},
    ],
    pack:[{h:'Block Sizes',p:'1kg · 2kg · 3kg · 5kg · 10kg · Custom shapes'},{h:'Certifications',p:'ISO 22000 · Halal · EU Animal Feed Compliant · COA provided'},{h:'Key Markets',p:'UK · Germany · Australia · USA · UAE · Netherlands · Canada'}],
  },
  bath: {
    tag:'Bath & Spa Salt', title:'Natural Wellness Salt', titleEm:'for Body & Mind',
    desc:'Our bath and spa salt range brings therapeutic Himalayan minerals to wellness brands, spa chains, and health retailers worldwide. All products are dermatologically tested and 100% natural.',
    specs:[['Grade','Spa / Cosmetic Grade'],['Scents Available','Unscented or 6 fragrances'],['Dyes / Additives','None, 100% natural'],['Testing','Dermatologically tested'],['Min Order','100 units / 50kg bulk'],['Private Label','Yes, full service']],
    items:[
      {bg:'linear-gradient(155deg,#f0c0a8,#c07860)',icon:'🛁',cat:'Wellness · Spa · Best Seller',name:'Himalayan Bath Salt',desc:'Therapeutic bath salt that detoxifies, relaxes muscles, and restores electrolyte balance.',tags:['Fine/Med/Coarse','Scented Options']},
      {bg:'linear-gradient(155deg,#e8a888,#b06050)',icon:'✨',cat:'Exfoliation · Skincare',name:'Salt Body Scrub',desc:'Himalayan salt blended with coconut oil or argan oil for a luxurious skin exfoliating scrub.',tags:['With Carrier Oil','Exfoliating']},
      {bg:'linear-gradient(155deg,#d4b090,#8a5040)',icon:'🦶',cat:'Foot Care',name:'Foot Soak Salt',desc:'Coarse Himalayan salt with peppermint and tea tree oil for therapeutic foot soaks.',tags:['Coarse Grain','Aromatherapy']},
      {bg:'linear-gradient(155deg,#c9a090,#7a3828)',icon:'🧼',cat:'Bathing · Soap',name:'Himalayan Salt Soap Bar',desc:'Handcrafted salt soap bars infused with natural oils and finely milled Himalayan salt crystals.',tags:['Handcrafted','Natural Oils']},
      {bg:'linear-gradient(155deg,#e0c0a0,#9a6040)',icon:'🎁',cat:'Gift Sets · Retail Kits',name:'Spa Wellness Gift Set',desc:'Complete spa kit including bath salt, body scrub, foot soak, and soap bar in a beautiful gift box.',tags:['Gift Box','Custom Brand']},
      {bg:'linear-gradient(155deg,#d0a880,#804030)',icon:'🫙',cat:'Bulk Supply',name:'Bulk Bath Salt (Unscented)',desc:'Plain unscented Himalayan bath salt in large bulk quantities for spa facilities and manufacturers.',tags:['Bulk 25kg/50kg','Unscented']},
    ],
    pack:[{h:'Scent Options',p:'Unscented · Lavender · Rose · Eucalyptus · Peppermint · Citrus · Custom'},{h:'Packaging',p:'250g/500g/1kg pouches · Kraft boxes · Glass jars · Wooden gift boxes'},{h:'Quality',p:'No synthetic dyes · No preservatives · Dermatologically tested'}],
  },
  tiles: {
    tag:'Salt Tiles Range', title:'Himalayan Salt', titleEm:'Tiles & Panels',
    desc:'Precision-cut from solid Himalayan rock salt for salt rooms, sauna walls, spa interiors, and decorative architecture. Each tile is unique, ranging from translucent white to deep rose pink.',
    specs:[['Standard Size','20×10cm · 20×20cm · 30×15cm'],['Thickness','1.5cm · 2cm · 2.5cm · Custom'],['Surface Finish','Natural · Polished · Rough-hewn'],['Colour Range','White · Pink · Dark Pink · Red'],['Min Order','50 pcs / 5m² per style'],['Custom Sizes','Available, MOQ applies']],
    items:[
      {bg:'linear-gradient(155deg,#e8c0a0,#c07850)',icon:'🟫',cat:'Best Seller · Halotherapy',name:'Standard Pink Salt Tiles',desc:'Most popular for salt room construction and spa wall cladding. Medium pink tone, ideal for backlit installations.',tags:['20×10cm','Natural Pink']},
      {bg:'linear-gradient(155deg,#f0d8c0,#d0a880)',icon:'⬜',cat:'Premium · Translucent',name:'White Translucent Salt Tiles',desc:'Rare white Himalayan salt tiles with high translucency, stunning when backlit with LED strips.',tags:['Translucent','LED Ready']},
      {bg:'linear-gradient(155deg,#b06040,#5c2818)',icon:'🟥',cat:'Deep Red · Bold Aesthetic',name:'Dark Red Salt Tiles',desc:'Deep red-brown tiles from Warcha mine. Used in feature walls, saunas, and decorative architecture.',tags:['Deep Red','Warcha Source']},
      {bg:'linear-gradient(155deg,#d4b090,#9a6040)',icon:'🏗️',cat:'Architecture · Interior Design',name:'Large Format Salt Panels',desc:'Oversized custom-cut panels for large-scale architectural installations. Available up to 60×40cm.',tags:['Custom Size','Up to 60×40cm']},
      {bg:'linear-gradient(155deg,#e8a870,#8a4020)',icon:'✨',cat:'Sauna · Wellness Room',name:'Polished Salt Tiles',desc:'Machine-polished glossy finish for high-end sauna and steam room applications. Heat resistant.',tags:['Polished','Sauna Grade']},
      {bg:'linear-gradient(155deg,#c0a888,#7a5030)',icon:'💡',cat:'Complete Kit · Contractor',name:'Salt Room Construction Kit',desc:'Complete kit with mixed tiles, LED strip lighting, adhesive mortar, grout, and halotherapy COA.',tags:['Full Kit','LED Included']},
    ],
    pack:[{h:'Standard Sizes',p:'20×10cm · 20×20cm · 30×15cm · Custom cuts up to 60×40cm'},{h:'Surface Options',p:'Natural rough · Hand-smoothed · Machine polished · Edge-bevelled on request'},{h:'Packaging & Shipping',p:'Individually wrapped · Wooden crates for bulk · Full export docs · FOB Karachi'}],
  },
  bricks: {
    tag:'Salt Bricks Range', title:'Himalayan Salt', titleEm:'Bricks & Blocks',
    desc:'Solid, hand-cut rock salt blocks used in salt rooms, sauna walls, BBQ grills, and architectural feature walls. Foundation of halotherapy room construction worldwide.',
    specs:[['Standard Size','20×10×5cm · 20×10×10cm'],['Weight Per Brick','0.8kg to 2.5kg'],['Surface Finish','Natural · Smooth · Rustic'],['Colour Range','White · Pink · Dark Red'],['Min Order','100 bricks / by m²'],['Custom Sizes','Available, lead 10–15 days']],
    items:[
      {bg:'linear-gradient(155deg,#e8b898,#c07858)',icon:'🧱',cat:'Best Seller · Salt Room',name:'Standard Pink Salt Bricks',desc:'Most widely used brick for halotherapy. Smooth-cut pink bricks with optional LED-compatible hollow core.',tags:['20×10×5cm','LED Option']},
      {bg:'linear-gradient(155deg,#f0d0b0,#d0a870)',icon:'🏛️',cat:'Luxury · High Translucency',name:'White Crystal Salt Bricks',desc:'Rare high-purity white bricks. When backlit, glow with a pure warm-white light. For luxury spa and hotel use.',tags:['White Grade','Backlit Ready']},
      {bg:'linear-gradient(155deg,#a05030,#4a1a08)',icon:'🔴',cat:'Bold Colour · Warcha Mine',name:'Deep Red Salt Bricks',desc:'Rich mineral density and striking appearance. Ideal for dramatic feature walls in gyms, spas, and meditation rooms.',tags:['Dark Red','Warcha Source']},
      {bg:'linear-gradient(155deg,#d4906a,#7a3820)',icon:'🔥',cat:'BBQ · Cooking Grade',name:'BBQ Cooking Salt Bricks',desc:'Heat-resistant bricks for BBQ grilling. Imparts subtle mineral flavour to meats and seafood. Reusable many times.',tags:['BBQ Grade','Reusable']},
      {bg:'linear-gradient(155deg,#c09878,#7a4828)',icon:'🏠',cat:'Rustic · Natural Finish',name:'Rough-Hewn Natural Bricks',desc:'Hand-shaped rustic bricks. Each piece unique. Perfect for yoga studios, rustic spa rooms, and natural interiors.',tags:['Hand-Shaped','Rustic Finish']},
      {bg:'linear-gradient(155deg,#c8a888,#7a5038)',icon:'🏗️',cat:'Contractor Supply · Full Project',name:'Salt Room Brick Project Kit',desc:'Full project supply: custom bricks, LED lighting, salt mortar, installation blueprint, and halotherapy COA.',tags:['Custom Quantity','Full Support'],cta:'Discuss Project →'},
    ],
    pack:[{h:'Standard Sizes',p:'20×10×5cm · 20×10×10cm · 15×7.5×5cm · Custom dimensions on request'},{h:'Grades Available',p:'White crystal · Pink standard · Orange-pink · Dark red · Mixed grade'},{h:'Export Packaging',p:'Wooden pallets · Shrink-wrapped · Per m² pricing · FOB Karachi · Full docs'}],
  },
  decor: {
    tag:'Décor & Lamps', title:'Hand-Carved Salt', titleEm:'Décor & Lighting',
    desc:'Beautifully hand-carved Himalayan salt products for home, hotel, and spa. From iconic warm-glow lamps to cooking slabs and artisan sculptures. Available with UL and CE-certified fittings.',
    specs:[['Lamp Sizes','1kg to 10kg'],['Electrical Cert','UL (USA) and CE (Europe)'],['Base Material','Natural wood (neem/mango)'],['Cord Length','150cm · E12/E14 bulb'],['Min Order','50 pcs per style'],['Custom Shapes','Yes, MOQ applies']],
    items:[
      {bg:'linear-gradient(155deg,#e8b070,#9a5020)',icon:'🪔',cat:'Best Seller · Home & Wellness',name:'Natural Shape Salt Lamp',desc:'The original Himalayan salt lamp. Unique shape and colour, warm amber glow, natural wood base with UL and CE cord.',tags:['1kg–10kg','UL/CE Cord']},
      {bg:'linear-gradient(155deg,#d4906a,#7a3820)',icon:'⭕',cat:'Shaped Lamps',name:'Sphere, Pyramid & Egg Lamps',desc:'Perfectly shaped and polished salt lamps in sphere, pyramid, egg, and cylinder forms.',tags:['Sphere','Pyramid','Egg']},
      {bg:'linear-gradient(155deg,#c09070,#6a3018)',icon:'💻',cat:'Modern · USB',name:'USB Mini Salt Lamp',desc:'Compact USB-powered mini salt lamp for desk use. Natural, sphere, and heart shapes available.',tags:['USB Powered','Gift Ready']},
      {bg:'linear-gradient(155deg,#e0a880,#8a4828)',icon:'🫀',cat:'Candle Holders',name:'Tea Light Salt Holders',desc:'Hand-carved in round, heart, cube, and flower shapes. Perfect ambience for spas and restaurants.',tags:['Heart/Round','Cube/Flower']},
      {bg:'linear-gradient(155deg,#c9a96e,#7a4020)',icon:'🍖',cat:'Kitchen · Gourmet',name:'Salt Cooking Slabs & Tiles',desc:'Flat Himalayan salt slabs for grilling, baking, chilling, and serving. Available in standard and custom sizes.',tags:['20×30cm','Chef Grade']},
      {bg:'linear-gradient(155deg,#d4a07a,#8a5030)',icon:'🏺',cat:'Artisan · Corporate Gifts',name:'Custom Carved Sculptures',desc:'Bespoke hand-carved salt sculptures including animals, bowls, mortars, and corporate logo pieces.',tags:['Custom Shape','Corporate Logo']},
    ],
    pack:[{h:'Lamp Styles',p:'Natural · Sphere · Pyramid · Egg · Cylinder · USB mini · Bowl · Custom logo'},{h:'Packaging',p:'Individual retail box · Master carton · Padded export packaging · Custom retail box'},{h:'Electrical',p:'UL certified (USA) · CE certified (Europe) · Dimmer switch option · Spare bulbs included'}],
  },
  custom: {
    tag:'Custom & Bulk Orders', title:'Your Brand, Our', titleEm:'Salt & Expertise',
    desc:'Private label, white label, mixed containers, FCL and LCL, all handled end-to-end. From startup to full container orders, we have the infrastructure to meet your needs.',
    specs:[['Private Label MOQ','100 units per SKU'],['Container Orders','20ft / 40ft FCL'],['LCL / Groupage','Available'],['Sample Kit','Yes, fast dispatch'],['NDA','Available on request'],['Lead Time','10–25 days from approval']],
    items:[
      {bg:'linear-gradient(155deg,#c9a96e,#5c2318)',icon:'🏷️',cat:'Private Label · White Label',name:'Build Your Own Brand',desc:'Launch your own Himalayan salt brand. We design, pack, and label under your brand name. NDA available.',tags:['Low MOQ','NDA'],cta:'Start Your Brand →'},
      {bg:'linear-gradient(155deg,#d4876b,#6c3020)',icon:'🚢',cat:'FCL / LCL Export',name:'Full Container Orders',desc:'Full container loads in 20ft or 40ft containers, or LCL groupage. Competitive FOB pricing from Karachi port.',tags:['20ft / 40ft FCL','FOB / CIF'],cta:'Get Freight Quote →'},
      {bg:'linear-gradient(155deg,#b06040,#3c1a08)',icon:'📦',cat:'Try Before You Buy',name:'Product Sample Kits',desc:'Request a sample kit of any product range. Dispatched via DHL or FedEx within 3–5 business days.',tags:['All Categories','Fast Dispatch'],cta:'Request Sample →'},
      {bg:'linear-gradient(155deg,#e8c080,#9a4828)',icon:'🔀',cat:'Importers & Distributors',name:'Mixed Consignment Orders',desc:'Combine edible salt, lick blocks, bath salt, and décor in a single container. Single invoice, one shipment.',tags:['Mixed Container','Single Invoice'],cta:'Discuss Order →'},
      {bg:'linear-gradient(155deg,#c0a080,#7a4828)',icon:'🖨️',cat:'Packaging Design',name:'Label & Packaging Design',desc:'Professional label artwork, box designs, and brand identity. Includes barcode, nutritional info, multilingual text.',tags:['Label Design','Multilingual'],cta:'Enquire →'},
      {bg:'linear-gradient(155deg,#d4a070,#8a5030)',icon:'📜',cat:'Export Documentation',name:'Full Document Package',desc:'Commercial Invoice, Packing List, COA, MSDS, Phytosanitary, Halal Certificate, Certificate of Origin included.',tags:['COA / MSDS','Halal Cert']},
    ],
    pack:[{h:'Private Label Includes',p:'Custom logo · Label and box artwork · Barcode · Nutrition info · All languages'},{h:'Payment Terms',p:'30% advance + 70% on BL copy · LC at sight · PayPal for samples'},{h:'All Export Docs',p:'Invoice · Packing List · COA · MSDS · Halal Cert · Phytosanitary · Certificate of Origin'}],
  },
};

function ProductPanel({ data, onNav }) {
  return (
    <div className="prod-panel-page active">
      <div className="prod-section">
        <RevealWrapper className="prod-section-header reveal">
          <div className="psh-left">
            <div className="tag">{data.tag}</div>
            <h2 className="sec-title">{data.title}<br /><em>{data.titleEm}</em></h2>
            <p style={{marginTop:'12px'}}>{data.desc}</p>
          </div>
          <div className="psh-right">
            <h5>Category Specifications</h5>
            <div className="psh-specs">
              {data.specs.map(([label, val], i) => (
                <div key={i} className="psh-spec">
                  <span className="psh-spec-label">{label}</span>
                  <span className="psh-spec-val">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>

        <div className="prod-items-grid">
          {data.items.map((item, i) => (
            <RevealWrapper key={i} className="prod-item reveal" stagger={i * 0.06}>
              <div className="prod-item-img" style={{background: item.bg}}>
                <span>{item.icon}</span>
              </div>
              <div className="prod-item-body">
                <div className="prod-item-cat">{item.cat}</div>
                <div className="prod-item-name">{item.name}</div>
                <div className="prod-item-desc">{item.desc}</div>
                <div className="prod-item-tags">
                  {item.tags.map((t, j) => <span key={j} className="p-tag">{t}</span>)}
                </div>
                <div className="prod-item-cta">
                  <button onClick={() => onNav('contact')}>{item.cta || 'Get Quote →'}</button>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>

      <div className="prod-pack-bar">
        {data.pack.map((pi, i) => (
          <div key={i} className="ppb-item"><h5>{pi.h}</h5><p>{pi.p}</p></div>
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage({ onNav, onNavProducts, initialTab }) {
  const [activeTab, setActiveTab] = useState(initialTab || 'edible');
  useEffect(() => { if (initialTab) setActiveTab(initialTab); }, [initialTab]);

  return (
    <>
      <div className="prod-hero-banner">
        <div className="tag">Our Products</div>
        <h1 className="sec-title white">
          Complete Himalayan Salt<br /><em>Product Range</em>
        </h1>
        <p style={{marginTop:'14px'}}>Every product sourced directly from Pakistan's finest mines, processed in our own facility, and available in custom packaging.</p>
      </div>

      <div className="prod-tabs-wrap">
        <div className="prod-tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`prod-tab${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {PANELS[activeTab] && <ProductPanel key={activeTab} data={PANELS[activeTab]} onNav={onNav} />}

      <Footer onNav={onNav} onNavProducts={onNavProducts} />
    </>
  );
}

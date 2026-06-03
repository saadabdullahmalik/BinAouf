import { useState } from 'react';
import Footer from '../components/Footer';
import RevealWrapper from '../components/RevealWrapper';
import { useApp } from '../context/AppContext';
import { contactAPI } from '../api/index';
import { submitToWeb3Forms } from '../utils/web3forms';
import SocialLinks from '../components/SocialLinks';
import { BUSINESS_EMAIL, GMAIL_COMPOSE_URL } from '../constants/contact';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const faqs = [
  { q:'What is the minimum order quantity (MOQ)?',               a:'MOQ varies by product. Samples start from 5–10kg. Wholesale from 100–500kg. Full container orders from 5–10 tons depending on product.' },
  { q:'Can you do private label / white label packaging?',        a:'Yes. We offer full private label services including custom label design, box printing, and packaging in your brand name. MOQ is usually 100–200 units per SKU. NDA available.' },
  { q:'How long does shipping take?',                             a:'Production and packing: 7–15 days. Sea freight to Europe and USA: 20–30 days. Middle East: 10–15 days. Air freight: 3–7 days.' },
  { q:'What certifications do your products have?',              a:'ISO 22000 certified, Halal certified, FDA compliant (edible), and full Certificate of Analysis (COA) from a certified lab.' },
  { q:'Do you offer product samples before bulk orders?',        a:'Yes. Sample packs available for all categories. Dispatched via DHL or FedEx within 3–5 business days. Sample cost is refunded on your first bulk order.' },
  { q:'What are your payment terms?',                            a:'Standard: 30% advance + 70% balance against BL copy (T/T). LC at sight for large orders. PayPal and bank transfer for samples.' },
  { q:'Can I mix different product categories in one order?',    a:'Absolutely. We specialise in mixed consignments. Combine edible salt, lick blocks, bath salt, and décor in a single container with one invoice and full docs.' },
  { q:'Do you accept third-party inspection?',                   a:"Yes. We welcome pre-shipment inspection by SGS, Bureau Veritas, or any inspector of your choice at buyer's cost." },
];

const ORDER_TYPES = ['Sample Order','Wholesale','Bulk / Container','Private Label','Retail / Small','Just Enquiring'];

const infoBlocks = [
  { icon:'💬', label:'WhatsApp (Preferred)',   val:'+92 311 028 2668',              sub:'+92 300 974 5420 · +92 325 151 2035' },
  { icon:'📞', label:'Phone / Voice Call',     val:'+92 311 028 2668',              sub:'Mon–Sat, 9:00 AM – 6:00 PM PKT' },
  { icon:'📞', label:'Phone / Voice Call',     val:'+92 300 974 5420',              sub:'Mon–Sat, 9:00 AM – 6:00 PM PKT' },
  { icon:'📞', label:'Phone / Voice Call',     val:'+92 325 151 2035',              sub:'Mon–Sat, 9:00 AM – 6:00 PM PKT' },
  { icon:'✉️', label:'Email', val: BUSINESS_EMAIL, sub:'For all inquiries and shipment queries', href: GMAIL_COMPOSE_URL },
  { icon:'📍', label:'Processing Facility',    val:'Khushab, Punjab, Pakistan',     sub:'Near Warcha Salt Mine, visitors by appointment' },
  { icon:'🚢', label:'Export Port',            val:'Port Qasim, Karachi',           sub:'Air freight: Allama Iqbal International, Lahore' },
];

const EMPTY_FORM = { name:'', company:'', email:'', phone:'', country:'', product:'', subject:'', qty:'', market:'', msg:'' };

function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

export default function ContactPage({ onNav, onNavProducts }) {
  const { addToast } = useApp();
  const [openFaq, setOpenFaq]     = useState(null);
  const [selectedOT, setSelectedOT] = useState(0);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [errors, setErrors]       = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())                    e.name    = 'Full name is required';
    if (!form.email.trim())                   e.email   = 'Email address is required';
    else if (!validateEmail(form.email))      e.email   = 'Please enter a valid email address';
    if (!form.country.trim())                 e.country = 'Country is required';
    if (!form.product)                        e.product = 'Please select a product';
    if (!form.msg.trim())                     e.msg     = 'Message is required';
    return e;
  };

  const buildSubject = () => {
    const custom = form.subject.trim();
    if (custom) return custom;
    const ot = ORDER_TYPES[selectedOT];
    return form.product ? `${form.product} — ${ot}` : ot;
  };

  const submitForm = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: buildSubject(),
        message: form.msg.trim(),
        company: form.company.trim() || undefined,
        phone: form.phone.trim() || undefined,
        country: form.country.trim(),
        product: form.product,
        orderType: ORDER_TYPES[selectedOT],
        quantity: form.qty.trim() || undefined,
        market: form.market.trim() || undefined,
      };

      if (WEB3FORMS_KEY) {
        await submitToWeb3Forms({ accessKey: WEB3FORMS_KEY, ...payload });
      }

      const { data } = await contactAPI.submit({
        ...payload,
        skipEmail: Boolean(WEB3FORMS_KEY),
      });

      const ref = data?.data?.referenceNumber;
      setForm(EMPTY_FORM);
      setSelectedOT(0);
      setErrors({});
      addToast({
        type: 'success',
        title: 'Message Sent!',
        message: ref
          ? `Reference #${ref}. Our export team will reply within 24 hours. For urgent queries, WhatsApp +92 311 028 2668.`
          : 'Our export team will reply within 24 hours. For urgent queries, WhatsApp +92 311 028 2668.',
        duration: 7000,
      });
    } catch (err) {
      const status = err.response?.status;
      const apiErrors = err.response?.data?.errors;

      if (status === 422 && Array.isArray(apiErrors)) {
        const fieldMap = { message: 'msg' };
        const next = {};
        apiErrors.forEach(({ field, message: m }) => {
          next[fieldMap[field] || field] = m;
        });
        setErrors(next);
        addToast({ type: 'error', title: 'Please fix the form', message: apiErrors[0]?.message || 'Some fields need attention.' });
        return;
      }

      const msg =
        err.response?.data?.message
        || (err.code === 'ECONNABORTED' ? 'Request timed out. Please check your connection and try again.'
        : status === 503 ? 'Email service is temporarily unavailable. Please email binaoufchemicals.pk@gmail.com or WhatsApp +92 311 028 2668.'
        : 'Failed to send your message. Please try again or contact us via WhatsApp.');
      addToast({ type: 'error', title: 'Submission Failed', message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="contact-banner">
        <div className="tag">Get In Touch</div>
        <h1 className="sec-title white">Let's Do Business<br /><em>Together</em></h1>
        <p style={{marginTop:'14px'}}>Whether you're placing your first order, requesting samples, or looking for a long-term supply partner, our team responds to every inquiry within 24 hours.</p>
      </div>

      {/* Contact cards */}
      <div className="cm-cards">
        <div className="cm-grid">
          <a href="https://wa.me/923110282668" target="_blank" rel="noreferrer" className="cmc">
            <span className="cmc-icon">💬</span>
            <div className="cmc-title">WhatsApp</div>
            <div className="cmc-val">+92 311 028 2668</div>
            <div className="cmc-desc">Also available: +92 300 974 5420 and +92 325 151 2035. Fastest response within 1 hour.</div>
            <span className="cmc-btn">Chat Now →</span>
          </a>
          <a href="tel:+923110282668" className="cmc">
            <span className="cmc-icon">📞</span>
            <div className="cmc-title">Call Us</div>
            <div className="cmc-val">+92 311 028 2668</div>
            <div className="cmc-desc">Also: +92 300 974 5420 and +92 325 151 2035. Mon–Sat, 9 AM – 6 PM PKT.</div>
            <span className="cmc-btn">Call Now →</span>
          </a>
          <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer" className="cmc">
            <span className="cmc-icon">✉️</span>
            <div className="cmc-title">Email</div>
            <div className="cmc-val">binaoufchemicals.pk@gmail.com</div>
            <div className="cmc-desc">Send detailed inquiries, attach specifications, or request our full product catalogue and price list.</div>
            <span className="cmc-btn">Email Us →</span>
          </a>
          <div className="cmc">
            <span className="cmc-icon">📍</span>
            <div className="cmc-title">Our Location</div>
            <div className="cmc-val">Sargodha, Punjab</div>
            <div className="cmc-desc">Processing facility near Warcha Salt Mine. Exporting from Port Qasim, Karachi. Visitors by appointment.</div>
            <span className="cmc-btn" style={{background:'var(--cream2)',color:'var(--terra)'}}>View Map →</span>
          </div>
        </div>
      </div>

      {/* Contact main */}
      <div className="contact-main">
        <RevealWrapper className="contact-info-col reveal-l">
          <div className="ci-tag">Contact Information</div>
          <h2 className="ci-title">We're Ready to<br /><em>Assist You</em></h2>
          <p className="ci-p">Our dedicated export team is available six days a week to answer questions, prepare custom quotes, arrange samples, and guide you through the entire ordering process from first contact to delivery.</p>

          <div className="info-blocks">
            {infoBlocks.map((ib, i) => (
              <div key={i} className="ib">
                <div className="ib-icon">{ib.icon}</div>
                <div>
                  <div className="ib-label">{ib.label}</div>
                  {ib.href ? (
                    <a href={ib.href} className="ib-val ib-val-link" target="_blank" rel="noopener noreferrer">
                      {ib.val}
                    </a>
                  ) : (
                    <div className="ib-val">{ib.val}</div>
                  )}
                  <div className="ib-sub">{ib.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="wh-box">
            <div className="wh-title">Working Hours (PKT, GMT+5)</div>
            {[
              ['Monday – Thursday', '9:00 AM – 6:00 PM', true],
              ['Friday',            '9:00 AM – 12:30 PM', false],
              ['Saturday',          '10:00 AM – 4:00 PM', false],
              ['Sunday',            'Closed (WhatsApp available)', false],
            ].map(([day, time, badge]) => (
              <div key={day} className="wh-row">
                <span className="wh-day">{day}</span>
                <span className="wh-time">
                  {time}
                  {badge && <span className="wh-badge">Open</span>}
                </span>
              </div>
            ))}
          </div>

          <SocialLinks className="soc-row" buttonClassName="soc-btn" iconSize={18} />
        </RevealWrapper>

        {/* Quote form */}
        <RevealWrapper className="quote-form-col reveal-r">
          <div className="qf-title">Request a Quote</div>
          <p className="qf-sub">Fill in the form below. Our export team will prepare a detailed quote and reply within 24 hours.</p>

          <div className="form-row">
            <div className="fg">
              <label>Full Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Your full name"
                className={errors.name ? 'fg-error' : ''}
              />
              {errors.name && <div className="fg-error-msg show">{errors.name}</div>}
            </div>
            <div className="fg">
              <label>Company Name</label>
              <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Your company (optional)" />
            </div>
          </div>

          <div className="form-row">
            <div className="fg">
              <label>Email Address *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="you@company.com"
                className={errors.email ? 'fg-error' : ''}
              />
              {errors.email && <div className="fg-error-msg show">{errors.email}</div>}
            </div>
            <div className="fg">
              <label>WhatsApp / Phone</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
            </div>
          </div>

          <div className="form-row">
            <div className="fg">
              <label>Country *</label>
              <input type="text" name="country" value={form.country} onChange={handleChange}
                placeholder="Your country"
                className={errors.country ? 'fg-error' : ''}
              />
              {errors.country && <div className="fg-error-msg show">{errors.country}</div>}
            </div>
            <div className="fg">
              <label>Product Interest *</label>
              <select name="product" value={form.product} onChange={handleChange}
                className={errors.product ? 'fg-error' : ''}
              >
                <option value="">Select a product</option>
                <option>Edible Himalayan Salt</option>
                <option>Animal Lick Salt Blocks</option>
                <option>Bath & Spa Salt</option>
                <option>Salt Lamps & Décor</option>
                <option>Custom / Private Label</option>
                <option>Multiple Products / Container</option>
              </select>
              {errors.product && <div className="fg-error-msg show">{errors.product}</div>}
            </div>
          </div>

          <div className="fg full">
            <label>Order Type *</label>
            <div className="order-types">
              {ORDER_TYPES.map((ot, i) => (
                <button key={i} className={`ot-btn${selectedOT === i ? ' sel' : ''}`} onClick={() => setSelectedOT(i)}>
                  {ot}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="fg">
              <label>Approximate Quantity</label>
              <input type="text" name="qty" value={form.qty} onChange={handleChange} placeholder="e.g. 500kg, 1 FCL, 200 units…" />
            </div>
            <div className="fg">
              <label>Target Market</label>
              <input type="text" name="market" value={form.market} onChange={handleChange} placeholder="Where will products be sold?" />
            </div>
          </div>

          <div className="fg full">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder={form.product ? `${form.product} — ${ORDER_TYPES[selectedOT]}` : 'e.g. Wholesale quote for edible salt'}
            />
            <p className="form-note" style={{ marginTop: '6px' }}>
              Leave blank to auto-generate from product and order type.
            </p>
          </div>

          <div className="fg full">
            <label>Your Message *</label>
            <textarea name="msg" value={form.msg} onChange={handleChange}
              placeholder="Describe your requirements including product specs, packaging preferences, shipping destination, budget, and timeline."
              className={errors.msg ? 'fg-error' : ''}
            />
            {errors.msg && <div className="fg-error-msg show">{errors.msg}</div>}
          </div>

          <button className="form-submit" onClick={submitForm} disabled={submitting}>
            {submitting ? (
              <><span style={{display:'inline-block',width:16,height:16,border:'2px solid rgba(255,255,255,.3)',borderTopColor:'white',borderRadius:'50%',animation:'spin 1s linear infinite'}} /> Sending…</>
            ) : 'Send Message →'}
          </button>
          <p className="form-note">Your information is confidential. We never share client details. NDA available on request.</p>
        </RevealWrapper>
      </div>

      {/* FAQ */}
      <div className="faq-sec">
        <RevealWrapper style={{textAlign:'center'}}>
          <div className="tag center">Common Questions</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>Frequently Asked<br /><em>Questions</em></h2>
        </RevealWrapper>
        <div className="faq-grid">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item${openFaq === i ? ' open' : ''}`}>
              <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span className="faq-q-text">{faq.q}</span>
                <span className="faq-chevron">▾</span>
              </div>
              <div className="faq-a"><p>{faq.a}</p></div>
            </div>
          ))}
        </div>
      </div>

      <Footer onNav={onNav} onNavProducts={onNavProducts} />
    </>
  );
}

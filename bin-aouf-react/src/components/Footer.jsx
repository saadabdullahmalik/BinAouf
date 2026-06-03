import SocialLinks from './SocialLinks';
import { BUSINESS_EMAIL, GMAIL_COMPOSE_URL } from '../constants/contact';

export default function Footer({ onNav, onNavProducts }) {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <span className="fl">Bin <span>Aouf</span></span>
          <p>Premium Himalayan salt products exported worldwide. Sourced from Khewra, Warcha and Kalabagh mines, Punjab, Pakistan.</p>
        </div>
        <div className="footer-col">
          <h5>Products</h5>
          <ul>
            {[
              ['edible','Edible Salt'],['animal','Animal Lick Salt'],
              ['bath','Bath and Spa Salt'],['decor','Décor and Lamps'],
              ['custom','Custom and Bulk'],
            ].map(([id, label]) => (
              <li key={id}><button onClick={() => onNavProducts(id)}>{label}</button></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h5>Company</h5>
          <ul>
            <li><button onClick={() => onNav('about')}>About Us</button></li>
            <li><button onClick={() => onNav('process')}>Our Process</button></li>
            <li><button onClick={() => onNav('about')}>Certifications</button></li>
            <li><button onClick={() => onNav('about')}>Mine Sources</button></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Contact</h5>
          <ul>
            <li>
              <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer">
                {BUSINESS_EMAIL}
              </a>
            </li>
            <li><a href="tel:+923110282668">+92 311 028 2668</a></li>
            <li><a href="tel:+923009745420">+92 300 974 5420</a></li>
            <li><a href="tel:+923251512035">+92 325 151 2035</a></li>
            <li><button onClick={() => onNav('contact')}>Request a Quote</button></li>
          </ul>
        </div>
      </div>
      <div className="footer-divider" />
      <div className="footer-bottom">
        <p>© 2024 Bin Aouf. All rights reserved.</p>
        <SocialLinks className="footer-socials" buttonClassName="fsoc" iconSize={16} />
      </div>
    </footer>
  );
}

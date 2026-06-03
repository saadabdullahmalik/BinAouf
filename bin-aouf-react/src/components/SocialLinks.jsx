import { SOCIAL_LINKS } from '../constants/socialLinks';
import SocialIcon from './SocialIcon';

export default function SocialLinks({ className = '', buttonClassName = 'fsoc', iconSize = 18 }) {
  return (
    <div className={className} role="list">
      {SOCIAL_LINKS.map(({ id, label, href }) => (
        <a
          key={id}
          role="listitem"
          href={href}
          className={buttonClassName}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SocialIcon name={id} size={iconSize} />
        </a>
      ))}
    </div>
  );
}

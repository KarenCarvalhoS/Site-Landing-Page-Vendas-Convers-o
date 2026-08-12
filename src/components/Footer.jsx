import { useLanguage } from '../context/LanguageContext';
import siteConfig from '../data/siteConfig';
import { whatsappLink } from '../utils/whatsapp';

export default function Footer() {
  const { t } = useLanguage();
  const { footer } = t;

  return (
    <footer>
      <div className="wrap">
        <div className="foot-wrap">
          <a href="#top" className="brand" style={{ color: 'var(--text-light)' }}>
            {siteConfig.brand}
          </a>
          <div className="foot-links">
            {footer.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
            <a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp</a>
            <a href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noopener">
              Instagram
            </a>
          </div>
        </div>
        <p className="foot-note">© {siteConfig.year} {siteConfig.brand} · {footer.note}</p>
      </div>
    </footer>
  );
}

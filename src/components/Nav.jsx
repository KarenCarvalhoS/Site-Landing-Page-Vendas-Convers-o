import { useState } from 'react';
import Icon from './Icon';
import { useLanguage } from '../context/LanguageContext';
import { languages } from '../data/content';
import siteConfig from '../data/siteConfig';

export default function Nav() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap">
        <a href="#top" className="brand">{siteConfig.brand}</a>

        <div className="nav-right">
          <div className="lang-switch">
            {languages.map((l) => (
              <button
                key={l.code}
                className={l.code === lang ? 'active' : ''}
                onClick={() => setLang(l.code)}
                type="button"
              >
                {l.label}
              </button>
            ))}
          </div>

          <nav className={`nav-links${open ? ' open' : ''}`} id="navLinks">
            {t.nav.links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}

            <a href="#contato" className="nav-cta" onClick={() => setOpen(false)}>
              {t.nav.cta}
            </a>
          </nav>

          <button
            className="nav-toggle"
            aria-label={t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            type="button"
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

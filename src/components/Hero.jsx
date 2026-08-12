import Icon from './Icon';
import MockBrowser from './MockBrowser';
import { useLanguage } from '../context/LanguageContext';
import siteConfig from '../data/siteConfig';

export default function Hero() {
  const { t } = useLanguage();
  const { hero, slides } = t;

  // Reuses the "store" and "business" slides for the two hero preview cards.
  const storeSlide = slides.find((s) => s.key === 'loja');
  const businessSlide = slides.find((s) => s.key === 'perfil');

  return (
    <section className="hero">
      <div className="grain" />
      <div className="wrap hero-inner">
        <div className="hero-top">
          <div>
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1>
              {hero.titleLines[0]}
              <br />
              {hero.titleLines[1]}
            </h1>
            <p className="hero-copy">{hero.copy}</p>
          </div>
          <div className="hero-side">
            <p className="quote">
              {hero.quoteLines[0]}
              <br />
              {hero.quoteLines[1]}
            </p>
            <p className="credit">
              {hero.creditLabel} <b>{siteConfig.brand}</b>
              <br />
              instagram.com/{siteConfig.instagram}
            </p>
          </div>
        </div>

        <div className="hero-gallery">
          <div className="g-card t1">
            <div className="tint" />
            <div className="frame">
              <MockBrowser slide={storeSlide} />
            </div>
            <span className="g-label">{hero.galleryLabels.store}</span>
          </div>
          <div className="g-card t2">
            <div className="tint" />
            <div className="frame">
              <MockBrowser slide={businessSlide} />
            </div>
            <span className="g-label">{hero.galleryLabels.business}</span>
          </div>
        </div>
      </div>

      <a href="#incluso" className="scroll-cue" aria-label={hero.scrollCueAria}>
        {hero.scrollCue}
        <Icon name="chevronDown" size={20} />
      </a>
    </section>
  );
}

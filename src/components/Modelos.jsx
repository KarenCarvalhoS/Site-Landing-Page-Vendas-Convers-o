import MockBrowser from './MockBrowser';
import { useLanguage } from '../context/LanguageContext';

export default function Modelos() {
  const { t } = useLanguage();
  const { modelos, slides } = t;

  return (
    <section className="modelos" id="modelos">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{modelos.eyebrow}</span>
          <h2>{modelos.title}</h2>
          <p>{modelos.desc}</p>
        </div>

        <div className="m-grid">
          {slides.map((slide) => (
            <div className="m-card" style={{ '--m-accent': slide.accent }} key={slide.key}>
              <MockBrowser slide={slide} />
              <div className="m-label">
                <b>{slide.word}</b>
                <span className="m-tag">{modelos.seeMore}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useLanguage } from '../context/LanguageContext';

export default function Incluso() {
  const { t } = useLanguage();
  const { incluso } = t;

  return (
    <section className="incluso" id="incluso">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{incluso.eyebrow}</span>
          <h2>{incluso.title}</h2>
          <p>{incluso.desc}</p>
        </div>

        <div className="inc-grid">
          <div className="inc-price-card reveal">
            <span className="tag">{incluso.card.tag}</span>
            <div className="amount">
              {incluso.card.price} <span>{incluso.card.unit}</span>
            </div>
            <p>{incluso.card.note}</p>
            <a href="#contato" className="btn-primary">{incluso.card.cta}</a>
          </div>

          <div className="inc-list">
            {incluso.rows.map((row, i) => (
              <div className="inc-row reveal" key={row.title}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{row.title}</h3>
                  <p>{row.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

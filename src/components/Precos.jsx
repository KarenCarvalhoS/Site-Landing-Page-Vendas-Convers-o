import Icon from './Icon';
import { useLanguage } from '../context/LanguageContext';

export default function Precos() {
  const { t } = useLanguage();
  const { precos, tiers } = t;

  return (
    <section className="precos" id="precos">
      <div className="grain" />
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-head reveal">
          <span className="eyebrow">{precos.eyebrow}</span>
          <h2>{precos.title}</h2>
          <p>{precos.desc}</p>
        </div>

        <div className="tier-grid reveal">
          {tiers.map((tier) => (
            <div className={`tier${tier.featured ? ' featured' : ''}`} key={tier.name}>
              <span className="t-name">{tier.name}</span>
              <div className="t-price">
                {tier.price} <span>{tier.unit}</span>
              </div>
              <p className="t-desc">{tier.desc}</p>
              <ul className="t-list">
                {tier.items.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={14} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contato" className="t-cta">
                {precos.tierCta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

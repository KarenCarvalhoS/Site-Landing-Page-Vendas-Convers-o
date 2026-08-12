import Icon from './Icon';
import { useLanguage } from '../context/LanguageContext';

export default function PriceBand() {
  const { t } = useLanguage();
  const { priceBand } = t;

  return (
    <section className="price-band">
      <div className="grain" />
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <span className="eyebrow">{priceBand.eyebrow}</span>
        <div className="big">
          {priceBand.prefix} <em>{priceBand.price}</em>
        </div>
        <p className="sub">{priceBand.sub}</p>
        <a href="#incluso" className="link-down">
          {priceBand.linkDown}
          <Icon name="chevronDown" size={15} />
        </a>
      </div>
    </section>
  );
}

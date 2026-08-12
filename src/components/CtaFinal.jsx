import Icon from './Icon';
import { useLanguage } from '../context/LanguageContext';
import siteConfig from '../data/siteConfig';
import { whatsappLink } from '../utils/whatsapp';

export default function CtaFinal() {
  const { t } = useLanguage();
  const { ctaFinal } = t;

  return (
    <section className="cta-final" id="contato">
      <div className="wrap">
        <span className="eyebrow" style={{ justifyContent: 'center', color: 'var(--muted-light)' }}>
          {ctaFinal.eyebrow}
        </span>
        <h2 style={{ marginTop: 16 }}>
          {ctaFinal.titleBefore}
          <em>{ctaFinal.titleEmphasis}</em>
          {ctaFinal.titleAfter}
        </h2>
        <p>{ctaFinal.desc}</p>
        <div className="row">
          <a
            href={whatsappLink(ctaFinal.whatsappMessage)}
            className="btn-primary"
            target="_blank"
            rel="noopener"
          >
            {ctaFinal.whatsappBtn}
            <Icon name="arrowRight" size={16} />
          </a>
          <a href={`mailto:${siteConfig.email}`} className="btn-ghost">
            {ctaFinal.emailBtn}
          </a>
        </div>
      </div>
    </section>
  );
}

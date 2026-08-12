import Icon from './Icon';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../utils/whatsapp';

export default function FloatCta() {
  const { t } = useLanguage();

  return (
    <a
      className="float-cta"
      href={whatsappLink(t.ctaFinal.whatsappMessage)}
      target="_blank"
      rel="noopener"
      aria-label={t.social.floatWhatsappAria}
    >
      <Icon name="whatsapp" size={26} />
    </a>
  );
}

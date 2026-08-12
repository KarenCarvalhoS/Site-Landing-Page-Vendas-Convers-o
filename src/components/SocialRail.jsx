import Icon from './Icon';
import { useLanguage } from '../context/LanguageContext';
import siteConfig from '../data/siteConfig';
import { whatsappLink } from '../utils/whatsapp';

export default function SocialRail() {
  const { t } = useLanguage();
  const { social } = t;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: document.title, url: location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(location.href).catch(() => {});
    }
  };

  return (
    <div className="social-rail">
      <a
        href={`https://instagram.com/${siteConfig.instagram}`}
        target="_blank"
        rel="noopener"
        aria-label={social.instagramAria}
      >
        <Icon name="instagram" size={17} />
      </a>
      <a
        href={`https://tiktok.com/@${siteConfig.tiktok}`}
        target="_blank"
        rel="noopener"
        aria-label={social.tiktokAria}
      >
        <Icon name="tiktok" size={17} />
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener" aria-label={social.whatsappAria}>
        <Icon name="whatsapp" size={17} />
      </a>
      <button type="button" aria-label={social.shareAria} onClick={handleShare}>
        <Icon name="share" size={17} />
      </button>
    </div>
  );
}

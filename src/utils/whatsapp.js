import siteConfig from '../data/siteConfig';

/**
 * Builds a wa.me link with an optional pre-filled, URL-encoded message.
 */
export function whatsappLink(message) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

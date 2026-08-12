import pt from './pt';
import en from './en';
import es from './es';

// Add a new language by creating a file like these three and registering it here.
const content = { pt, en, es };

export const languages = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

export const defaultLanguage = 'pt';

export default content;

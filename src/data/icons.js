// ============================================================================
// ICONS
// Raw SVG inner-path markup, rendered via the <Icon name="..."/> component.
// Add new icons here and reference them by key anywhere in the app.
// ============================================================================

const icons = {
  bag: '<path d="M6 8h12l-1 12H7L6 8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8a3 3 0 016 0" stroke="currentColor" stroke-width="1.6"/>',
  star: '<path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.9 6.4 20.1l1.4-6.3-4.8-4.3 6.4-.6L12 3z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  tag: '<path d="M20 12l-8 8-9-9V3h8l9 9z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.5" cy="7.5" r="1.3" fill="currentColor"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  chat: '<path d="M4 5h16v11H8l-4 4V5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  pin: '<path d="M12 22s7-7.4 7-12.6A7 7 0 105 9.4C5 14.6 12 22 12 22z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="9.4" r="2.4" stroke="currentColor" stroke-width="1.6"/>',
  clock: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  ticket: '<path d="M3 9a2 2 0 002 2 2 2 0 010 4 2 2 0 00-2 2v1h18v-1a2 2 0 00-2-2 2 2 0 010-4 2 2 0 002-2V8H3v1z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 7l2-3h4l2 3" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.4" stroke="currentColor" stroke-width="1.6"/>',
  heart: '<path d="M12 20s-7-4.4-9.3-8.8C1.3 8 3 5 6.3 5 8.5 5 10.5 6.3 12 8c1.5-1.7 3.5-3 5.7-3 3.3 0 5 3 3.6 6.2C19 15.6 12 20 12 20z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  play: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M10 9l5 3-5 3V9z" fill="currentColor"/>',
  check: '<path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  chevronDown: '<path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  whatsapp: '<path d="M4 20l1.3-4.6A8 8 0 1112 20a8 8 0 01-3.8-1L4 20z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 10c0 3 2.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>',
  tiktok: '<path d="M14 4v10.5a3 3 0 11-2.4-2.94V9.4A5.5 5.5 0 1017 15.5v-6a6 6 0 003.5 1.3V8.2a4.2 4.2 0 01-2.9-1.2A4.2 4.2 0 0116.5 4H14z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>',
  share: '<circle cx="18" cy="5" r="2.6" stroke="currentColor" stroke-width="1.5"/><circle cx="6" cy="12" r="2.6" stroke="currentColor" stroke-width="1.5"/><circle cx="18" cy="19" r="2.6" stroke="currentColor" stroke-width="1.5"/><path d="M8.3 10.7l7.4-4.2M8.3 13.3l7.4 4.2" stroke="currentColor" stroke-width="1.5"/>',
};

export default icons;

export const DNA_KIT_PATH = '/dna-kit';

// Public pages. Each one is written to static HTML by scripts/prerender.js.
export const PUBLIC_PAGES = {
  site: {
    path: '/',
    title: 'Shivangi Hun | Sports Nutritionist & Clinical Dietitian',
    description:
      'Personalized, evidence-based sports and clinical nutrition by Shivangi Hun (MSc Loughborough University, Lead Nutritionist at Centre for Sports Science). Fuel your peak performance.',
  },
  'dna-kit': {
    path: DNA_KIT_PATH,
    title: 'MUHDO Sports DNA Kit | Shivangi Hun, Sports Nutritionist',
    description:
      'Enquire about the MUHDO DNA test with sports nutritionist Shivangi Hun, covering 187+ genetic insights. Collect your kit in person at the Centre for Sports Science, Bengaluru.',
  },
};

/** Which view the current address shows: 'site', 'dna-kit' or 'dashboard'. */
export function getViewFromLocation() {
  const { hash, pathname } = window.location;
  if (hash === '#dashboard' || hash === '#admin') return 'dashboard';
  // Links shared before the page had its own address used /#dna-kit
  if (hash === '#book-dna' || hash.startsWith('#dna-')) return 'dna-kit';
  if (pathname.replace(/\/+$/, '') === DNA_KIT_PATH) return 'dna-kit';
  return 'site';
}

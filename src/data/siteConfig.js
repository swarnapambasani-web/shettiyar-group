/**
 * Central Brand & Site Configuration — SHETTIYAR GROUP
 *
 * Single-page section navigation + central contact configuration.
 */
export const siteConfig = {
  brandName: 'SHETTIYAR GROUP',
  brandShort: 'SHETTIYAR',
  brandSub: 'EVENT MANAGEMENT',
  heroHeadline: 'Creating Experiences. Crafting Memories.',
  subTagline:
    'Live spectacles, architectural hospitality, and creator-driven brand campaigns shaped with precision.',
  tagline: 'Built around the room, the brand, and the moment.',

  contact: {
    email: null,
    phoneDisplay: null,
    phoneRaw: null,
    whatsappRaw: null,
    whatsappPrefill:
      'Hello SHETTIYAR GROUP, I would like to request an event quotation.',
    addressLine1: null,
    addressLine2: null,
    workingHours: [
      'Monday – Saturday: By Appointment & Scheduled Briefings',
      'Event Days: Dedicated On-Site Operations',
    ],
    pendingNotice:
      'Direct phone, WhatsApp, and studio desk details are shared directly upon enquiry confirmation.',
  },

  quotationEndpoint: '/api/quotes',

  socials: [
    { name: 'Instagram', handle: 'Awaiting official profile', href: null },
    { name: 'LinkedIn', handle: 'Awaiting official profile', href: null },
    { name: 'YouTube', handle: 'Awaiting official profile', href: null },
  ],

  navLinks: [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Promotional Events', id: 'promotional-events' },
    { label: 'Our Journey', id: 'our-journey' },
    { label: 'How We Work', id: 'how-we-work' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Events & Gallery', id: 'gallery' },
    { label: 'Contact Us', id: 'contact' },
  ],
};

export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  // Account for the compact solid navbar height (~66px) so the previous section never peeks above
  const navEl = document.querySelector('.navbar');
  const navHeight = navEl ? Math.min(navEl.getBoundingClientRect().height, 70) : 66;
  const extraPad = sectionId === 'quote-form' ? 16 : 0;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navHeight - extraPad);
  window.scrollTo({ top, behavior: 'smooth' });
  if (window.location.pathname === '/' && window.location.hash !== `#${sectionId}`) {
    window.history.replaceState(null, '', `#${sectionId}`);
  }
}

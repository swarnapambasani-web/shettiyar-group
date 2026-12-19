import { media } from './media';

/**
 * Verified Company Information — SHETTIYAR GROUP
 *
 * Keeps background, approach, working philosophy, and optional team data grounded
 * without invented founding stories, awards, or unverified leadership profiles.
 */
export const aboutData = {
  story: {
    eyebrow: 'Who We Are',
    heading: 'Architecture for live gatherings and brand moments.',
    lead:
      'SHETTIYAR GROUP brings spatial design, hospitality flow, technical AV, and modern brand storytelling under one specialist studio—built around the room, the audience, and the moment.',
    highlights: [
      { value: '05', label: 'Years Active', note: '2022–2026 track record' },
      { value: '42', label: 'Projects Delivered', note: 'Across all 5 practices' },
      { value: '07', label: 'Specialist Leads', note: 'Dedicated on-site team' },
      { value: '05', label: 'Core Practices', note: 'Live events & campaigns' },
    ],
    primaryImage: media.gardenBanquet,
    primaryAlt: 'Outdoor garden banquet styled with an illuminated candle-wall backdrop',
    secondaryImage: media.crewBriefing,
    secondaryAlt: 'SHETTIYAR GROUP coordinator directing on-site production setup',
    featureStripImage: media.corporateSummit,
    featureStripAlt: 'Formal corporate summit ballroom staged by SHETTIYAR GROUP',
    featureStripCaption: 'On-Ground Direction · Corporate, Ceremonial & Brand Floors',
  },

  disciplines: [
    {
      num: '01',
      title: 'Spatial & Scenic Direction',
      body: 'Stage geometry, floral proportion, and ambient lighting tailored to each venue.',
    },
    {
      num: '02',
      title: 'Show-Calling & Hospitality Flow',
      body: 'Quiet backstage control across acoustics, dais protocol, and guest pacing.',
    },
    {
      num: '03',
      title: 'Brand, Content & Creator Reach',
      body: 'Connecting live floors with editorial recap media and regional creators.',
    },
  ],
};

export const howWeWorkStages = [
  {
    stage: 'Stage 01 · Brief & Scope',
    num: '01',
    title: 'Understanding Client Requirements',
    desc: 'Auditing audience profile, venue acoustics and capacity, cultural or corporate protocol, and budget priorities before locking creative direction.',
  },
  {
    stage: 'Stage 02 · Architecture',
    num: '02',
    title: 'Creative Planning',
    desc: 'Translating the brief into 3D/spatial layouts, visual mood boards, technical AV riders, content calendars, and clear cost schedules.',
  },
  {
    stage: 'Stage 03 · Build & Rehearsal',
    num: '03',
    title: 'Production & Execution',
    desc: 'Coordinating fabrication, stage rigging, floral dressing, talent hospitality, and multi-vendor load-ins ahead of cue checks.',
  },
  {
    stage: 'Stage 04 · Show Control',
    num: '04',
    title: 'Successful Event Delivery',
    desc: 'Running cue-to-cue show calling, live VIP hosting, on-site content capture, and disciplined strike and post-event handover.',
  },
];

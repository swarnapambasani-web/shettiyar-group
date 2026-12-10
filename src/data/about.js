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
    paragraphs: [
      'SHETTIYAR GROUP unites spatial design, guest hospitality, stage engineering, and modern digital storytelling under one roof—moving fluidly across corporate forums, milestone celebrations, campus festivals, civic ceremonies, and consumer campaigns.',
      'Rather than forcing events into pre-set moulds, every mandate starts with the room, the audience energy, and what guests should carry away afterward—led directly by an eight-member specialist team across direction, hospitality, technical AV, and promotions.',
    ],
    primaryImage: media.heroBanquet,
    secondaryImage: media.candlelitTable,
  },

  disciplines: [
    {
      num: '01',
      title: 'Spatial & Scenic Direction',
      body: 'Stage geometry, floral proportion, ambient light layering, and physical brand installations shaped to the natural scale of each venue.',
    },
    {
      num: '02',
      title: 'Show-Calling & Hospitality Flow',
      body: 'Quiet backstage control across acoustics, dais protocol, accreditation, and guest pacing so the programme runs effortlessly from doors open.',
    },
    {
      num: '03',
      title: 'Brand, Content & Creator Reach',
      body: 'Connecting the live floor with digital momentum through curated photography, editorial recap media, and regional creator collaborations.',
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

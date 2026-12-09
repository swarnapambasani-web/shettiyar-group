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
    heading: 'Thoughtful planning and disciplined execution for every occasion.',
    paragraphs: [
      'SHETTIYAR GROUP is an event management company dedicated to bringing ideas to life through careful planning, cohesive visual direction, and calm on-ground coordination.',
      'Our focus remains consistent across every mandate: listening closely to client objectives, structuring clear production timelines, and delivering a seamless experience from initial brief to final wrap.',
    ],
    primaryImage: media.heroBanquet,
    secondaryImage: media.candlelitTable,
  },

  philosophy: [
    {
      label: 'Our Approach',
      title: 'Clarity before production, precision on the ground.',
      body: 'Every successful engagement starts with understanding your audience, budget boundaries, and practical site realities. We map timelines, vendor responsibilities, and contingencies early so execution day runs smoothly.',
      tone: 'gold',
    },
    {
      label: 'Our Commitment',
      title: 'Accountable coordination from concept to curtain call.',
      body: 'We treat every client mandate—whether an intimate celebration or a large institutional gathering—with structured communication, transparent coordination, and steady attention to detail.',
      tone: 'charcoal',
    },
  ],

  differentiators: [
    'Single-point coordination aligning design direction, technical audio-visual setups, logistics, and hospitality.',
    'Budget-conscious scoping built around client priorities rather than rigid one-size templates.',
    'Integrated campaign alignment pairing live experiences with content and creator outreach when needed.',
    'Calm on-site floor management focused on punctual schedules and guest comfort.',
  ],

  values: [
    {
      title: 'Client-First Listening',
      desc: 'Every concept begins with your vision, practical requirements, and desired atmosphere—never assumptions.',
    },
    {
      title: 'Visual Restraint & Elegance',
      desc: 'Balanced proportions, refined materials, and purposeful lighting that elevate the space without clutter.',
    },
    {
      title: 'Operational Reliability',
      desc: 'Clear vendor schedules, technical checks, and backup readiness so event day stays composed.',
    },
    {
      title: 'Transparent Collaboration',
      desc: 'Honest timelines, structured quotations, and consistent communication throughout the planning cycle.',
    },
  ],
};

export const howWeWorkStages = [
  {
    stage: 'Stage 01',
    num: '01',
    title: 'Understanding Client Requirements',
    desc: "Understand the client's vision, expectations, event requirements, budget and objectives.",
  },
  {
    stage: 'Stage 02',
    num: '02',
    title: 'Creative Planning',
    desc: 'Develop the event concept, planning approach, design direction and execution strategy.',
  },
  {
    stage: 'Stage 03',
    num: '03',
    title: 'Production & Execution',
    desc: 'Coordinate the necessary arrangements, production, vendors, logistics and event execution.',
  },
  {
    stage: 'Stage 04',
    num: '04',
    title: 'Successful Event Delivery',
    desc: 'Deliver the event according to the agreed requirements and ensure a smooth experience.',
  },
];

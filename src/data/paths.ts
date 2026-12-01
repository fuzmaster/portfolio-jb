// The three audiences the site serves. Each gets its own page at /for/<key>.
export type PathKey = 'teams' | 'media' | 'business';

export interface PathInfo {
  key: PathKey;
  num: string;
  card: string;
  cardNote: string;
  title: string;
  h1: string;
  lead: string;
  points: { h: string; p: string; href: string; linkLabel: string }[];
  cta: string;
  subject: string;
}

export const PATHS: PathInfo[] = [
  {
    key: 'teams',
    num: '01',
    card: 'Hiring for enablement, training, or creative operations',
    cardNote: 'Training programs, template libraries, and tools that take repeat work off a team.',
    title: 'Enablement and operations',
    h1: 'I turn work a team keeps redoing into templates, training, and tools.',
    lead: "A lot of my production jobs turned into systems. A 30-template motion library so every video matched. A training program for real estate agents across the country. Tools that take the repeat steps out of post-production. I learn a process by doing it, then write it down so someone else can run it.",
    points: [
      { h: 'Training people use', p: 'I directed and shot the video courses for Crush It In Real Estate and built its FAA drone training modules.', href: '/work#crush-it', linkLabel: 'Crush It In Real Estate' },
      { h: 'Templates that keep a team consistent', p: 'I built 30+ After Effects templates at Lamacchia Realty so any editor could turn out on-brand video.', href: '/work#lamacchia', linkLabel: 'Lamacchia Realty' },
      { h: 'Tools for the step that keeps stalling', p: 'A clip pipeline, a subtitle fixer, and a crop checker. Each one started as a problem I hit too many times.', href: '/work#tools', linkLabel: 'The tools' },
    ],
    cta: 'Email me about enablement, training, or creative operations roles.',
    subject: 'Enablement / operations role',
  },
  {
    key: 'media',
    num: '02',
    card: 'Hiring a producer, editor, or multimedia lead',
    cardNote: 'Podcast production, short-form video, motion graphics, and live switching.',
    title: 'Producer and editor',
    h1: 'Podcasts and video, from booking the guest to reading the retention graph.',
    lead: "I've supported 80+ episodes of High Functioning, grown my own Commander channel past 664K views, and cut reels and podcast clips for a wellness practice. I shoot, switch, edit, caption, and make the thumbnails, and I check the analytics before planning the next one.",
    points: [
      { h: 'Full podcast production', p: 'Guest booking, the 4K multi-camera setup, the edit, clips, captions, and thumbnails for High Functioning.', href: '/work#high-functioning', linkLabel: 'High Functioning' },
      { h: 'A channel I run myself', p: 'Arcane Broadcast: I write, narrate, edit, and wrote the code that builds its recurring graphics.', href: '/work/arcane-broadcast', linkLabel: 'Arcane Broadcast case study' },
      { h: 'Live and on location', p: 'I built a multi-camera studio for a live news show and fly drones under an FAA Part 107 certificate.', href: '/work#studio-build', linkLabel: 'Studio build' },
    ],
    cta: 'Email me about producer, multimedia, or podcast roles.',
    subject: 'Producer / multimedia role',
  },
  {
    key: 'business',
    num: '03',
    card: 'Running a local business that needs video or photos',
    cardNote: 'Product video, real estate marketing, and aerial photos.',
    title: 'Local businesses',
    h1: 'Video and aerial photos for local businesses.',
    lead: "I've made product videos and retail screen loops for a beverage brand, marketing video for a real estate team, and aerial photos of commercial and solar sites. Tell me what the video or photos are for, and I'll tell you what I'd shoot and what it costs.",
    points: [
      { h: 'Product and social video', p: 'Short ads, product animation, and loops for retail screens, cut for each place they run.', href: '/work#good-feels', linkLabel: 'Good Feels' },
      { h: 'Aerial photo and video', p: 'Commercial, real estate, and solar sites. One flight can cover a site survey, marketing photos, and social clips.', href: '/work#aerial', linkLabel: 'Drone work' },
      { h: 'Real estate and developments', p: 'Drone footage with tracked graphics so buyers could see a development before it was built.', href: '/work#lamacchia', linkLabel: 'Lamacchia Realty' },
    ],
    cta: 'Email me with what you need and when you need it.',
    subject: 'Project for my business',
  },
];

export const EMAIL = 'jacobbritten@outlook.com';
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

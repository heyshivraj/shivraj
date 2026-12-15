export const BUSINESS = {
  name: 'Yashoda Tent Decor',
  owner: 'Bablu Baghel',
  phoneDisplay: '+91 82668 07000',
  phoneHref: 'tel:+918266807000',
  whatsappHref:
    'https://wa.me/918266807000?text=Hello%2C%20I%20am%20interested%20in%20your%20tent%20and%20event%20decoration%20services.',
  address: 'Baraula Bypass, Trimurti Nagar, Yashoda, Aligarh, Uttar Pradesh 202001, India.',
  city: 'Aligarh, Uttar Pradesh',
  rating: 4.8,
  reviews: 61,
  mapsEmbed:
    'https://www.google.com/maps?q=Yashoda+Tent+Decor,+Baraula+Bypass,+Trimurti+Nagar,+Yashoda,+Aligarh,+Uttar+Pradesh+202001&output=embed',
  mapsLink: 'https://maps.app.goo.gl/dbcfA88CH3rfEgM96',
};

export const LOGO_IMAGE = '/images/logo.jpeg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_IMAGE = '/images/wedding-stage.png';
export const ABOUT_IMAGE = '/images/tent-arrangement.png';

export const SERVICES = [
  {
    title: 'Wedding Decoration',
    number: '01',
    description: 'Thoughtful decoration and venue styling for wedding celebrations in Aligarh.',
    image: '/images/wedding-stage.png',
  },
  {
    title: 'Birthday Decoration',
    number: '02',
    description: 'Colourful draping, lighting and event details for a celebration with character.',
    image: '/images/birthday-setup.png',
  },
  {
    title: 'Anniversary Decoration',
    number: '03',
    description: 'A considered setup for marking a special milestone with family and friends.',
    image: null,
  },
  {
    title: 'Wedding Stage Decoration',
    number: '04',
    description: 'Stage, sound and lighting arrangements that give the celebration a strong centrepiece.',
    image: '/images/floral-decor.png',
  },
  {
    title: 'Tent House Arrangements',
    number: '05',
    description: 'Canopy, fabric, flooring and seating arrangements for gatherings and events.',
    image: '/images/tent-arrangement.png',
  },
];

export const GALLERY = [
  { image: '/images/wedding-stage.png', alt: 'Client photograph of a decorated wedding stage', label: 'Wedding Stage', tall: false },
  { image: '/images/floral-decor.png', alt: 'Client photograph of a marigold decoration setup', label: 'Floral Decoration', tall: true },
  { image: '/images/tent-arrangement.png', alt: 'Client photograph of a ceiling drape and lighting arrangement', label: 'Tent House Arrangement', tall: true },
  { image: '/images/birthday-setup.png', alt: 'Client photograph of a colourful tent and seating arrangement', label: 'Event Arrangement', tall: true },
  { image: '/images/evening-seating.png', alt: 'Client photograph of an evening seating arrangement', label: 'Celebration Setup', tall: false },
  { image: '/images/tent-walkway.png', alt: 'Client photograph of a decorated tent walkway', label: 'Draping & Decor', tall: true },
  { image: '/images/entrance-draping.png', alt: 'Client photograph of colourful entrance draping', label: 'Entrance Decor', tall: true },
  { image: '/images/stage-event.png', alt: 'Client photograph of event stage and lighting', label: 'Stage & Lighting', tall: false },
];

export const EVENT_TYPES = [
  'Wedding Decoration',
  'Birthday Decoration',
  'Anniversary Decoration',
  'Wedding Stage Decoration',
  'Tent House Arrangements',
];

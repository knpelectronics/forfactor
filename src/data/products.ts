export const products = {
  keenout: {
    name: 'Keenout',
    category: 'Software · Social',
    availability: 'Live on the web',
    audience: 'For people looking for things to do locally',
    description: 'Find local events, meet people through shared interests and make plans together.',
    href: '/products/keenout/',
    action: 'Explore Keenout',
    website: 'https://www.keenout.com.au/',
    artwork: { src: '/images/products/keenout.webp', width: 1024, height: 683 }
  },
  heela: {
    name: 'Heela',
    category: 'Software · Business',
    availability: 'In development',
    audience: 'For businesses that take customer calls',
    description: 'An AI phone receptionist designed to answer common questions and capture details for follow-up.',
    href: '/products/heela/',
    action: 'Learn about Heela'
  },
  pronovo: {
    name: 'Pronovo',
    category: 'Software · Learning',
    availability: 'Free on the web',
    audience: 'For people learning a language',
    description: 'Build confidence with free lessons, pronunciation help and regular practice.',
    href: '/products/pronovo/',
    action: 'Explore Pronovo',
    website: 'https://www.pronovo.org/',
    artwork: { src: '/images/products/pronovo.png', width: 512, height: 512 }
  },
  snipadoo: {
    name: 'Snipadoo',
    category: 'Children’s activity books',
    availability: 'Select paperbacks available',
    audience: 'For children and their grown-ups',
    description: 'Cut, colour and create together with hands-on activity books.',
    href: 'https://www.snipadoo.com/',
    action: 'Browse Snipadoo books',
    artwork: { src: '/images/products/snipadoo.webp', width: 1200, height: 630 }
  }
} as const;

export type Product = typeof products[keyof typeof products];

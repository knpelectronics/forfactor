export const products = {
  keenout: {
    name: 'Keenout',
    availability: 'Live online',
    description: 'Find local events and meet people who share your interests.',
    href: '/products/keenout/',
    action: 'Explore Keenout',
    website: 'https://www.keenout.com.au/',
    artwork: { src: '/images/products/keenout.webp', width: 1024, height: 683 }
  },
  heela: {
    name: 'Heela',
    availability: 'In development',
    description: 'An AI receptionist for businesses that need help answering calls.',
    href: '/products/heela/',
    action: 'Learn about Heela'
  },
  pronovo: {
    name: 'Pronovo',
    availability: 'Free online',
    description: 'Learn a language with lessons and pronunciation guides.',
    href: '/products/pronovo/',
    action: 'Explore Pronovo',
    website: 'https://www.pronovo.org/',
    artwork: { src: '/images/products/pronovo.png', width: 512, height: 512 }
  },
  snipadoo: {
    name: 'Snipadoo',
    availability: 'Paperbacks available',
    description: 'Activity books for kids who like to cut, stick and colour.',
    href: 'https://www.snipadoo.com/',
    action: 'Browse Snipadoo books',
    artwork: { src: '/images/products/snipadoo.webp', width: 1200, height: 630 }
  }
} as const;

export type Product = typeof products[keyof typeof products];

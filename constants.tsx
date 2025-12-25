
import { Service, Testimonial, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'household',
    title: 'Household Shifting',
    description: 'We offer hassle-free home relocation services with high-quality packing materials to ensure the safety of your precious belongings.',
    icon: '🏠',
    image: 'https://picsum.photos/seed/home/800/600'
  },
  {
    id: 'office',
    title: 'Office Relocation',
    description: 'Professional office shifting services minimizing downtime. We handle computers, furniture, and documents with extreme care.',
    icon: '🏢',
    image: 'https://picsum.photos/seed/office/800/600'
  },
  {
    id: 'car-bike',
    title: 'Car & Bike Transport',
    description: 'Specialized vehicle carriers for safe transportation of your cars and bikes across India from Hyderabad.',
    icon: '🚗',
    image: 'https://picsum.photos/seed/car/800/600'
  },
  {
    id: 'warehousing',
    title: 'Storage & Warehousing',
    description: 'Secure, climate-controlled warehousing solutions for short-term and long-term storage of your goods.',
    icon: '📦',
    image: 'https://picsum.photos/seed/warehouse/800/600'
  },
  {
    id: 'packing',
    title: 'Packing & Unpacking',
    description: 'Our expert packers use multi-layer bubble wrap, corrugated sheets, and sturdy boxes for maximum protection.',
    icon: '🎁',
    image: 'https://picsum.photos/seed/packing/800/600'
  },
  {
    id: 'loading',
    title: 'Loading & Unloading',
    description: 'Trained labor for systematic loading and unloading to prevent any damages during the transition.',
    icon: '🚛',
    image: 'https://picsum.photos/seed/truck/800/600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Suresh Kumar',
    location: 'Gachibowli, Hyderabad',
    text: 'Excellent service! The team arrived on time and handled my fragile items with great care. Highly recommended for shifting within Hyderabad.',
    rating: 5
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'Kukatpally, Hyderabad',
    text: 'Moved my office setup recently. The transition was smooth and they even helped in rearranging the desks at the new location.',
    rating: 4
  },
  {
    id: '3',
    name: 'Rajesh Varma',
    location: 'Banjara Hills, Hyderabad',
    text: 'Best experience with car transport. My SUV reached Delhi from Hyderabad without a single scratch. Professional team!',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I get a quote for my shifting?',
    answer: 'You can fill out our inquiry form or call our 24/7 helpline number for a free on-site survey and estimate.'
  },
  {
    question: 'Do you provide insurance for household goods?',
    answer: 'Yes, we provide comprehensive transit insurance to protect your goods against any unforeseen circumstances.'
  },
  {
    question: 'How many days in advance should I book?',
    answer: 'We recommend booking at least 3-5 days in advance, especially during weekends or month-ends to ensure availability.'
  },
  {
    question: 'What materials do you use for packing?',
    answer: 'We use premium quality bubble wrap, corrugated sheets, stretch film, heavy-duty cartons, and specialized crates for fragile items.'
  }
];


import { MenuItem, Review, BusinessInfo, Service } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "McCool Owens & McCool",
  phone: "(205) 463-1395",
  address: "100 Phoenix Ave",
  city: "Carrollton",
  state: "AL",
  zip: "35447",
  hours: {
    mon_fri: "9:00 am - 5:00 pm",
    sat_sun: "Closed"
  },
  website: "http://mccoolowensmccoolattorneysatlaw.localsearch.com"
};

export const SERVICES: Service[] = [
  {
    id: 'legal',
    title: 'Legal Representation',
    shortDescription: 'Expert defense and civil litigation services tailored to your needs.',
    longDescription: 'Our legal team brings decades of experience in bankruptcy, divorce, criminal law, and personal injury. We stand by our clients in Carrollton with integrity and a commitment to justice.',
    benefits: ['Free Initial Consultation', 'Experienced Trial Attorneys', 'Comprehensive Case Evaluation'],
    icon: 'legal',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'accounting',
    title: 'Certified Accounting',
    shortDescription: 'Precision bookkeeping and tax preparation for individuals and businesses.',
    longDescription: 'Navigating the complex world of finance requires a steady hand. Our certified accountants provide meticulous bookkeeping, tax return preparation, and strategic financial planning.',
    benefits: ['Tax Planning & Compliance', 'Business Bookkeeping', 'Estate Financial Management'],
    icon: 'accounting',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hvac',
    title: 'HVAC & Climate Control',
    shortDescription: 'Full-service air conditioning and heating solutions for your home or office.',
    longDescription: 'Keep your environment comfortable year-round. We offer expert installation, maintenance, and emergency repair for all major air conditioning and heating systems.',
    benefits: ['24/7 Emergency Service', 'Energy Efficiency Consulting', 'Certified Technicians'],
    icon: 'hvac',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'realestate',
    title: 'Real Estate & Rentals',
    shortDescription: 'Premier apartment finding and rental management in Pickens County.',
    longDescription: 'Whether you are looking for your next home or managing a portfolio, our real estate experts provide the localized knowledge you need to succeed in the Carrollton market.',
    benefits: ['Verified Rental Listings', 'Professional Property Management', 'Local Market Expertise'],
    icon: 'realestate',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'The Litigator’s Ribs',
    description: 'Slow-smoked St. Louis style ribs with our signature "Brief" BBQ sauce. Evidence of flavor in every bite.',
    price: '$24.99',
    category: 'Main Course',
    image: '/images/menu-ribs.png'
  },
  {
    id: '2',
    name: 'Class Action Platter',
    description: 'A massive spread of brisket, pulled pork, and smoked turkey. Serves the whole jury.',
    price: '$45.00',
    category: 'Main Course',
    image: '/images/menu-platter.png'
  },
  {
    id: '3',
    name: 'Affidavit Appetizers',
    description: 'Crispy fried green tomatoes with a spicy remoulade. Sworn to be delicious.',
    price: '$12.00',
    category: 'Appetizers',
    image: '/images/menu-tomatoes.png'
  },
  {
    id: '4',
    name: 'The Subpoena Sandwich',
    description: 'Stacked high with smoked brisket and pickled onions on a brioche bun.',
    price: '$16.50',
    category: 'Main Course',
    image: '/images/menu-sandwich.png'
  },
  {
    id: '5',
    name: 'Habeas Corpus Honey Cake',
    description: 'Layers of moist cake with local Alabama honey frosting. A sweet closing argument.',
    price: '$9.00',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1542826438-bd32fcf25b73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6',
    name: 'Jurisprudence Julep',
    description: 'Fresh mint, premium bourbon, and simple syrup over crushed ice. Verdict: Refreshing.',
    price: '$11.00',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Judge Harold T.',
    rating: 5,
    comment: 'The only place I know where you can file a motion and order a slab of ribs at the same time. Both are top-notch.',
    date: '2024-05-12'
  },
  {
    id: 'r2',
    author: 'Sarah Jenkins',
    rating: 5,
    comment: 'McCool Owens & McCool handled my small business taxes with such precision, and I celebrated with their Class Action Platter. Highly recommend!',
    date: '2024-06-01'
  },
  {
    id: 'r3',
    author: 'Robert K.',
    rating: 4,
    comment: 'Handled my property rental issues quickly. The atmosphere in the dining area is strictly professional yet surprisingly cozy.',
    date: '2024-07-15'
  },
  {
    id: 'r4',
    author: 'Elena Williams',
    rating: 5,
    comment: 'Their legal counsel was life-changing during my divorce. The staff treated me like family, not just a case number.',
    date: '2024-08-22'
  },
  {
    id: 'r5',
    author: 'Mike Ross',
    rating: 5,
    comment: 'I needed an HVAC repair in the middle of July. They sent a technician out immediately, and I grabbed a Subpoena Sandwich while I waited. 10/10 service.',
    date: '2024-09-10'
  },
  {
    id: 'r6',
    author: 'Alicia F.',
    rating: 5,
    comment: 'The "Law & Dining" concept sounds crazy until you experience it. It just works. The Ribs are arguably the best in Alabama.',
    date: '2024-10-05'
  }
];

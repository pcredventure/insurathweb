import { InsuranceProduct } from '@/types';

export const insuranceProducts: InsuranceProduct[] = [
  {
    id: 'health-1',
    name: 'Health Insurance',
    slug: 'health-insurance',
    description: 'Comprehensive health coverage for you and your family with cashless treatment at 10,000+ hospitals nationwide.',
    shortDescription: 'Complete health protection for your family',
    icon: '🏥',
    features: [
      'Cashless treatment at 10,000+ hospitals',
      'Pre & post hospitalization coverage',
      'Maternity benefits up to ₹50,000',
      'Annual health check-up',
      'Emergency ambulance service',
      'Day care procedures covered'
    ],
    benefits: [
      'Tax benefits under Section 80D',
      'No claim bonus up to 50%',
      'Restoration benefit once per year',
      'Alternative treatment coverage',
      'Mental health coverage',
      'Critical illness coverage'
    ],
    coverage: [
      'Room rent up to ₹5,000 per day',
      'ICU charges covered',
      'Surgery expenses',
      'Diagnostic tests',
      'Medicine costs',
      'Emergency treatment'
    ],
    // Removed pricing - focus on content and lead generation
    category: 'health',
    isPopular: true,
    rating: 4.8,
    reviews: 1250
  },
  {
    id: 'life-1',
    name: 'Life Insurance',
    slug: 'life-insurance',
    description: 'Secure your family\'s future with comprehensive life insurance coverage and flexible premium options.',
    shortDescription: 'Protect your loved ones financially',
    icon: '👨‍👩‍👧‍👦',
    features: [
      'High sum assured up to ₹1 crore',
      'Flexible premium payment options',
      'Term and whole life options',
      'Accidental death benefit',
      'Critical illness rider',
      'Waiver of premium option'
    ],
    benefits: [
      'Tax benefits under Section 80C',
      'Maturity benefits',
      'Death benefit to nominees',
      'Loan against policy',
      'Surrender value',
      'Bonus additions'
    ],
    coverage: [
      'Natural death coverage',
      'Accidental death coverage',
      'Critical illness coverage',
      'Disability coverage',
      'Terminal illness coverage',
      'Suicide clause (after 1 year)'
    ],
    // Removed pricing - focus on content and lead generation
    category: 'life',
    rating: 4.7,
    reviews: 980
  },
  {
    id: 'car-1',
    name: 'Car Insurance',
    slug: 'car-insurance',
    description: 'Complete protection for your car with comprehensive coverage and quick claim settlement.',
    shortDescription: 'Full protection for your vehicle',
    icon: '🚗',
    features: [
      'Zero depreciation coverage',
      'Engine protection',
      'Roadside assistance 24/7',
      'Key replacement',
      'Tyre replacement',
      'Consumables coverage'
    ],
    benefits: [
      'No claim bonus up to 50%',
      'Quick claim settlement',
      'Cashless repairs',
      'Emergency towing',
      'Battery jump start',
      'Fuel delivery'
    ],
    coverage: [
      'Third party liability',
      'Own damage coverage',
      'Personal accident cover',
      'Theft coverage',
      'Fire damage',
      'Natural calamities'
    ],
    // Removed pricing - focus on content and lead generation
    category: 'car',
    isPopular: true,
    rating: 4.6,
    reviews: 2100
  },
  {
    id: 'bike-1',
    name: 'Bike Insurance',
    slug: 'bike-insurance',
    description: 'Affordable two-wheeler insurance with comprehensive coverage and instant policy delivery.',
    shortDescription: 'Protect your two-wheeler',
    icon: '🏍️',
    features: [
      'Instant policy delivery',
      'Zero depreciation add-on',
      'Roadside assistance',
      'Engine protection',
      'Accessories coverage',
      'Consumables coverage'
    ],
    benefits: [
      'No claim bonus up to 50%',
      'Quick renewal',
      'Online claim process',
      'Emergency services',
      'Towing assistance',
      'Battery replacement'
    ],
    coverage: [
      'Third party liability',
      'Own damage coverage',
      'Personal accident cover',
      'Theft coverage',
      'Fire damage',
      'Natural disasters'
    ],
    // Removed pricing - focus on content and lead generation
    category: 'bike',
    rating: 4.5,
    reviews: 1800
  },
  {
    id: 'travel-1',
    name: 'Travel Insurance',
    slug: 'travel-insurance',
    description: 'Travel worry-free with comprehensive travel insurance covering medical emergencies and trip cancellations.',
    shortDescription: 'Safe travels worldwide',
    icon: '✈️',
    features: [
      'Medical emergency coverage',
      'Trip cancellation protection',
      'Baggage loss coverage',
      'Flight delay compensation',
      'Emergency evacuation',
      '24/7 assistance'
    ],
    benefits: [
      'Worldwide coverage',
      'Pre-existing conditions covered',
      'Adventure sports coverage',
      'Family coverage available',
      'Business trip coverage',
      'Student travel insurance'
    ],
    coverage: [
      'Medical expenses abroad',
      'Emergency dental treatment',
      'Trip interruption',
      'Lost baggage',
      'Personal liability',
      'Emergency return home'
    ],
    // Removed pricing - focus on content and lead generation
    category: 'travel',
    rating: 4.7,
    reviews: 750
  },
  {
    id: 'business-1',
    name: 'Business Insurance',
    slug: 'business-insurance',
    description: 'Comprehensive business insurance protecting your company assets, employees, and operations.',
    shortDescription: 'Protect your business',
    icon: '🏢',
    features: [
      'Property damage coverage',
      'Business interruption insurance',
      'Professional liability',
      'Cyber liability coverage',
      'Employee compensation',
      'Product liability'
    ],
    benefits: [
      'Customized coverage',
      'Flexible payment options',
      'Risk assessment included',
      'Claims support',
      'Legal assistance',
      'Business continuity planning'
    ],
    coverage: [
      'Building and contents',
      'Business equipment',
      'Stock and inventory',
      'Loss of profits',
      'Public liability',
      'Employers liability'
    ],
    // Removed pricing - focus on content and lead generation
    category: 'business',
    rating: 4.9,
    reviews: 450
  }
];

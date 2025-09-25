import { FAQ } from '@/types';

export const faqs: FAQ[] = [
  // Health Insurance FAQs
  {
    id: 'health-1',
    question: 'What is covered under health insurance?',
    answer: 'Health insurance typically covers hospitalization expenses, pre and post hospitalization costs, day care procedures, ambulance charges, and in some cases, outpatient treatment. The exact coverage depends on your chosen plan.',
    category: 'health'
  },
  {
    id: 'health-2',
    question: 'Can I get health insurance with pre-existing conditions?',
    answer: 'Yes, you can get health insurance with pre-existing conditions, but there may be a waiting period of 2-4 years before coverage begins for these conditions. Some insurers offer immediate coverage with higher premiums.',
    category: 'health'
  },
  {
    id: 'health-3',
    question: 'What is the waiting period in health insurance?',
    answer: 'The waiting period is the time you must wait before certain benefits become available. Common waiting periods include 2-4 years for pre-existing conditions, 1-2 years for specific diseases, and 9 months for maternity benefits.',
    category: 'health'
  },
  {
    id: 'health-4',
    question: 'How does cashless treatment work?',
    answer: 'Cashless treatment allows you to get medical treatment at network hospitals without paying upfront. The insurance company settles the bill directly with the hospital, subject to policy terms and conditions.',
    category: 'health'
  },

  // Life Insurance FAQs
  {
    id: 'life-1',
    question: 'What is the difference between term and whole life insurance?',
    answer: 'Term life insurance provides coverage for a specific period and pays out only if you die during that term. Whole life insurance provides coverage for your entire life and includes a savings component that builds cash value.',
    category: 'life'
  },
  {
    id: 'life-2',
    question: 'How much life insurance coverage do I need?',
    answer: 'A general rule is to have coverage worth 10-15 times your annual income. Consider your debts, future expenses, children\'s education, and spouse\'s financial needs when determining coverage amount.',
    category: 'life'
  },
  {
    id: 'life-3',
    question: 'Can I change my life insurance beneficiary?',
    answer: 'Yes, you can change your beneficiary at any time by submitting a written request to your insurance company. The change becomes effective once processed and approved.',
    category: 'life'
  },
  {
    id: 'life-4',
    question: 'What happens if I miss a premium payment?',
    answer: 'Most policies have a grace period of 15-30 days. If you miss payment beyond the grace period, your policy may lapse. You can usually reinstate a lapsed policy within a certain timeframe by paying outstanding premiums.',
    category: 'life'
  },

  // Car Insurance FAQs
  {
    id: 'car-1',
    question: 'What is the difference between comprehensive and third-party car insurance?',
    answer: 'Third-party insurance covers damages to other vehicles and people in an accident. Comprehensive insurance covers both third-party damages and your own vehicle\'s damages from accidents, theft, fire, and natural disasters.',
    category: 'car'
  },
  {
    id: 'car-2',
    question: 'How is car insurance premium calculated?',
    answer: 'Car insurance premium is calculated based on factors like vehicle make/model, age, location, driving history, coverage type, add-ons, and no-claim bonus. The IDV (Insured Declared Value) also affects the premium.',
    category: 'car'
  },
  {
    id: 'car-3',
    question: 'What is No Claim Bonus (NCB) in car insurance?',
    answer: 'NCB is a discount on your premium for not making any claims during the policy year. It can range from 20% to 50% and is transferable when you switch insurers or buy a new car.',
    category: 'car'
  },
  {
    id: 'car-4',
    question: 'Can I transfer my car insurance to a new owner?',
    answer: 'Yes, you can transfer your car insurance to a new owner by submitting a transfer form, new owner\'s documents, and paying the transfer fee. The new owner gets the remaining policy period and NCB benefits.',
    category: 'car'
  },

  // Bike Insurance FAQs
  {
    id: 'bike-1',
    question: 'Is bike insurance mandatory in India?',
    answer: 'Yes, third-party bike insurance is mandatory in India as per the Motor Vehicles Act. However, comprehensive insurance is optional but highly recommended for complete protection.',
    category: 'bike'
  },
  {
    id: 'bike-2',
    question: 'What add-ons are available for bike insurance?',
    answer: 'Common add-ons include zero depreciation, engine protection, roadside assistance, personal accident cover, accessories coverage, and return to invoice. These provide additional protection for specific risks.',
    category: 'bike'
  },
  {
    id: 'bike-3',
    question: 'How do I claim bike insurance?',
    answer: 'To claim bike insurance, inform your insurer immediately, file an FIR if required, submit claim documents, get vehicle inspected, and follow the claim process. For cashless claims, use network garages.',
    category: 'bike'
  },

  // Travel Insurance FAQs
  {
    id: 'travel-1',
    question: 'When should I buy travel insurance?',
    answer: 'It\'s best to buy travel insurance as soon as you book your trip to get maximum coverage. Some policies offer pre-departure cancellation coverage only if purchased within a certain timeframe.',
    category: 'travel'
  },
  {
    id: 'travel-2',
    question: 'Does travel insurance cover COVID-19?',
    answer: 'Many travel insurance policies now include COVID-19 coverage, including medical expenses, trip cancellation due to illness, and emergency evacuation. Check your policy terms for specific coverage details.',
    category: 'travel'
  },
  {
    id: 'travel-3',
    question: 'What is not covered under travel insurance?',
    answer: 'Common exclusions include pre-existing medical conditions, extreme sports injuries, alcohol-related incidents, war/terrorism, pregnancy complications, and losses due to negligence or illegal activities.',
    category: 'travel'
  },

  // Business Insurance FAQs
  {
    id: 'business-1',
    question: 'What types of business insurance do I need?',
    answer: 'Essential business insurance includes general liability, property insurance, professional liability, workers\' compensation, and cyber liability. The specific types depend on your business nature and risks.',
    category: 'business'
  },
  {
    id: 'business-2',
    question: 'How much does business insurance cost?',
    answer: 'Business insurance costs vary based on business size, industry, location, coverage needs, and risk factors. Small businesses typically pay ₹5,000-₹50,000 annually, while larger businesses may pay more.',
    category: 'business'
  },
  {
    id: 'business-3',
    question: 'Can I customize my business insurance policy?',
    answer: 'Yes, most insurers offer customizable business insurance policies. You can choose coverage limits, deductibles, add-ons, and policy terms based on your specific business needs and budget.',
    category: 'business'
  },

  // General FAQs
  {
    id: 'general-1',
    question: 'How do I choose the right insurance policy?',
    answer: 'Consider your specific needs, budget, coverage requirements, insurer reputation, claim settlement ratio, customer service, and policy terms. Compare multiple options and read reviews before making a decision.',
    category: 'general'
  },
  {
    id: 'general-2',
    question: 'What documents do I need to buy insurance?',
    answer: 'Common documents include identity proof, address proof, income proof, medical reports (for health/life insurance), vehicle documents (for motor insurance), and business registration (for business insurance).',
    category: 'general'
  },
  {
    id: 'general-3',
    question: 'How long does it take to process an insurance claim?',
    answer: 'Claim processing time varies by insurance type and complexity. Simple claims may be processed in 3-7 days, while complex claims can take 15-30 days. Motor insurance claims are typically faster than health insurance claims.',
    category: 'general'
  },
  {
    id: 'general-4',
    question: 'Can I cancel my insurance policy?',
    answer: 'Yes, you can cancel most insurance policies within the free-look period (15-30 days) for a full refund. After this period, cancellation terms vary by policy type and may involve surrender charges.',
    category: 'general'
  }
];

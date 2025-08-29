import { Service } from '@/types/booking';

export const services: Service[] = [
  // Hair Services
  {
    id: '1',
    name: 'Women\'s Haircut & Style',
    description: 'Professional haircut with wash, blow dry, and styling',
    duration: 60,
    price: 450,
    category: 'Hair'
  },
  {
    id: '2',
    name: 'Men\'s Haircut & Style',
    description: 'Classic or modern men\'s haircut with styling',
    duration: 45,
    price: 280,
    category: 'Hair'
  },
  {
    id: '3',
    name: 'Kids Haircut (Under 12)',
    description: 'Gentle haircut for children with fun styling',
    duration: 30,
    price: 180,
    category: 'Hair'
  },
  {
    id: '4',
    name: 'Full Colour',
    description: 'Complete hair colour with premium products',
    duration: 120,
    price: 750,
    category: 'Hair'
  },
  {
    id: '5',
    name: 'Highlights',
    description: 'Partial or full highlights for natural dimension',
    duration: 90,
    price: 550,
    category: 'Hair'
  },
  {
    id: '6',
    name: 'Balayage',
    description: 'Hand-painted highlights for natural sun-kissed look',
    duration: 150,
    price: 850,
    category: 'Hair'
  },
  {
    id: '7',
    name: 'Root Touch-Up',
    description: 'Colour touch-up for regrowth areas',
    duration: 60,
    price: 350,
    category: 'Hair'
  },
  {
    id: '8',
    name: 'Hair Treatment',
    description: 'Deep conditioning treatment for damaged hair',
    duration: 45,
    price: 250,
    category: 'Hair'
  },
  {
    id: '9',
    name: 'Keratin Treatment',
    description: 'Smoothing treatment for frizzy hair',
    duration: 180,
    price: 1200,
    category: 'Hair'
  },
  {
    id: '10',
    name: 'Hair Extensions',
    description: 'Professional hair extensions application',
    duration: 240,
    price: 1500,
    category: 'Hair'
  },
  {
    id: '11',
    name: 'Blow Dry & Style',
    description: 'Wash, blow dry, and professional styling',
    duration: 45,
    price: 200,
    category: 'Hair'
  },
  {
    id: '12',
    name: 'Updo & Special Occasion',
    description: 'Elegant updo for weddings and special events',
    duration: 90,
    price: 400,
    category: 'Hair'
  },
  {
    id: '13',
    name: 'Hair Trim',
    description: 'Quick trim to maintain your style',
    duration: 20,
    price: 120,
    category: 'Hair'
  },

  // Nails Services
  {
    id: '14',
    name: 'Manicure',
    description: 'Classic manicure with nail shaping and polish',
    duration: 45,
    price: 180,
    category: 'Nails'
  },
  {
    id: '15',
    name: 'Gel Manicure',
    description: 'Long-lasting gel polish manicure',
    duration: 60,
    price: 250,
    category: 'Nails'
  },
  {
    id: '16',
    name: 'Pedicure',
    description: 'Relaxing pedicure with foot care and polish',
    duration: 60,
    price: 220,
    category: 'Nails'
  },
  {
    id: '17',
    name: 'Gel Pedicure',
    description: 'Long-lasting gel polish pedicure',
    duration: 75,
    price: 280,
    category: 'Nails'
  },
  {
    id: '18',
    name: 'Nail Art',
    description: 'Creative nail art and designs',
    duration: 30,
    price: 150,
    category: 'Nails'
  },

  // Beauty Services
  {
    id: '19',
    name: 'Brows & Threading',
    description: 'Professional eyebrow shaping and threading',
    duration: 30,
    price: 120,
    category: 'Beauty'
  },
  {
    id: '20',
    name: 'Spray Tan',
    description: 'Professional spray tan application',
    duration: 45,
    price: 300,
    category: 'Beauty'
  },
  {
    id: '21',
    name: 'Make Up',
    description: 'Professional makeup application for any occasion',
    duration: 60,
    price: 350,
    category: 'Beauty'
  },
  {
    id: '22',
    name: 'Massage',
    description: 'Relaxing head and shoulder massage',
    duration: 30,
    price: 200,
    category: 'Beauty'
  },
  {
    id: '23',
    name: 'Facial',
    description: 'Rejuvenating facial treatment',
    duration: 60,
    price: 400,
    category: 'Beauty'
  },

  // Bridal Services
  {
    id: '24',
    name: 'Bridal Hair',
    description: 'Complete bridal hair styling and consultation',
    duration: 120,
    price: 800,
    category: 'Bridal'
  },
  {
    id: '25',
    name: 'Bridal Makeup',
    description: 'Professional bridal makeup application',
    duration: 90,
    price: 600,
    category: 'Bridal'
  },
  {
    id: '26',
    name: 'Bridal Package',
    description: 'Complete bridal hair and makeup package',
    duration: 180,
    price: 1200,
    category: 'Bridal'
  },
  {
    id: '27',
    name: 'Bridesmaid Hair',
    description: 'Hair styling for bridesmaids',
    duration: 60,
    price: 350,
    category: 'Bridal'
  },

  // Skin Services
  {
    id: '28',
    name: 'Laser Hair Removal',
    description: 'Professional laser hair removal treatment',
    duration: 45,
    price: 500,
    category: 'Skin'
  },
  {
    id: '29',
    name: 'Skin Consultation',
    description: 'Professional skin analysis and consultation',
    duration: 30,
    price: 100,
    category: 'Skin'
  },
  {
    id: '30',
    name: 'Chemical Peel',
    description: 'Professional chemical peel treatment',
    duration: 60,
    price: 450,
    category: 'Skin'
  },
  {
    id: '31',
    name: 'Microdermabrasion',
    description: 'Exfoliating microdermabrasion treatment',
    duration: 45,
    price: 380,
    category: 'Skin'
  },
  {
    id: '32',
    name: 'Hair & Scalp Consultation',
    description: 'Professional consultation for hair concerns',
    duration: 30,
    price: 100,
    category: 'Skin'
  }
];

export const getServiceById = (id: string): Service | undefined => {
  return services.find(service => service.id === id);
};

export const getServicesByCategory = (category: string): Service[] => {
  return services.filter(service => service.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(services.map(service => service.category)));
};
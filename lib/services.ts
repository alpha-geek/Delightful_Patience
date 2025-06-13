import { Service } from '@/types/booking';

export const services: Service[] = [
  {
    id: '1',
    name: 'Classic Facial',
    description: 'Deep cleansing facial with extraction and moisturizing',
    duration: 60,
    price: 450,
    category: 'Facial Treatments'
  },
  {
    id: '2',
    name: 'Hydrating Facial',
    description: 'Intensive hydration treatment for dry and dehydrated skin',
    duration: 75,
    price: 550,
    category: 'Facial Treatments'
  },
  {
    id: '3',
    name: 'Anti-Aging Facial',
    description: 'Advanced treatment targeting fine lines and wrinkles',
    duration: 90,
    price: 750,
    category: 'Facial Treatments'
  },
  {
    id: '4',
    name: 'Gel Manicure',
    description: 'Long-lasting gel polish manicure with nail art options',
    duration: 45,
    price: 280,
    category: 'Nail Services'
  },
  {
    id: '5',
    name: 'Gel Pedicure',
    description: 'Relaxing pedicure with gel polish and foot massage',
    duration: 60,
    price: 350,
    category: 'Nail Services'
  },
  {
    id: '6',
    name: 'Full Body Massage',
    description: 'Therapeutic full body massage for relaxation and tension relief',
    duration: 90,
    price: 650,
    category: 'Massage Therapy'
  },
  {
    id: '7',
    name: 'Hot Stone Massage',
    description: 'Luxurious massage using heated volcanic stones',
    duration: 75,
    price: 750,
    category: 'Massage Therapy'
  },
  {
    id: '8',
    name: 'Eyebrow Shaping',
    description: 'Professional eyebrow shaping and tinting',
    duration: 30,
    price: 180,
    category: 'Beauty Services'
  },
  {
    id: '9',
    name: 'Eyelash Extensions',
    description: 'Individual lash extensions for natural or dramatic look',
    duration: 120,
    price: 650,
    category: 'Beauty Services'
  },
  {
    id: '10',
    name: 'Bridal Package',
    description: 'Complete bridal beauty package including facial, nails, and makeup',
    duration: 180,
    price: 1200,
    category: 'Special Packages'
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
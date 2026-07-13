import { Property } from './types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Luxury Villa',
    location: 'Maitama, Abuja',
    price: '₦850,000,000',
    beds: 5,
    baths: 6,
    sqft: 8500,
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600',
    type: 'sale',
    status: 'available',
    description: 'Experience unparalleled luxury in this stunning modern villa located in the prestigious Maitama district. Featuring smart home technology, a private cinema, infinity pool, and expansive landscaped gardens.',
    amenities: ['Smart Home Integration', 'Infinity Pool', 'Home Cinema', 'Gourmet Kitchen', 'Servants Quarters', '24/7 Security'],
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600607687931-cebf10cbdf13?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1600'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '+234 800 123 4567',
      email: 'sarah.j@lumbabridge.com',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    }
  },
  {
    id: '2',
    title: 'Contemporary Duplex',
    location: 'Asokoro, Abuja',
    price: '₦450,000,000',
    beds: 4,
    baths: 4.5,
    sqft: 5200,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
    type: 'sale',
    status: 'available',
    description: 'A beautiful contemporary duplex offering spacious living areas with high ceilings and floor-to-ceiling windows. Perfect for elegant entertaining and comfortable family living.',
    amenities: ['High Ceilings', 'Panoramic Views', 'Fitted Kitchen', 'Walk-in Closets', 'Backup Generator', 'Parking Space'],
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600'
    ],
    agent: {
      name: 'Michael Okorie',
      phone: '+234 801 234 5678',
      email: 'michael.o@lumbabridge.com',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'
    }
  },
  {
    id: '3',
    title: 'Luxury Terrace Apartment',
    location: 'Wuse II, Abuja',
    price: '₦280,000,000',
    beds: 3,
    baths: 3,
    sqft: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1600607687931-cebf10cbdf13?auto=format&fit=crop&q=80&w=1600',
    type: 'sale',
    status: 'available',
    description: 'This prime terrace apartment in the heart of Wuse II boasts contemporary finishings, a state-of-the-art kitchen, and access to premium lifestyle amenities in the building.',
    amenities: ['Gym Access', 'Swimming Pool', 'Concierge', 'Underground Parking', 'Smart Lock', 'Balcony'],
    gallery: [
      'https://images.unsplash.com/photo-1600607687931-cebf10cbdf13?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '+234 800 123 4567',
      email: 'sarah.j@lumbabridge.com',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    }
  },
  {
    id: '4',
    title: 'Premium Smart Home',
    location: 'Gwarimpa, Abuja',
    price: '₦320,000,000',
    beds: 4,
    baths: 5,
    sqft: 4800,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
    type: 'sale',
    status: 'available',
    description: 'Fully automated smart home with voice-controlled lighting, climate, and security systems. Features a spacious open plan design with exquisite modern detailing.',
    amenities: ['Home Automation', 'Solar Powered', 'Spacious Yard', 'En-suite Bathrooms', 'CCTV System', 'Water Treatment'],
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600'
    ],
    agent: {
      name: 'Michael Okorie',
      phone: '+234 801 234 5678',
      email: 'michael.o@lumbabridge.com',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'
    }
  },
  {
    id: '5',
    title: 'Exclusive Mansion',
    location: 'Katampe Extension, Abuja',
    price: '₦1,200,000,000',
    beds: 7,
    baths: 8,
    sqft: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    type: 'sale',
    status: 'available',
    description: 'A masterpiece of architectural design set on elevated grounds offering breathtaking city views. Enjoy grand living with multiple lounges, a private elevator, and a lush outdoor entertainment area.',
    amenities: ['Private Elevator', 'Wine Cellar', 'Tennis Court', 'Guest House', 'Outdoor Kitchen', 'Helipad Access'],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600607687931-cebf10cbdf13?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '+234 800 123 4567',
      email: 'sarah.j@lumbabridge.com',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    }
  },
  {
    id: '6',
    title: 'Serviced Penthouse',
    location: 'Central Business District, Abuja',
    price: '₦550,000,000',
    beds: 4,
    baths: 4,
    sqft: 6000,
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1600',
    type: 'sale',
    status: 'available',
    description: 'Live above it all in this spectacular serviced penthouse. The residence features expansive wrap-around terraces, ultra-premium fixtures, and hotel-style living right in the city center.',
    amenities: ['Wrap-around Balcony', 'High-speed Internet', 'Rooftop Lounge', 'Daily Cleaning setup', 'Spa Access', 'Secure Parking'],
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600'
    ],
    agent: {
      name: 'Michael Okorie',
      phone: '+234 801 234 5678',
      email: 'michael.o@lumbabridge.com',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'
    }
  }
];

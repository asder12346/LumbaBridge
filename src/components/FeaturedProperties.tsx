import { properties } from '../data';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';

interface FeaturedPropertiesProps {
  onSelectProperty: (property: Property) => void;
}

export default function FeaturedProperties({ onSelectProperty }: FeaturedPropertiesProps) {
  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">Our Listings</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Discover Featured Properties</h3>
          </div>
          <button className="mt-6 md:mt-0 px-6 py-2 border-2 border-gray-900 text-gray-900 font-medium rounded-full hover:bg-gray-900 hover:text-white transition-colors">
            View All Properties
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => onSelectProperty(property)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    For {property.type}
                  </span>
                </div>
                <img 
                  src={property.imageUrl} 
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="p-6">
                <div className="text-2xl font-bold text-gray-900 mb-2">
                  {property.price}
                </div>
                <h4 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                  {property.title}
                </h4>
                <div className="flex items-center text-gray-500 mb-4 text-sm">
                  <MapPin size={16} className="mr-1 text-amber-500" />
                  {property.location}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Bed size={18} className="text-amber-500" />
                    <span className="font-medium text-sm">{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath size={18} className="text-amber-500" />
                    <span className="font-medium text-sm">{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Square size={18} className="text-amber-500" />
                    <span className="font-medium text-sm">{property.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

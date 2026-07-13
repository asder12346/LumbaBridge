import { Property } from '../types';
import { ArrowLeft, MapPin, Bed, Bath, Square, Check, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface PropertyDetailsProps {
  property: Property;
  onBack: () => void;
}

export default function PropertyDetails({ property, onBack }: PropertyDetailsProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = property.gallery && property.gallery.length > 0 ? property.gallery : [property.imageUrl];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [property]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-24 pt-32 min-h-screen bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-amber-600 font-medium mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Properties
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content (Images + Details) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  For {property.type}
                </span>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {property.status}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">{property.title}</h1>
              <div className="flex items-center text-gray-500 text-lg">
                <MapPin size={20} className="mr-2 text-amber-500" />
                {property.location}
              </div>
            </div>

            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-sm relative group">
                <img 
                  src={images[activeImageIndex]} 
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              {images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-24 h-24 md:w-32 md:h-24 rounded-xl overflow-hidden flex-shrink-0 transition-all ${
                        activeImageIndex === idx ? 'ring-2 ring-amber-500 ring-offset-2' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Gallery thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 grid grid-cols-3 gap-4 text-center divide-x divide-gray-100">
              <div className="flex flex-col items-center justify-center">
                <Bed size={28} className="text-amber-500 mb-2" />
                <span className="text-2xl font-bold text-gray-900">{property.beds}</span>
                <span className="text-sm text-gray-500 font-medium">Bedrooms</span>
              </div>
              <div className="flex flex-col items-center justify-center">
                <Bath size={28} className="text-amber-500 mb-2" />
                <span className="text-2xl font-bold text-gray-900">{property.baths}</span>
                <span className="text-sm text-gray-500 font-medium">Bathrooms</span>
              </div>
              <div className="flex flex-col items-center justify-center">
                <Square size={28} className="text-amber-500 mb-2" />
                <span className="text-2xl font-bold text-gray-900">{property.sqft}</span>
                <span className="text-sm text-gray-500 font-medium">Square Feet</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Overview</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {property.description || 'No description available for this property.'}
              </p>
            </div>

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Features & Amenities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="bg-amber-100 p-1.5 rounded-full text-amber-600">
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <span className="text-gray-700 font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Price Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 sticky top-32 text-center">
              <span className="block text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Asking Price</span>
              <div className="text-4xl font-bold text-amber-600 mb-8">{property.price}</div>
              <div className="flex flex-col gap-4">
                <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-amber-600/20">
                  Request a Tour
                </button>
                <button className="w-full bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-bold py-4 rounded-xl transition-colors">
                  Make an Offer
                </button>
              </div>
            </div>

            {/* Agent Contact Card */}
            {property.agent && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Listed By</h3>
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-4 border-amber-50">
                  <img src={property.agent.imageUrl} alt={property.agent.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-1">{property.agent.name}</h4>
                <p className="text-amber-600 font-medium text-sm mb-6">Senior Property Consultant</p>
                
                <div className="space-y-3">
                  <a href={`tel:${property.agent.phone}`} className="flex items-center justify-center gap-3 text-gray-600 hover:text-amber-600 font-medium transition-colors p-3 rounded-lg hover:bg-gray-50">
                    <Phone size={20} />
                    {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center justify-center gap-3 text-gray-600 hover:text-amber-600 font-medium transition-colors p-3 rounded-lg hover:bg-gray-50">
                    <Mail size={20} />
                    Email Agent
                  </a>
                </div>
              </div>
            )}
            
          </div>
          
        </div>

      </div>
    </motion.div>
  );
}

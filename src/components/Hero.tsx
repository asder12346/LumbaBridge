import { Search, MapPin, Building, CircleDollarSign } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000)' }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-gray-900/40" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-gray-900/60 to-transparent" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-black/30 backdrop-blur-md text-amber-500 text-sm font-semibold tracking-wider mb-6 border border-white/20">
            WHERE ROYALTY MEETS AFFORDABILITY
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 drop-shadow-lg leading-tight">
            Find Your Next <br/> <span className="text-amber-500 font-serif italic">Perfect Home</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-12 drop-shadow-md">
            Discover luxury properties, expert insights, and unparalleled service in Maitama, Asokoro, and beyond.
          </p>
        </motion.div>

        {/* Search Bar Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-2 md:p-4 backdrop-blur-md border border-white/40"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center">
            
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border-b md:border-b-0 md:border-r border-gray-200">
              <MapPin className="text-amber-500" size={24} />
              <div className="flex flex-col text-left w-full">
                <span className="text-xs text-gray-500 font-semibold uppercase">Location</span>
                <input 
                  type="text" 
                  placeholder="e.g. Maitama, Abuja" 
                  className="w-full bg-transparent outline-none text-gray-900 font-medium placeholder:font-normal placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border-b md:border-b-0 md:border-r border-gray-200">
              <Building className="text-amber-500" size={24} />
              <div className="flex flex-col text-left w-full">
                <span className="text-xs text-gray-500 font-semibold uppercase">Property Type</span>
                <select className="w-full bg-transparent outline-none text-gray-900 font-medium appearance-none cursor-pointer">
                  <option>All Types</option>
                  <option>Villa</option>
                  <option>Duplex</option>
                  <option>Apartment</option>
                  <option>Land</option>
                </select>
              </div>
            </div>

            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              <CircleDollarSign className="text-amber-500" size={24} />
              <div className="flex flex-col text-left w-full">
                <span className="text-xs text-gray-500 font-semibold uppercase">Price Range</span>
                <select className="w-full bg-transparent outline-none text-gray-900 font-medium appearance-none cursor-pointer">
                  <option>Any Price</option>
                  <option>₦100M - ₦300M</option>
                  <option>₦300M - ₦600M</option>
                  <option>₦600M+</option>
                </select>
              </div>
            </div>

            <button className="w-full md:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-600/30">
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

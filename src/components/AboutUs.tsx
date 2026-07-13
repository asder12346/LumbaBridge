import { motion } from 'motion/react';
import { Award, Building2, Users } from 'lucide-react';

export default function AboutUs() {
  const stats = [
    { label: 'Years Experience', value: '15+', icon: <Award size={24} className="text-amber-500" /> },
    { label: 'Properties Sold', value: '1000+', icon: <Building2 size={24} className="text-amber-500" /> },
    { label: 'Happy Clients', value: '850+', icon: <Users size={24} className="text-amber-500" /> },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1600" 
                alt="Modern Real Estate Building" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gray-900/10"></div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-8 -right-8 bg-gray-900 text-white p-8 rounded-2xl shadow-xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold font-serif text-amber-500">#1</span>
                <div>
                  <p className="font-bold text-lg leading-tight uppercase tracking-widest text-white">Luxury</p>
                  <p className="text-gray-400 text-sm">Real Estate Agency</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">About Lumba Bridge</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-serif leading-tight">
              Where Royalty Meets Affordability.
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Lumba Bridge, we believe that everyone deserves to live like royalty without compromising their financial stability. As a premier global shelter and properties company, we specialize in curating an extraordinary portfolio of luxury homes and investment properties across Abuja's most desirable neighborhoods.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our dedicated team of professionals brings decades of combined experience, ensuring that every transaction is seamless, transparent, and tailored to your unique aspirations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-gray-100">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="space-y-3"
                >
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

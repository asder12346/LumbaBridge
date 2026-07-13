import { ShieldCheck, Handshake, TrendingUp, Key } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const services = [
    {
      icon: <ShieldCheck size={32} className="text-amber-600" />,
      title: 'Trust & Security',
      description: 'We ensure all properties undergo rigorous legal and structural verifications for your peace of mind.'
    },
    {
      icon: <Handshake size={32} className="text-amber-600" />,
      title: 'Expert Negotiation',
      description: 'Our experienced agents secure the best possible market rates and terms for your property transactions.'
    },
    {
      icon: <TrendingUp size={32} className="text-amber-600" />,
      title: 'Investment Advisory',
      description: 'Discover high-yield real estate opportunities in premium locations across Abuja with expert guidance.'
    },
    {
      icon: <Key size={32} className="text-amber-600" />,
      title: 'Property Management',
      description: 'Comprehensive management services ensuring your real estate assets retain value and generate income.'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Unparalleled Real Estate Services</h3>
          <p className="text-lg text-gray-600">
            We redefine the real estate experience through integrity, market insight, and dedicating ourselves to your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 p-8 rounded-2xl hover:bg-amber-600 group transition-colors duration-300 shadow-sm"
            >
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-white transition-colors">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed group-hover:text-amber-50 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactUs() {
  return (
    <section id="contact" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">Get in Touch</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">Reach out today</h3>
          <p className="text-lg text-gray-600">
            Have a question about a property, or ready to start your journey with Lumba Bridge? Our experts are here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div className="space-y-10">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h4>
            
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                <MapPin size={24} className="text-gray-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h5 className="font-bold text-gray-900 text-lg mb-2">Our Office</h5>
                <p className="text-gray-600 leading-relaxed">
                  Suite 12, Premium Plaza, <br/>
                  Maitama, Abuja, <br/>
                  Nigeria
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                <Phone size={24} className="text-gray-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h5 className="font-bold text-gray-900 text-lg mb-2">Phone</h5>
                <p className="text-gray-600 leading-relaxed">
                  Sales: +234 (0) 800 000 0000<br/>
                  Support: +234 (0) 800 000 0001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                <Mail size={24} className="text-gray-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h5 className="font-bold text-gray-900 text-lg mb-2">Email</h5>
                <p className="text-gray-600 leading-relaxed">
                  info@lumbabridge.com<br/>
                  sales@lumbabridge.com
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-10"
          >
            <h4 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-4">Send us a Message</h4>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                <textarea id="message" rows={5} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-600/30">
                <Send size={20} />
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

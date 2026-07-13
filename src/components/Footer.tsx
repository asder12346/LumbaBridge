import { Home, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 pt-20 pb-10 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex items-center justify-center">
                <span className="text-4xl font-bold font-sans text-white">L</span>
                <div className="absolute left-[1px] bottom-[5px] w-2.5 h-2.5 bg-gray-900 z-10 hidden md:block" style={{ padding: '2px' }}>
                  <div className="w-full h-full bg-amber-500"></div>
                </div>
                {/* Mobile version without background trick needed or simplified */}
                <div className="absolute left-[1px] bottom-[5px] w-2.5 h-2.5 bg-gray-900 z-10 md:hidden" style={{ padding: '2px' }}>
                  <div className="w-full h-full bg-amber-500"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-widest uppercase leading-none text-white">
                  LUMBA BRIDGE
                </span>
                <span className="text-[0.45rem] tracking-wider uppercase mt-1 font-semibold text-gray-400">
                  Global Shelter and Properties Limited
                </span>
              </div>
            </div>
            <p className="text-amber-500 font-medium italic mb-2">
              "..Where Royalty meets affordability.."
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium luxury real estate agency dedicated to connecting you with the finest properties in Abuja and beyond. Your success is our mission.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Properties for Sale', 'Properties for Rent', 'About Us', 'Agents', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-amber-500 transition-colors text-gray-400 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-amber-500"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="text-amber-500 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-400 leading-relaxed">Suite 12, Premium Plaza, Maitama, Abuja, Nigeria</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-amber-500 flex-shrink-0" size={20} />
                <span className="text-gray-400">+234 (0) 800 000 0000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-amber-500 flex-shrink-0" size={20} />
                <span className="text-gray-400">info@lumbabridge.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter to receive the latest updates and property offers.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg outline-none focus:border-amber-500 transition-colors"
                required
              />
              <button 
                type="submit" 
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 Lumba Bridge. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

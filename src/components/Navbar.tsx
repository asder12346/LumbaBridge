import { useState, useEffect } from 'react';
import { Home, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Properties', href: '#properties' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-4 text-gray-900'
          : 'bg-transparent py-6 text-white'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="relative flex items-center justify-center">
              <span className={cn("text-4xl font-bold font-sans tracking-tighter", isScrolled ? "text-gray-900" : "text-white")}>L</span>
              <div className={cn("absolute left-[1px] bottom-[5px] w-2.5 h-2.5 z-10", isScrolled ? "bg-white" : "bg-transparent")}>
                <div className="w-full h-full bg-amber-500"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className={cn("font-bold text-xl tracking-widest uppercase leading-none", isScrolled ? "text-gray-900" : "text-white")}>
                LUMBA BRIDGE
              </span>
              <span className={cn("text-[0.45rem] tracking-wider uppercase mt-1 font-semibold", isScrolled ? "text-gray-600" : "text-gray-300")}>
                Global Shelter and Properties Limited
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-amber-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button className={cn(
              "px-5 mx-0 py-2.5 text-sm font-semibold rounded-full transition-all",
              isScrolled 
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-white text-gray-900 hover:bg-gray-100"
            )}>
              Contact Agent
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 md:hidden"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-900 font-medium text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full mt-4 bg-amber-600 text-white px-5 py-3 rounded-lg font-semibold">
                Contact Agent
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

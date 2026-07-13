import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Oluwaseun Adebayo",
    role: "First-time Homeowner",
    content: "Lumba Bridge made my dream of owning a home in Abuja a reality. Their team was transparent, professional, and held my hand through the entire process. Truly a royal experience!",
  },
  {
    id: 2,
    name: "Chidinma Okafor",
    role: "Property Investor",
    content: "As an investor, I look for properties with high yield potential. Lumba Bridge has consistently provided me with prime real estate opportunities. Their market knowledge is unmatched.",
  },
  {
    id: 3,
    name: "Dr. Aminu Kano",
    role: "Resident",
    content: "The level of affordability they offer without compromising on quality or luxury is astounding. We moved into our new home last month and couldn't be happier with the build quality.",
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">What Our Clients Say</h3>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel */}
          <div className="relative h-[320px] md:h-[250px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-16"
              >
                <Quote className="w-12 h-12 text-amber-500 mb-6 opacity-50" />
                <p className="text-xl md:text-2xl text-gray-700 italic mb-8">
                  "{testimonials[currentIndex].content}"
                </p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonials[currentIndex].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button 
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-white shadow-md text-gray-600 hover:text-amber-600 hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    idx === currentIndex ? 'bg-amber-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-white shadow-md text-gray-600 hover:text-amber-600 hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

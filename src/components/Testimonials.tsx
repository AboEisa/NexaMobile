import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ahmed Hassan',
    role: 'Founder, Charity Org',
    content: 'NexaMobile built our donation app from scratch using Flutter. The RTL Arabic support was flawless and the app launched on both stores without issues. Highly professional team.',
    rating: 5,
  },
  {
    name: 'Sara Khalil',
    role: 'Product Lead, HealthTech Startup',
    content: 'The Se7ti AI app they developed exceeded our expectations. Clean architecture, smooth animations, and the AI integration was implemented perfectly. Great communication throughout.',
    rating: 5,
  },
  {
    name: 'Mohamed El-Sayed',
    role: 'CEO, MSA Company',
    content: 'Our multilingual corporate website (AR/EN) looks stunning. The Next.js + Tailwind stack delivers excellent performance and SEO. NexaMobile handled everything end-to-end.',
    rating: 5,
  },
  {
    name: 'Lina Fares',
    role: 'CTO, E-Commerce Platform',
    content: 'We needed a cross-platform e-commerce app fast. NexaMobile delivered a Flutter solution with Firebase backend in record time. Clean code, well documented, and scalable.',
    rating: 5,
  },
  {
    name: 'Omar Tarek',
    role: 'Founder, Real Estate App',
    content: 'The Kotlin + Jetpack Compose app they built is exactly what we envisioned. Material Design 3 looks amazing and the performance is top-notch. Post-launch support has been excellent.',
    rating: 5,
  },
  {
    name: 'Nour Ibrahim',
    role: 'Director, SaaS Company',
    content: 'NexaMobile developed our SaaS dashboard with Next.js and PostgreSQL. The real-time analytics, role-based access, and responsive design are exactly what our clients needed.',
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            Do not just take our word for it. Here is what our clients have to say about working with us.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative"
      >
        <div className="flex animate-marquee gap-6 py-4">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${index}`}
              className="flex-shrink-0 w-[300px] sm:w-[350px] p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary-500/30 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-dark-300 leading-relaxed mb-6 text-sm">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                  <div className="text-xs text-dark-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

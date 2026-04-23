import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Users, Lightbulb, Rocket } from 'lucide-react';
import TiltCard from './TiltCard';

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'Every project starts with understanding your goals and ends with exceeding your expectations.',
  },
  {
    icon: Users,
    title: 'Client-Focused',
    description: 'We prioritize transparent communication and collaboration throughout the entire development process.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We stay ahead of technology trends to deliver cutting-edge solutions that give you a competitive edge.',
  },
  {
    icon: Rocket,
    title: 'Results Oriented',
    description: 'Our success is measured by the tangible impact our solutions have on your business growth.',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={sectionRef}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              We Are a Team of{' '}
              <span className="text-gradient">Digital Creators</span>
            </h2>
            <p className="text-dark-400 text-lg leading-relaxed mb-6">
              NexaMobile is a Mobile & Web Development Studio based in Cairo, Egypt. From the first wireframe
              to Play Store deployment or live web launch, our team handles every layer of your digital product —
              so you get a polished, production-ready solution that ships on time and scales with your business.
            </p>
            <p className="text-dark-400 leading-relaxed mb-8">
              We specialize in native Android (Kotlin & Jetpack Compose), native iOS (Swift & SwiftUI),
              Flutter cross-platform, Next.js web development, and robust backend solutions with Node.js.
              We also provide full RTL (Arabic) support and multilingual (AR/EN) localization.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-6 py-4 rounded-xl glass text-center">
                <div className="text-2xl font-bold text-white">$30–$100</div>
                <div className="text-sm text-dark-400">Hourly Rate</div>
              </div>
              <div className="px-6 py-4 rounded-xl glass text-center">
                <div className="text-2xl font-bold text-white">Cairo</div>
                <div className="text-sm text-dark-400">Egypt GMT+2</div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                >
                  <TiltCard className="p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300 group h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-dark-400 leading-relaxed">{value.description}</p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

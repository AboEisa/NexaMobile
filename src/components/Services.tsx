import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Smartphone, Globe, Paintbrush, Database, Code2 } from 'lucide-react';
import TiltCard from './TiltCard';

const services = [
  {
    icon: Smartphone,
    title: 'Native Android',
    description: 'Kotlin & Jetpack Compose with Clean Architecture & MVVM, Material Design 3, fluid animations, and full RTL (Arabic) support.',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: Code2,
    title: 'Native iOS',
    description: 'Swift & SwiftUI with clean, App Store-ready UIs and seamless Apple ecosystem integration.',
    color: 'from-accent-500 to-accent-600',
  },
  {
    icon: Smartphone,
    title: 'Flutter Cross-Platform',
    description: 'Pixel-perfect UI for Android & iOS with Bloc/Riverpod state management, native performance & smooth animations.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Next.js & React with SEO optimization, fully responsive Tailwind CSS, and multilingual support (AR/EN) with RTL layouts.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'RESTful APIs with Node.js, PostgreSQL, MongoDB, Firebase, auth, security & real-time sync.',
    color: 'from-violet-500 to-violet-600',
  },
  {
    icon: Paintbrush,
    title: 'UI/UX Design',
    description: 'Figma & Material Design 3 wireframes, interactive prototypes, design systems & component libraries.',
    color: 'from-rose-500 to-rose-600',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, type: 'spring', stiffness: 100 }}
      className="perspective-1000"
    >
      <TiltCard className="group relative p-8 rounded-2xl glass hover:bg-white/5 transition-all duration-500 h-full overflow-hidden">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.2, type: 'spring', stiffness: 200 }}
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-7 h-7 text-white" />
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.3 }}
          className="text-xl font-bold text-white mb-3"
        >
          {service.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.4 }}
          className="text-dark-400 leading-relaxed"
        >
          {service.description}
        </motion.p>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <motion.div
          className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        />
      </TiltCard>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            What We <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            From concept to launch, we provide end-to-end digital solutions that help your business thrive in the mobile-first world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

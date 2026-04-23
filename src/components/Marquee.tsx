import { motion } from 'framer-motion';

const marqueeItems = [
  'Kotlin',
  'Jetpack Compose',
  'Swift',
  'SwiftUI',
  'Flutter',
  'Next.js',
  'React',
  'Tailwind CSS',
  'Node.js',
  'Firebase',
  'PostgreSQL',
  'MongoDB',
];

export default function Marquee() {
  return (
    <section className="py-8 overflow-hidden border-y border-white/5">
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-dark-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-dark-950 to-transparent z-10" />
        
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex gap-12 whitespace-nowrap"
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="text-2xl md:text-4xl font-bold text-dark-700 hover:text-primary-500/50 transition-colors duration-300 cursor-default">
                {item}
              </span>
              <span className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

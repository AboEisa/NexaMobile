import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techCategories = [
  {
    title: 'Mobile',
    items: ['Kotlin', 'Swift', 'Flutter', 'Jetpack Compose', 'SwiftUI', 'Dart'],
    color: 'from-primary-500 to-cyan-500',
  },
  {
    title: 'Web',
    items: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'HTML5', 'CSS3'],
    color: 'from-accent-500 to-purple-500',
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Firebase', 'Auth', 'Real-time Sync'],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Database',
    items: ['PostgreSQL', 'MongoDB', 'Firebase', 'Room', 'SQLite', 'Firestore'],
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Design',
    items: ['Figma', 'Material Design 3', 'Wireframes', 'Prototyping', 'Design Systems', 'RTL/AR'],
    color: 'from-violet-500 to-indigo-500',
  },
  {
    title: 'Tools',
    items: ['Git', 'Postman', 'Vercel', 'CI/CD', 'Jest', 'Play Store / App Store'],
    color: 'from-rose-500 to-pink-500',
  },
];

export default function TechStack() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-4">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Tools We <span className="text-gradient">Master</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            We use modern, battle-tested technologies to build scalable and maintainable products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300"
            >
              <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${category.color} mb-5`} />
              <h3 className="text-lg font-bold text-white mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-dark-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

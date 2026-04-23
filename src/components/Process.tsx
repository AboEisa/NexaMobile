import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, ClipboardList, Code, Bug, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description: 'We dive deep into your idea, target audience, and business goals to define the perfect product roadmap.',
    color: 'from-primary-500 to-cyan-500',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Planning',
    description: 'Wireframes, user flows, and technical architecture are crafted to set a solid foundation before any code is written.',
    color: 'from-accent-500 to-purple-500',
  },
  {
    number: '03',
    icon: Code,
    title: 'Development',
    description: 'Clean, scalable code with regular demos and transparent progress updates. Agile sprints keep us on track.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    number: '04',
    icon: Bug,
    title: 'Testing',
    description: 'Rigorous QA across devices, performance audits, and security checks ensure a bug-free, polished product.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Launch',
    description: 'App Store & Play Store deployment, live web launch, plus post-launch support to ensure smooth sailing.',
    color: 'from-rose-500 to-pink-500',
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            How We <span className="text-gradient">Work</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            A proven 5-step workflow designed to deliver production-ready products on time and on budget.
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-accent-500/50 to-transparent hidden md:block" />
          {/* Mobile left line */}
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-accent-500/50 to-transparent md:hidden" />

          <div className="space-y-10 md:space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex flex-row md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="p-5 md:p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300 inline-block w-full md:w-auto">
                      <div className="text-sm font-bold text-primary-400 mb-1 md:mb-2">Step {step.number}</div>
                      <h3 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">{step.title}</h3>
                      <p className="text-dark-400 text-sm md:text-base max-w-md">{step.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 shrink-0">
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} opacity-20 blur-lg`} />
                    <div className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

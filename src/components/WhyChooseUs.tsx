import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Users, Clock, MessageSquare, Headphones } from 'lucide-react';

const reasons = [
  {
    icon: CheckCircle2,
    title: 'Production-Ready Code',
    description: 'Scalable, well-documented, and built to last. Every line of code follows industry best practices and clean architecture principles.',
  },
  {
    icon: Users,
    title: 'Full-Stack Team',
    description: 'Mobile, web, backend, and design expertise all under one roof. No need to coordinate multiple freelancers or agencies.',
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication',
    description: 'Regular updates, transparent workflow, and direct access to your development team. We keep you in the loop at every stage.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect deadlines and budgets. Our agile process ensures predictable timelines with no last-minute surprises.',
  },
  {
    icon: Headphones,
    title: 'Post-Launch Support',
    description: 'Ongoing maintenance, bug fixes, feature enhancements, and optimization to keep your product evolving after launch.',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-accent-500/10 text-accent-400 mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Built Different. <span className="text-gradient">Built Better.</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            From startups building their MVP to companies modernizing legacy apps — we deliver results that matter.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.12, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300 group overflow-hidden relative"
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.12 + 0.2, type: 'spring', stiffness: 200 }}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                >
                  <Icon className="w-6 h-6 text-primary-400" />
                </motion.div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">{reason.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-8 rounded-2xl glass text-center"
        >
          <h3 className="text-xl font-bold text-white mb-4">Perfect For</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Startups building their MVP',
              'Businesses digitizing operations',
              'Founders who need expert execution',
              'Companies modernizing legacy apps',
              'Long-term development partners',
            ].map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full text-sm bg-white/5 text-dark-300 border border-white/10"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

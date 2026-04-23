import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Zap, Users, Clock, TrendingUp } from 'lucide-react';

const UpworkIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" fill="#6FDA44"/>
  </svg>
);

const RisingTalentBadge = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: 0.6 }}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#14A800] text-white text-sm font-bold shadow-lg shadow-[#14A800]/30"
  >
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" fill="#14A800" stroke="white" strokeWidth="1.5"/>
      <path d="M12 7v6M12 7l-3 3M12 7l3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span>Rising Talent</span>
  </motion.div>
);

const stats = [
  { icon: Zap, label: 'Status', value: 'Rising Talent' },
  { icon: Users, label: 'Team', value: '2 Experts' },
  { icon: Clock, label: 'Response', value: '< 1hr' },
  { icon: TrendingUp, label: 'Growth', value: 'Fast' },
];

export default function UpworkAgency() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6FDA44]/5 via-transparent to-primary-500/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6FDA44]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6FDA44]/10 text-[#6FDA44] text-sm font-medium mb-6 border border-[#6FDA44]/20"
          >
            <UpworkIcon />
            <span>Official Upwork Agency</span>
          </motion.span>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Hire Us on <span className="text-[#6FDA44]">Upwork</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            Work with us through Upwork for secure payments, milestone tracking, and guaranteed satisfaction.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative p-8 md:p-12 rounded-3xl glass border border-[#6FDA44]/20 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6FDA44]/10 via-transparent to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#6FDA44]/20 rounded-full blur-[100px] group-hover:bg-[#6FDA44]/30 transition-all duration-700" />

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
                className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-[#6FDA44]/30 to-[#14A800]/30 border border-[#6FDA44]/40 flex items-center justify-center shadow-lg shadow-[#6FDA44]/20"
              >
                <UpworkIcon />
              </motion.div>

              <div className="mb-4">
                <RisingTalentBadge />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                NexaMobile Agency
              </h3>
              <p className="text-dark-300 mb-8 max-w-lg mx-auto">
                Your trusted mobile & web development partner on Upwork.
                Secure contracts, transparent pricing, and world-class delivery.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-[#6FDA44]/10 hover:border-[#6FDA44]/20 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-[#6FDA44] mx-auto mb-2" />
                      <div className="text-white font-bold text-xs md:text-sm">{stat.value}</div>
                      <div className="text-dark-400 text-[10px] md:text-xs">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.a
                href="https://www.upwork.com/agencies/2046653409823923099/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#6FDA44] text-dark-950 font-bold rounded-full hover:bg-[#5ec93a] transition-all duration-300 shadow-lg shadow-[#6FDA44]/25"
              >
                <span>View Agency Profile</span>
                <ArrowUpRight className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

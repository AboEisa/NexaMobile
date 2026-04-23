import { motion } from 'framer-motion';
import { ArrowRight, Play, Smartphone, Code2, Palette } from 'lucide-react';
import Typewriter from './Typewriter';

const floatingIcons = [
  { Icon: Smartphone, delay: 0, x: '10%', y: '20%' },
  { Icon: Code2, delay: 2, x: '80%', y: '15%' },
  { Icon: Palette, delay: 4, x: '85%', y: '70%' },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map(({ Icon, delay, x, y }, i) => (
          <motion.div
            key={i}
            className="absolute text-primary-500/20"
            style={{ left: x, top: y }}
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon className="w-12 h-12 md:w-16 md:h-16" />
          </motion.div>
        ))}
      </div>

      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent-500/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2, type: 'spring', stiffness: 100 }}
          className="mb-8"
        >
          <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden bg-dark-800/50 ring-1 ring-white/10 glow">
            <img
              src="/logo.png"
              alt="NexaMobile"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-dark-300">Available for new projects</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
        >
          End-to-End{' '}
          <span className="text-gradient">Digital Solutions</span>
          <br className="hidden sm:block" />{' '}
          <Typewriter
            words={['Android', 'iOS', 'Flutter', 'Web', 'Backend']}
            className="text-gradient"
          />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-10"
        >
          NexaMobile is a Mobile & Web Development Studio based in Cairo, Egypt.
          We build clean, reliable, and scalable mobile and web applications for startups
          and businesses — with a strong focus on performance, usability, and long-term maintainability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center gap-2"
          >
            View Our Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start a Project
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-16 md:mt-20 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-10 md:gap-16"
        >
          {[
            { value: '$30–$100', label: 'Hourly Rate' },
            { value: 'Full-Stack', label: 'Under One Roof' },
            { value: 'Cairo', label: 'GMT+2 timezone' },
            { value: 'NDA', label: 'Friendly' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 + i * 0.1 }}
              className="text-center min-w-[80px] sm:min-w-[100px]"
            >
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs md:text-sm text-dark-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-dark-500 flex items-start justify-center p-1"
        >
          <motion.div className="w-1.5 h-3 rounded-full bg-primary-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}

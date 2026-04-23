import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import TiltCard from './TiltCard';

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const UpworkIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" fill="#6FDA44"/>
  </svg>
);

const team = [
  {
    name: 'Omar Abdulrahman',
    role: 'Native Mobile Application',
    color: 'from-primary-500 to-primary-600',
    initials: 'OA',
    links: [
      { icon: LinkedInIcon, label: 'LinkedIn', url: 'https://www.linkedin.com/in/omar-abdulrahman-249a53282/' },
      { icon: UpworkIcon, label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01588dc164ca175e31' },
      { icon: GitHubIcon, label: 'GitHub', url: 'https://github.com/AboEisa' },
    ],
  },
  {
    name: 'Omar Mohamed',
    role: 'Native Mobile Application',
    color: 'from-accent-500 to-accent-600',
    initials: 'OM',
    links: [
      { icon: LinkedInIcon, label: 'LinkedIn', url: 'https://www.linkedin.com/in/omar-aboesh-9309b2215' },
      { icon: UpworkIcon, label: 'Upwork', url: 'https://www.upwork.com/nx/proposals/job/~022047359735832328345/apply/' },
      { icon: GitHubIcon, label: 'GitHub', url: 'https://github.com/omarabo3sh' },
    ],
  },
];

export default function Team() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="team" className="py-24 md:py-32 relative">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            Our Team
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Meet the <span className="text-gradient">People</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            A small but mighty team of developers and designers passionate about building exceptional digital products.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2, type: 'spring', stiffness: 100 }}
              className="w-full max-w-sm"
            >
              <TiltCard className="group relative p-8 rounded-3xl glass hover:bg-white/5 transition-all duration-500 text-center overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                />
                <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className={`relative w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br ${member.color} flex items-center justify-center mb-6 text-white font-bold text-2xl shadow-lg shadow-primary-500/20 ring-4 ring-white/5 group-hover:ring-primary-500/30 transition-all duration-500`}
                >
                  {member.initials}
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-white/20"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300"
                >
                  {member.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
                  className="text-primary-400 text-sm font-semibold tracking-wide uppercase mb-6"
                >
                  {member.role}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                  className="flex justify-center gap-4"
                >
                  {member.links.map((link, i) => {
                    const Icon = link.icon;
                    return (
                      <motion.a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.3, y: -5 }}
                        whileTap={{ scale: 0.9 }}
                        title={link.label}
                        className="relative p-3 rounded-xl glass hover:bg-white/10 transition-all duration-300 group/icon"
                      >
                        <motion.div
                          className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300"
                        />
                        <span className="relative z-10">
                          <Icon />
                        </span>
                      </motion.a>
                    );
                  })}
                </motion.div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

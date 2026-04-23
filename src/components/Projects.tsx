import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code, Images } from 'lucide-react';
import ProjectGallery from './ProjectGallery';


const categories = ['All', 'Mobile', 'Web', 'Design'];

const projects = [
  {
    title: 'Hospital Management System',
    category: 'Mobile',
    description: 'Comprehensive hospital management app with doctor selection, patient calls, tasks, reports, attendance tracking, and employee management modules.',
    tags: ['Kotlin', 'Retrofit', 'Dagger Hilt', 'MVVM'],
    gradient: 'from-teal-500 to-emerald-500',
    repoUrl: 'https://github.com/AboEisa/HospitalApp',
    image: '/hospital/screen-1.png',
    images: [
      '/hospital/screen-1.png',
      '/hospital/screen-2.png',
      '/hospital/screen-3.png',
      '/hospital/screen-4.png',
      '/hospital/screen-5.png',
      '/hospital/screen-6.png',
      '/hospital/screen-7.png',
      '/hospital/screen-8.png',
      '/hospital/screen-9.png',
      '/hospital/screen-10.png',
      '/hospital/screen-11.png',
    ],
  },
  {
    title: 'Se7ti AI – Health Companion',
    category: 'Mobile',
    description: 'AI-powered health companion app offering personalized health insights, symptom checking, and wellness tracking with intelligent recommendations.',
    tags: ['AI/ML', 'Android Native', 'HealthKit'],
    gradient: 'from-emerald-500 to-teal-500',
    image: '/se7ti/preview.png',
    images: [
      '/se7ti/screen-1.jpg',
      '/se7ti/screen-2.jpg',
      '/se7ti/screen-3.jpg',
      '/se7ti/screen-4.jpg',
      '/se7ti/screen-5.jpg',
      '/se7ti/screen-6.jpg',
      '/se7ti/screen-7.jpg',
      '/se7ti/screen-8.jpg',
      '/se7ti/screen-9.jpg',
      '/se7ti/screen-10.jpg',
      '/se7ti/screen-11.jpg',
      '/se7ti/screen-12.jpg',
      '/se7ti/screen-13.jpg',
      '/se7ti/screen-14.jpg',
      '/se7ti/screen-15.jpg',
      '/se7ti/screen-16.jpg',
      '/se7ti/screen-17.jpg',
      '/se7ti/screen-18.jpg',
      '/se7ti/screen-19.jpg',
      '/se7ti/screen-20.jpg',
      '/se7ti/screen-21.jpg',
      '/se7ti/screen-22.jpg',
      '/se7ti/screen-23.jpg',
      '/se7ti/screen-24.jpg',
      '/se7ti/screen-25.jpg',
      '/se7ti/screen-26.jpg',
      '/se7ti/screen-27.jpg',
      '/se7ti/screen-28.jpg',
      '/se7ti/screen-29.jpg',
      '/se7ti/screen-30.jpg',
      '/se7ti/screen-31.jpg',
      '/se7ti/screen-32.jpg',
      '/se7ti/screen-33.jpg',
      '/se7ti/screen-34.jpg',
      '/se7ti/screen-35.jpg',
      '/se7ti/screen-36.jpg',
      '/se7ti/screen-37.jpg',
      '/se7ti/screen-38.jpg',
      '/se7ti/screen-39.jpg',
      '/se7ti/screen-40.jpg',
      '/se7ti/screen-41.jpg',
      '/se7ti/screen-42.jpg',
      '/se7ti/screen-43.jpg',
    ],
  },
  {
    title: 'MSA Company Website',
    category: 'Web',
    description: 'A multilingual corporate website for MSA biometric fingerprint technology. Built with Next.js and Tailwind CSS featuring AR/EN support, RTL layouts, and dark mode.',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'next-intl'],
    gradient: 'from-accent-500 to-purple-500',
    liveUrl: 'https://msa-company-main.vercel.app/en',
    repoUrl: 'https://github.com/AboEisa/msa-company-main',
    image: '/msa-preview.png',
  },
  {
    title: 'ShopSphere E-Commerce',
    category: 'Mobile',
    description: 'Full-featured e-commerce mobile app with product discovery, search & filters, wishlist, cart management, Stripe payment, and Google Maps address integration.',
    tags: ['Kotlin', 'Swift (iOS)', 'Firebase', 'Stripe', 'Room'],
    gradient: 'from-rose-500 to-orange-500',
    repoUrl: 'https://github.com/AboEisa/ShopSphere',
    image: '/shopsphere/screen-14.png',
    images: [
      '/shopsphere/screen-1.png',
      '/shopsphere/screen-2.png',
      '/shopsphere/screen-3.png',
      '/shopsphere/screen-4.png',
      '/shopsphere/screen-5.png',
      '/shopsphere/screen-6.png',
      '/shopsphere/screen-7.png',
      '/shopsphere/screen-8.png',
      '/shopsphere/screen-9.png',
      '/shopsphere/screen-10.png',
      '/shopsphere/screen-11.png',
      '/shopsphere/screen-12.png',
      '/shopsphere/screen-13.png',
      '/shopsphere/screen-14.png',
    ],
  },
  {
    title: 'Quran Kareem - Islamic Companion',
    category: 'Mobile',
    description: 'Comprehensive Islamic companion app featuring the Holy Quran with audio recitation, prayer times, daily azkar & adhkar, Hadith collection, 99 Names of Allah, and electronic tasbih counter.',
    tags: ['Kotlin', 'ExoPlayer', 'AdMob', 'Google Play Billing'],
    gradient: 'from-green-600 to-emerald-500',
    repoUrl: 'https://github.com/AboEisa/Zakrni',
    image: '/quran/preview.png',
    images: [
      '/quran/screen-1.jpg',
      '/quran/screen-2.jpg',
      '/quran/screen-3.jpg',
      '/quran/screen-4.jpg',
      '/quran/screen-5.jpg',
      '/quran/screen-6.jpg',
      '/quran/screen-7.jpg',
      '/quran/screen-8.jpg',
      '/quran/screen-9.jpg',
      '/quran/screen-10.jpg',
    ],
  },
  {
    title: 'QuickDeliver',
    category: 'Mobile',
    description: 'On-demand delivery app with dual-role authentication for customers and drivers. Features order creation, real-time tracking, delivery management, status updates, and dark mode support.',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Retrofit'],
    gradient: 'from-violet-600 to-purple-600',
    repoUrl: 'https://github.com/AboEisa/SmartDelivery',
    image: '/quickdeliver/preview.png',
    images: [
      '/quickdeliver/screen-1.jpg',
      '/quickdeliver/screen-2.jpg',
      '/quickdeliver/screen-3.jpg',
      '/quickdeliver/screen-4.jpg',
      '/quickdeliver/screen-5.jpg',
      '/quickdeliver/screen-6.jpg',
      '/quickdeliver/screen-7.jpg',
      '/quickdeliver/screen-8.jpg',
      '/quickdeliver/screen-9.jpg',
      '/quickdeliver/screen-10.jpg',
      '/quickdeliver/screen-11.jpg',
      '/quickdeliver/screen-12.jpg',
      '/quickdeliver/screen-13.jpg',
      '/quickdeliver/screen-14.jpg',
      '/quickdeliver/screen-15.jpg',
      '/quickdeliver/screen-16.jpg',
      '/quickdeliver/screen-17.jpg',
      '/quickdeliver/screen-18.jpg',
      '/quickdeliver/screen-19.jpg',
    ],
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [galleryProject, setGalleryProject] = useState<typeof projects[0] | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-accent-500/10 text-accent-400 mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            Explore our latest work showcasing innovative solutions across mobile, web, and design.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/25'
                  : 'glass text-dark-300 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 100 }}
                className="perspective-1000 h-full"
              >
                <motion.div
                  whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="group relative rounded-2xl overflow-hidden glass hover:bg-white/5 transition-all duration-500 preserve-3d h-full flex flex-col"
                >
                  <div className={`h-48 shrink-0 ${project.image ? '' : `bg-gradient-to-br ${project.gradient}`} opacity-80 group-hover:opacity-100 transition-all duration-500 relative overflow-hidden`}>
                    {project.image ? (
                      <>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          whileHover={{ scale: 1.2 }}
                          transition={{ duration: 0.5 }}
                        >
                          <span className="text-5xl font-bold text-white/20 group-hover:text-white/30 transition-all">{project.title[0]}</span>
                        </motion.div>
                      </>
                    )}
                    {project.images && project.images.length > 0 ? (
                      <button
                        onClick={() => setGalleryProject(project)}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                      >
                        <motion.span
                          initial={{ opacity: 0, y: 20 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium"
                        >
                          <Images className="w-4 h-4" />
                          View Screenshots
                        </motion.span>
                      </button>
                    ) : project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <motion.span
                          initial={{ opacity: 0, y: 20 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium"
                        >
                          View Project
                        </motion.span>
                      </a>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <span className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">View Project</span>
                      </motion.div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">
                        {project.category}
                      </span>
                      <div className="flex gap-2">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg glass hover:bg-white/10 transition-colors hover:scale-110"
                          >
                            <ExternalLink className="w-4 h-4 text-dark-300" />
                          </a>
                        ) : (
                          <button className="p-1.5 rounded-lg glass hover:bg-white/10 transition-colors hover:scale-110">
                            <ExternalLink className="w-4 h-4 text-dark-300" />
                          </button>
                        )}
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg glass hover:bg-white/10 transition-colors hover:scale-110"
                          >
                            <Code className="w-4 h-4 text-dark-300" />
                          </a>
                        ) : (
                          <button className="p-1.5 rounded-lg glass hover:bg-white/10 transition-colors hover:scale-110">
                            <Code className="w-4 h-4 text-dark-300" />
                          </button>
                        )}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">{project.title}</h3>
                    <p className="text-dark-400 text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-dark-300 group-hover:bg-primary-500/10 group-hover:text-primary-400 transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectGallery
        isOpen={!!galleryProject}
        onClose={() => setGalleryProject(null)}
        images={galleryProject?.images || []}
        title={galleryProject?.title || ''}
        repoUrl={galleryProject?.repoUrl}
        liveUrl={galleryProject?.liveUrl}
      />
    </section>
  );
}
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import TiltCard from './TiltCard';

const posts = [
  {
    title: 'Why Flutter is the Best Choice for Cross-Platform Apps in 2025',
    excerpt: 'Flutter continues to dominate cross-platform development with its single codebase, hot reload, and near-native performance. Here is why startups love it.',
    category: 'Flutter',
    date: 'Jan 15, 2025',
    readTime: '5 min read',
    color: 'from-primary-500 to-cyan-500',
  },
  {
    title: 'Building Accessible Apps with Jetpack Compose',
    excerpt: 'Learn how to implement TalkBack support, dynamic font sizing, and color contrast compliance in your Android apps using Jetpack Compose.',
    category: 'Android',
    date: 'Jan 10, 2025',
    readTime: '7 min read',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'The Complete Guide to App Store Optimization (ASO)',
    excerpt: 'Increase your app downloads by 300% with these proven ASO strategies for Google Play Store and Apple App Store.',
    category: 'Marketing',
    date: 'Jan 5, 2025',
    readTime: '6 min read',
    color: 'from-accent-500 to-purple-500',
  },
];

export default function Blog() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="blog" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            Insights
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Latest <span className="text-gradient">Articles</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            Thoughts, tutorials, and insights from our team on mobile development, design, and technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <TiltCard className="group relative rounded-2xl overflow-hidden glass hover:bg-white/5 transition-all duration-500 h-full">
                <div className={`h-48 bg-gradient-to-br ${post.color} opacity-80 group-hover:opacity-100 transition-opacity relative`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white/10">{post.category[0]}</span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/30 text-white backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-dark-400 text-xs mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-dark-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

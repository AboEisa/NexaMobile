import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What technologies do you specialize in?',
    answer: 'We specialize in native Android (Kotlin + Jetpack Compose), native iOS (Swift + SwiftUI), Flutter for cross-platform, and modern web development with Next.js, React, and Tailwind CSS. Our backend stack includes Node.js, PostgreSQL, MongoDB, and Firebase.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Timeline depends on scope and complexity. A simple MVP typically takes 4-8 weeks, while a full-featured app with backend can take 3-6 months. We provide detailed timelines during our initial consultation.',
  },
  {
    question: 'Do you offer Arabic (RTL) support?',
    answer: 'Absolutely! Being based in Cairo, Egypt, we have extensive experience building apps with full Arabic RTL support, multilingual content (AR/EN), and culturally appropriate UI/UX design.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer flexible pricing: hourly rates ($30-$100/hour), fixed project quotes, and retainer agreements for ongoing maintenance. We provide transparent pricing with no hidden fees after requirements are finalized.',
  },
  {
    question: 'Do you handle app store publishing?',
    answer: 'Yes, we handle the complete app store submission process for both Google Play Store and Apple App Store, including account setup, app listing optimization, screenshots, and compliance checks.',
  },
  {
    question: 'What about post-launch support?',
    answer: 'We offer comprehensive post-launch support including bug fixes, performance monitoring, feature updates, and maintenance packages. All projects include a 30-day warranty period after launch.',
  },
  {
    question: 'Can you work with existing codebases?',
    answer: 'Yes, we can take over existing projects, perform code audits, refactor legacy code, and add new features. We follow clean architecture principles to ensure long-term maintainability.',
  },
  {
    question: 'How do we communicate during the project?',
    answer: 'We use a combination of weekly video calls, daily async updates via Slack/Discord, and project management tools. You will have direct access to the development team throughout the project.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="rounded-xl glass overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-semibold text-white pr-4">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-primary-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-dark-300 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="faq" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            Everything you need to know about working with us. Can not find what you are looking for? Reach out directly.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center p-8 rounded-2xl glass"
        >
          <HelpCircle className="w-10 h-10 text-primary-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Still have questions?</h3>
          <p className="text-dark-400 mb-4">We are here to help. Send us a message and we will respond within 24 hours.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:scale-105"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}

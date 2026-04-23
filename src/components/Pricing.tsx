import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Zap, Crown, Rocket } from 'lucide-react';
import TiltCard from './TiltCard';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: '$2,500',
    period: 'one-time',
    description: 'Perfect for MVPs and small projects',
    color: 'from-primary-500 to-primary-600',
    features: [
      'Single platform (Android or iOS)',
      'Up to 10 screens',
      'Basic UI/UX design',
      'Firebase backend',
      'App store publishing',
      '30-day warranty',
      'Source code delivery',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    icon: Rocket,
    price: '$6,000',
    period: 'one-time',
    description: 'Best for growing startups',
    color: 'from-accent-500 to-accent-600',
    features: [
      'Cross-platform (Android + iOS)',
      'Up to 25 screens',
      'Premium UI/UX design',
      'Custom backend + API',
      'Push notifications',
      'Analytics integration',
      '3 months support',
      'Source code delivery',
    ],
    cta: 'Most Popular',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: 'Custom',
    period: 'quote',
    description: 'For large-scale applications',
    color: 'from-emerald-500 to-emerald-600',
    features: [
      'Multi-platform + Web dashboard',
      'Unlimited screens',
      'Custom design system',
      'Scalable cloud architecture',
      'Real-time sync',
      'Admin panel',
      '6 months support',
      'Priority response',
      'NDA included',
    ],
    cta: 'Contact Us',
    popular: false,
  },
];

export default function Pricing() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-400 mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            No hidden fees. Choose the plan that fits your needs, or contact us for a custom quote.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-bold rounded-full shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <TiltCard className={`h-full p-8 rounded-2xl glass hover:bg-white/5 transition-all duration-500 ${plan.popular ? 'ring-2 ring-primary-500/30' : ''}`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-dark-400 text-sm mb-4">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period !== 'quote' && (
                      <span className="text-dark-400 ml-2">/ {plan.period}</span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-dark-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`block w-full text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:shadow-lg hover:shadow-primary-500/25'
                        : 'glass text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

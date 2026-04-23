import { MessageCircle, Briefcase, Camera, Globe } from 'lucide-react';

const footerLinks = {
  Services: ['Native Android', 'Native iOS', 'Flutter', 'Web Development', 'Backend', 'UI/UX Design'],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Blog', href: '#blog' },
  ],
  Support: [
    { label: 'Contact', href: '#contact' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: Briefcase, href: '#', label: 'LinkedIn' },
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: Globe, href: '#', label: 'Website' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-4">
              <div className="relative h-11 w-11 rounded-xl overflow-hidden bg-dark-800 ring-1 ring-white/10">
                <img
                  src="/logo.png"
                  alt="NexaMobile"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span className="text-xl font-bold text-white tracking-wide">
                NEXA<span className="text-primary-400">MOBILE</span>
              </span>
            </a>
            <p className="text-dark-400 max-w-sm mb-6 leading-relaxed">
              Crafting exceptional digital experiences that drive growth and inspire users worldwide.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => {
                  const isString = typeof link === 'string';
                  const label = isString ? link : link.label;
                  const href = isString ? '#' : link.href;
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-dark-400 hover:text-white transition-colors text-sm"
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            &copy; {new Date().getFullYear()} Nexa Mobile. All rights reserved.
          </p>
          <p className="text-dark-500 text-sm">
            Designed and built with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}

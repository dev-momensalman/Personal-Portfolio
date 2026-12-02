import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import ShareButton from '../components/ShareButton';
import { SITE_INFO } from '../data/portfolioData';

const quickLinks = [
  { name: 'Home Overview', href: '#home' },
  { name: 'Engineering Background', href: '#about' },
  { name: 'Architecture & Stack', href: '#skills' },
  { name: 'Featured Applications', href: '#projects' },
];

const credentialLinks = [
  { name: 'Career & Traineeships', href: '#experience' },
  { name: 'Verified Certifications', href: '#certifications' },
  { name: 'Academic Background', href: '#education' },
  { name: 'Contact & Inquiry', href: '#contact' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container border-t border-outline-variant/60 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-12 sm:pt-16 pb-24 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center font-display text-base font-bold shadow-xs">
                {SITE_INFO.shortLogo}
              </div>
              <span className="font-headline text-lg font-bold tracking-tight text-on-surface">
                {SITE_INFO.name}
              </span>
            </div>

            <p className="font-body text-sm text-on-surface-variant max-w-sm leading-relaxed">
              Mobile App Developer &amp; Flutter Specialist crafting clean architectures, responsive UI/UX, and reliable Android &amp; iOS experiences.
            </p>

            <div className="flex items-center gap-2.5 pt-1 flex-wrap">
              <FooterSocialLink
                href={SITE_INFO.githubUrl}
                label="GitHub"
                icon={<Github className="w-4 h-4" />}
              />
              <FooterSocialLink
                href={SITE_INFO.linkedinUrl}
                label="LinkedIn"
                icon={<Linkedin className="w-4 h-4" />}
              />
              <FooterSocialLink
                href={SITE_INFO.whatsappUrl}
                label="WhatsApp"
                icon={<WhatsAppIcon size={16} />}
              />
              <FooterSocialLink
                href={`mailto:${SITE_INFO.email}`}
                label="Email"
                icon={<Mail className="w-4 h-4" />}
              />
              <ShareButton variant="compact" className="!w-9 !h-9" />
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-xs font-bold text-on-surface uppercase tracking-wider">
              Quick Navigation
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2 font-body text-sm">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-on-surface-variant hover:text-primary hover:translate-x-1 transition-all duration-200 w-fit"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Experience & Credentials */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-xs font-bold text-on-surface uppercase tracking-wider">
              Engineering &amp; Credentials
            </h3>
            <nav aria-label="Credentials navigation" className="flex flex-col gap-2 font-body text-sm">
              {credentialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-on-surface-variant hover:text-primary hover:translate-x-1 transition-all duration-200 w-fit"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-on-surface-variant border-t border-outline-variant/60">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
            <span>Open for Flutter development projects &amp; mobile engineering opportunities.</span>
          </div>

          <div className="flex items-center gap-5 flex-wrap justify-center">
            <p>
              © {SITE_INFO.copyrightYear} {SITE_INFO.name}. All rights reserved.
            </p>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1.5 text-primary-dark hover:text-on-primary-container font-label text-xs font-bold transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterSocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  const isExternal = href.startsWith('http');
  return (
    <motion.a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={label}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary shadow-xs transition-colors"
    >
      {icon}
    </motion.a>
  );
}

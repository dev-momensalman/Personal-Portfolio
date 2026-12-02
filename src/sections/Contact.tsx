import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Linkedin, Send, CheckCircle2, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import WhatsAppIcon from '../components/WhatsAppIcon';
import ShareButton from '../components/ShareButton';
import { SITE_INFO } from '../data/portfolioData';

const TURNSTILE_SITE_KEY = '0x4AAAAAAGcuU4Dm6D6S5mN3';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileUnavailable, setTurnstileUnavailable] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Mobile App Development (Flutter)',
    message: '',
  });

  const isTurnstileDomain =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'www.momen.info' || window.location.hostname === 'momen.info');

  useEffect(() => {
    if (!isTurnstileDomain) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadTurnstile(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isTurnstileDomain]);

  useEffect(() => {
    if (!isTurnstileDomain || !shouldLoadTurnstile) return;
    const container = turnstileContainerRef.current;
    if (!container) return;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !window.turnstile || !container || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (token: string) => {
          setTurnstileToken(token);
          setTurnstileUnavailable(false);
        },
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => {
          setTurnstileToken('');
          setTurnstileUnavailable(true);
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const scriptId = 'cf-turnstile-api';
      let script = document.getElementById(scriptId) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', renderWidget);
      const onScriptError = () => setTurnstileUnavailable(true);
      script.addEventListener('error', onScriptError);

      return () => {
        cancelled = true;
        script?.removeEventListener('load', renderWidget);
        script?.removeEventListener('error', onScriptError);
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [isTurnstileDomain, shouldLoadTurnstile]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Bot honeypot trap: silently succeed without hitting Formspree quota
    if (honeypot.trim() !== '') {
      setIsSuccess(true);
      return;
    }

    // Simple client-side rate-limit cooldown (30s)
    const now = Date.now();
    if (now - lastSubmittedAt < 30_000) {
      toast.error('Please wait a moment before sending another message.');
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      toast.error('Please enter your name (2–100 characters).');
      return;
    }
    if (trimmedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
      toast.error('Please enter a message between 10 and 2000 characters.');
      return;
    }

    if (isTurnstileDomain && !turnstileUnavailable && !turnstileToken) {
      setShouldLoadTurnstile(true);
      toast.error('Please complete the Cloudflare security verification below.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(SITE_INFO.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: formData.subject,
          message: trimmedMessage,
          _gotcha: honeypot,
          ...(turnstileToken ? { 'cf-turnstile-response': turnstileToken } : {}),
        }),
      });

      if (response.ok) {
        setLastSubmittedAt(Date.now());
        setIsSuccess(true);
        toast.success('Message sent! I will get back to you within 24 hours.');
        setFormData({
          name: '',
          email: '',
          subject: 'Mobile App Development (Flutter)',
          message: '',
        });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        toast.error(`Could not send message. Please email ${SITE_INFO.email} directly.`);
      }
    } catch {
      toast.error(`Network error. Please email ${SITE_INFO.email} directly.`);
    } finally {
      setIsSubmitting(false);
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
        setTurnstileToken('');
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full py-16 sm:py-24 bg-surface-container-low border-y border-outline-variant/50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-12 sm:gap-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6"
        >
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-0.5 bg-primary rounded-full" />
              <span className="font-label text-xs text-primary font-bold uppercase tracking-widest">
                Let’s Build Together
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Contact &amp; Engineering Inquiry
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Available for mobile app development sprints, freelance Flutter projects, and junior-to-mid engineering roles.
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4">
            {/* Email Card */}
            <motion.a
              href={`mailto:${SITE_INFO.email}`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:border-primary/50 hover:shadow-terra-lg transition-all flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                  Direct Email
                </span>
                <span className="font-body text-sm sm:text-base text-on-surface font-semibold truncate group-hover:text-primary transition-colors">
                  {SITE_INFO.email}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-on-surface-variant opacity-0 group-hover:opacity-100 group-hover:text-primary transition-opacity shrink-0" />
            </motion.a>

            {/* WhatsApp Card */}
            <motion.a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:border-primary/50 hover:shadow-terra-lg transition-all flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <WhatsAppIcon size={20} />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                  WhatsApp &amp; Direct Line
                </span>
                <span className="font-body text-sm sm:text-base text-on-surface font-semibold truncate group-hover:text-primary transition-colors">
                  {SITE_INFO.phoneDisplay}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-on-surface-variant opacity-0 group-hover:opacity-100 group-hover:text-primary transition-opacity shrink-0" />
            </motion.a>

            {/* Location & Work Model (Static Card - No broken # link) */}
            <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                  Location &amp; Work Model
                </span>
                <span className="font-body text-sm sm:text-base text-on-surface font-semibold">
                  {SITE_INFO.location}
                </span>
                <span className="font-body text-xs text-primary font-medium">
                  {SITE_INFO.workModel}
                </span>
              </div>
            </div>

            {/* LinkedIn Card */}
            <motion.a
              href={SITE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:border-primary/50 hover:shadow-terra-lg transition-all flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                  LinkedIn Profile
                </span>
                <span className="font-body text-sm sm:text-base text-on-surface font-semibold truncate group-hover:text-primary transition-colors">
                  {SITE_INFO.linkedinDisplay}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-on-surface-variant opacity-0 group-hover:opacity-100 group-hover:text-primary transition-opacity shrink-0" />
            </motion.a>

            {/* Share Portfolio Card */}
            <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-bold text-primary uppercase tracking-wider">
                  Spread the Word
                </span>
                <p className="font-headline text-sm font-bold text-on-surface">
                  Know someone hiring mobile developers?
                </p>
                <p className="font-body text-xs text-on-surface-variant">
                  Share this portfolio directly with your team or network.
                </p>
              </div>
              <ShareButton className="w-full" />
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:border-primary/40 hover:shadow-terra-lg transition-all duration-300"
          >
            <form
              onSubmit={handleSubmit}
              onFocus={() => {
                if (isTurnstileDomain && !shouldLoadTurnstile) {
                  setShouldLoadTurnstile(true);
                }
              }}
              className="flex flex-col gap-5"
            >
              {/* Formspree Honeypot (invisible to humans & screen readers) */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
              >
                <label htmlFor="contactCompanyWebsite">Leave this field empty</label>
                <input
                  id="contactCompanyWebsite"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                  Send a Message
                </h3>
                <p className="font-body text-sm text-on-surface-variant">
                  Fill out the form below. I typically respond within 12–24 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contactFullName"
                    className="font-label text-xs font-bold uppercase tracking-wider text-on-surface"
                  >
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    id="contactFullName"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name or company"
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/70 text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contactEmail"
                    className="font-label text-xs font-bold uppercase tracking-wider text-on-surface"
                  >
                    Email Address <span className="text-error">*</span>
                  </label>
                  <input
                    id="contactEmail"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/70 text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contactSubject"
                  className="font-label text-xs font-bold uppercase tracking-wider text-on-surface"
                >
                  Inquiry Topic
                </label>
                <select
                  id="contactSubject"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/70 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-sm"
                >
                  <option value="Mobile App Development (Flutter)">
                    Mobile App Development Project (Flutter)
                  </option>
                  <option value="Hiring / Full-Time / Contract">
                    Hiring / Full-Time / Contract Opportunity
                  </option>
                  <option value="Technical Consultation">
                    Architecture Review / Technical Advisory
                  </option>
                  <option value="General Inquiry">General Networking / Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contactMessage"
                  className="font-label text-xs font-bold uppercase tracking-wider text-on-surface"
                >
                  Project Details or Message <span className="text-error">*</span>
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your timeline, platform goals, or project scope..."
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/70 text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-sm resize-y"
                />
              </div>

              {isTurnstileDomain && (
                <div className="flex flex-col gap-2">
                  <div ref={turnstileContainerRef} className="min-h-[65px]" />
                  {turnstileUnavailable && (
                    <p className="inline-flex items-center gap-1.5 font-label text-xs text-on-surface-variant">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>
                        Security widget could not load here — you can still submit or email{' '}
                        {SITE_INFO.email}.
                      </span>
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={!isSubmitting ? { scale: 1.02, y: -1 } : undefined}
                  whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className={`btn-shimmer w-full sm:w-auto min-w-[180px] min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-white font-label text-sm font-bold shadow-md transition-colors ${
                    isSuccess ? 'bg-primary-dark' : 'bg-primary hover:bg-primary-dark'
                  } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <AnimatePresence mode="wait">
                    {isSubmitting ? (
                      <motion.span
                        key="submitting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </motion.span>
                    ) : isSuccess ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Sent Successfully!</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <span>Send Inquiry</span>
                        <Send className="w-4 h-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                {isSuccess && (
                  <p className="font-label text-xs font-bold text-primary bg-primary-container px-3.5 py-2 rounded-xl text-center">
                    Thank you! Your message has been delivered.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

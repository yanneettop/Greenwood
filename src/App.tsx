import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Coffee,
  Leaf,
  ShoppingBasket,
  Wine,
  MapPin,
  Clock,
  Instagram,
  ArrowRight,
  Star,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

// ─── Shared animation variants ───────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const mobileMenuVariants = {
  hidden: { opacity: 0, y: -12, scaleY: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: { duration: 0.25, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    scaleY: 0.97,
    transition: { duration: 0.18, ease: 'easeIn' as const },
  },
};

// ─── App ─────────────────────────────────────────────────────────────────────

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // Parallax on hero image
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 80]);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => setHeaderScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep GSAP only for the hero image scale scrub
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-image', {
        scale: 1,
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const offerCards = [
    {
      icon: Coffee,
      label: 'FRESH DAILY',
      title: 'Coffee and pastries to go',
      description:
        'Coffee to go and fresh pastries for the morning run, the commute, or a quick stop between errands.',
      link: 'Pick up coffee',
      section: 'visit',
    },
    {
      icon: Leaf,
      label: 'SEASONAL',
      title: 'Fresh produce every day',
      description:
        'Fruit, veg, and everyday fresh groceries, chosen for the kind of shop people actually do midweek.',
      link: 'Browse produce',
      section: 'visit',
    },
    {
      icon: ShoppingBasket,
      label: 'ESSENTIALS',
      title: 'Neighbourhood essentials',
      description:
        'Milk, bread, cupboard basics, and the useful extras that save you another trip.',
      link: 'Shop essentials',
      section: 'visit',
    },
    {
      icon: Wine,
      label: 'CURATED',
      title: 'Wine, beer & basics',
      description:
        'A reliable pick for dinner, the weekend, or grabbing something on the way home near Dalston.',
      link: 'Explore wine',
      section: 'visit',
    },
  ];

  const reviews = [
    { text: 'Great for fresh veg and last-minute essentials.', author: 'Local Google review', rating: 5 },
    { text: 'Friendly staff and really good coffee.', author: 'Local Google review', rating: 5 },
    { text: 'A local shop that feels more thoughtful than most.', author: 'Local Google review', rating: 5 },
  ];

  return (
    <div ref={mainRef} className="relative">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* ── Header ── */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          headerScrolled
            ? 'bg-[#F6F1E8]/95 backdrop-blur-md shadow-sm py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-display font-bold text-xl text-[#1A1A1A] tracking-tight"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Greenwood
            </motion.button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              {['What we offer|offer', 'Our story|about', 'Visit us|visit'].map((item) => {
                const [label, id] = item.split('|');
                return (
                  <motion.button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="text-sm font-medium text-[#1A1A1A] hover:text-[#2A5246] transition-colors relative"
                    whileHover="hover"
                  >
                    {label}
                    <motion.span
                      className="absolute -bottom-0.5 left-0 h-px bg-[#2A5246] origin-left"
                      variants={{ hover: { scaleX: 1 }, initial: { scaleX: 0 } }}
                      initial={{ scaleX: 0, width: '100%' }}
                      transition={{ duration: 0.25 }}
                    />
                  </motion.button>
                );
              })}
              <motion.button
                onClick={() => scrollToSection('visit')}
                className="btn-primary text-sm py-3 px-6"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                Plan your visit
              </motion.button>
            </nav>

            {/* Mobile menu toggle */}
            <motion.button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span key="close" initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X size={24} />
                  </motion.span>
                ) : (
                  <motion.span key="open" initial={{ rotate: 45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -45, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu size={24} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu"
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden absolute top-full left-0 right-0 bg-[#F6F1E8]/98 backdrop-blur-md border-t border-[#EDE7DC] py-8 px-6 origin-top"
              >
                <nav className="flex flex-col gap-6">
                  {['What we offer|offer', 'Our story|about', 'Visit us|visit'].map((item, i) => {
                    const [label, id] = item.split('|');
                    return (
                      <motion.button
                        key={id}
                        onClick={() => scrollToSection(id)}
                        className="text-left text-lg font-medium text-[#1A1A1A]"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 + 0.05 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {label}
                      </motion.button>
                    );
                  })}
                  <motion.button
                    onClick={() => scrollToSection('visit')}
                    className="btn-primary text-center mt-2"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.23 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Plan your visit
                  </motion.button>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* ── Section 1: Hero ── */}
      <section ref={heroRef} className="hero-section min-h-screen relative overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-screen">
          {/* Left: Image with parallax */}
          <div className="relative h-[50vh] lg:h-auto overflow-hidden">
            <motion.div
              className="hero-image absolute inset-0 scale-105"
              style={{ y: heroY }}
            >
              <img
                src="/hero_lifestyle.webp"
                alt="Inside Greenwood Food & Wine, a local convenience store and coffee stop in Dalston"
                className="w-full h-full object-cover warm-filter"
                fetchPriority="high"
                decoding="async"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-black/40 lg:via-transparent lg:to-transparent" />
          </div>

          {/* Right: Staggered text entrance */}
          <div className="flex flex-col justify-center px-6 lg:px-16 py-16 lg:py-24 bg-[#F6F1E8]">
            <div className="max-w-xl">
              <motion.p
                className="text-eyebrow text-[#2A5246] mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                COFFEE & GROCERIES • DALSTON
              </motion.p>
              <motion.h1
                className="heading-display text-[#1A1A1A] text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-8"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
              >
                COFFEE, PASTRIES, AND THE EVERYDAY SHOP.
              </motion.h1>
              <motion.p
                className="text-[#6B655D] text-lg md:text-xl leading-relaxed mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                Your local stop in Dalston for coffee, pastries, groceries, wine, and everyday essentials.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 items-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 }}
              >
                <motion.a
                  href="https://maps.app.goo.gl/dapvJUPymtRweH519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  Get directions
                  <ArrowRight className="ml-2 w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#opening-hours"
                  className="btn-secondary inline-flex justify-center"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  View opening hours
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: Coffee Focus ── */}
      <section className="py-20 lg:py-24 bg-[#EDE7DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <p className="text-eyebrow text-[#2A5246] mb-4">COFFEE ON GREENWOOD ROAD</p>
              <h2 className="heading-section text-[#1A1A1A] text-3xl md:text-4xl lg:text-5xl mb-6">
                COFFEE TO GO, FRESH EVERY DAY.
              </h2>
              <p className="text-[#6B655D] text-lg leading-relaxed max-w-2xl">
                Greenwood is a practical morning stop for coffee to go in Dalston, with fresh pastries and a quick, easy shop for local residents, commuters, and anyone picking up daily essentials on the go in East London.
              </p>
            </motion.div>

            <motion.div
              className="grid sm:grid-cols-3 lg:grid-cols-1 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {[
                { icon: Coffee, title: 'Fresh coffee to go', desc: 'An easy coffee stop on the way to work, the station, or back home.' },
                { icon: ShoppingBasket, title: 'Morning pastries', desc: 'Fresh pastries that make the morning run feel a bit better.' },
                { icon: Clock, title: 'Quick stop before work', desc: 'Pick up coffee, breakfast, and a few essentials without making another trip.' },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={staggerItem}
                  className="rounded-2xl border border-[#D8D1C4] bg-[#F6F1E8] p-6 shadow-sm"
                  whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(42,82,70,0.12)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <div className="w-10 h-10 rounded-full bg-[#2A5246]/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#2A5246]" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1A1A1A] mb-2">{title}</h3>
                  <p className="text-[#6B655D] text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 3: What We Offer ── */}
      <section id="offer" className="py-24 lg:py-32 bg-[#F6F1E8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <p className="text-eyebrow text-[#2A5246] mb-4">WHAT WE OFFER</p>
            <h2 className="heading-section text-[#1A1A1A] text-3xl md:text-4xl lg:text-5xl">
              Coffee first, then everything else you need.
            </h2>
            <p className="text-[#6B655D] text-lg leading-relaxed max-w-3xl mx-auto mt-6">
              Come by for coffee to go in Dalston and fresh pastries, then pick up fresh groceries, wine, and the daily essentials while you're here.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {offerCards.map((card) => (
              <motion.button
                key={card.title}
                type="button"
                onClick={() => scrollToSection(card.section)}
                aria-label={`${card.title} — ${card.link}`}
                className="card-offer group text-left cursor-pointer rounded-3xl border border-[#D8D1C4] bg-white/95 p-7 shadow-[0_12px_30px_rgba(42,82,70,0.08)] min-h-[280px] flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A5246] focus-visible:ring-offset-2"
                variants={staggerItem}
                whileHover={{
                  y: -8,
                  boxShadow: '0 24px 50px rgba(42,82,70,0.16)',
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-full bg-[#2A5246]/10 flex items-center justify-center mb-6"
                  whileHover={{ backgroundColor: '#2A5246', scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <card.icon className="w-5 h-5 text-[#2A5246] group-hover:text-[#F6F1E8] transition-colors" />
                </motion.div>
                <p className="text-eyebrow text-[#2A5246] mb-3 opacity-90">{card.label}</p>
                <h3 className="font-display font-bold text-[1.35rem] leading-tight text-[#1A1A1A] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#5A554E] text-[15px] leading-relaxed mb-6 flex-1">
                  {card.description}
                </p>
                <span aria-hidden="true" className="inline-flex items-center text-sm font-semibold text-[#2A5246] group-hover:text-[#1A1A1A] transition-colors mt-auto">
                  {card.link}
                  <motion.span
                    className="inline-flex ml-1"
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Section 4: About / Our Story ── */}
      <section id="about" className="py-24 lg:py-32 bg-[#EDE7DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              className="rounded-3xl overflow-hidden shadow-xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            >
              <img
                src="/about_storefront.webp"
                alt="Greenwood Food & Wine storefront on Greenwood Road in Dalston"
                className="w-full h-[400px] lg:h-[600px] object-cover warm-filter"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <p className="text-eyebrow text-[#2A5246] mb-6">OUR STORY</p>
              <h2 className="heading-section text-[#1A1A1A] text-3xl md:text-4xl lg:text-5xl mb-8">
                MORE THAN A CORNER SHOP.
              </h2>
              <div className="space-y-6 text-[#6B655D] text-lg leading-relaxed">
                <p>
                  Greenwood Food & Wine is a local shop made for everyday life in Dalston. From coffee to go and fresh pastries to groceries, wine, and daily essentials, it brings more care and character than the usual corner shop.
                </p>
              </div>
              <motion.button
                type="button"
                onClick={() => scrollToSection('visit')}
                className="btn-secondary mt-10 inline-flex items-center"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                Visit us
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 5: Gallery ── */}
      <section className="py-24 lg:py-32 bg-[#F6F1E8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Large feature image */}
            <motion.div
              className="lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 200, damping: 28 }}
            >
              <img
                src="/gallery_coffee.webp"
                alt="Coffee being prepared at Greenwood Food & Wine in Dalston"
                className="w-full h-full min-h-[400px] lg:min-h-[600px] object-cover warm-filter"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                <h3 className="heading-section text-[#F6F1E8] text-2xl md:text-3xl lg:text-4xl mb-4">
                  COME IN, STAY A WHILE.
                </h3>
                <p className="text-[#F6F1E8]/80 text-lg max-w-md">
                  Whether you're grabbing coffee to go or doing a proper top-up shop, you're always welcome.
                </p>
              </div>
            </motion.div>

            {/* Gallery grid top-right */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-1 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {[
                { src: '/gallery_pastries.webp', alt: 'Fresh pastries at Greenwood Food & Wine in Dalston' },
                { src: '/gallery_produce.webp', alt: 'Fresh groceries and produce at Greenwood Food & Wine in East London' },
              ].map(({ src, alt }) => (
                <motion.div
                  key={src}
                  className="rounded-2xl overflow-hidden"
                  variants={staggerItem}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <img src={src} alt={alt} className="w-full h-40 lg:h-48 object-cover warm-filter" loading="lazy" decoding="async" />
                </motion.div>
              ))}
            </motion.div>

            {/* Gallery grid bottom-right */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-1 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {[
                { src: '/gallery_wine.webp', alt: 'Wine shelves at Greenwood Food & Wine near Dalston' },
                { src: '/gallery_customer.webp', alt: 'Friendly service at Greenwood Food & Wine in Dalston' },
              ].map(({ src, alt }) => (
                <motion.div
                  key={src}
                  className="rounded-2xl overflow-hidden"
                  variants={staggerItem}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <img src={src} alt={alt} className="w-full h-40 lg:h-48 object-cover warm-filter" loading="lazy" decoding="async" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 6: Visit Us ── */}
      <section id="visit" className="py-24 lg:py-32 bg-[#EDE7DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <p className="text-eyebrow text-[#2A5246] mb-6">VISIT US</p>
              <h2 className="heading-section text-[#1A1A1A] text-3xl md:text-4xl lg:text-5xl mb-12">
                VISIT US IN DALSTON.
              </h2>
              <p className="text-[#6B655D] text-lg leading-relaxed mb-10 max-w-xl">
                Find Greenwood Food & Wine on Greenwood Road for coffee to go, fresh pastries, fresh groceries in East London, and wine and essentials near Dalston.
              </p>

              <motion.div
                className="space-y-8"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[
                  {
                    icon: MapPin,
                    label: 'Address',
                    content: <>62–64 Greenwood Road<br />London E8 1AB</>,
                  },
                  {
                    icon: Clock,
                    label: 'Opening Hours',
                    content: <>Monday–Friday: 7am–10pm<br />Saturday–Sunday: 8am–10pm</>,
                    id: 'opening-hours',
                  },
                ].map(({ icon: Icon, label, content, id }) => (
                  <motion.div
                    key={label}
                    className="flex items-start gap-5"
                    variants={staggerItem}
                    id={id}
                  >
                    <motion.div
                      className="w-14 h-14 rounded-full bg-[#2A5246]/10 flex items-center justify-center flex-shrink-0"
                      whileHover={{ backgroundColor: '#2A5246', scale: 1.08 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="w-6 h-6 text-[#2A5246]" />
                    </motion.div>
                    <div className={id === 'opening-hours' ? 'scroll-mt-28' : ''}>
                      <p className="font-semibold text-[#1A1A1A] mb-1">{label}</p>
                      <p className="text-[#6B655D]">{content}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <motion.a
                  href="https://maps.app.goo.gl/dapvJUPymtRweH519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  Get directions
                  <ArrowRight className="ml-2 w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#opening-hours"
                  className="btn-secondary inline-flex justify-center"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  See opening hours
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              className="space-y-6"
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <motion.div
                className="rounded-3xl overflow-hidden shadow-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              >
                <img
                  src="/gallery_interior.webp"
                  alt="Inside Greenwood Food & Wine on Greenwood Road in Dalston"
                  className="w-full h-64 lg:h-80 object-cover warm-filter"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
              <div className="rounded-3xl border border-[#D8D1C4] bg-white shadow-lg overflow-hidden">
                <div className="px-6 py-5 border-b border-[#EDE7DC]">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2A5246]">Find us</p>
                  <p className="mt-2 text-[#1A1A1A] font-semibold">62–64 Greenwood Road, London E8 1AB</p>
                  <p className="mt-1 text-[#6B655D] text-sm">Easy to pop into for the everyday shop, a coffee, or something for later.</p>
                  <motion.a
                    href="https://maps.app.goo.gl/dapvJUPymtRweH519"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#2A5246] hover:text-[#1e3d33] transition-colors"
                    whileHover={{ x: 3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <MapPin className="w-4 h-4" />
                    Open in Google Maps
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
                <a
                  href="https://maps.app.goo.gl/dapvJUPymtRweH519"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Greenwood Food & Wine in Google Maps"
                >
                  <motion.img
                    src="/visit_map.webp"
                    alt="Map showing Greenwood Food & Wine on Greenwood Road in Dalston"
                    className="w-full h-48 object-cover"
                    loading="lazy"
                    decoding="async"
                    whileHover={{ scale: 1.03, opacity: 0.9 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 7: Reviews ── */}
      <section className="py-24 lg:py-32 bg-[#F6F1E8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <p className="text-eyebrow text-[#2A5246] mb-4">WHAT LOCALS SAY</p>
            <h2 className="heading-section text-[#1A1A1A] text-3xl md:text-4xl lg:text-5xl">
              LOVED BY THE NEIGHBOURHOOD.
            </h2>
            <div className="mt-8 mx-auto max-w-3xl rounded-2xl border border-[#EDE7DC] bg-white/80 px-6 py-5 text-left shadow-sm backdrop-blur-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2A5246]">
                Rated by locals on Google
              </p>
              <p className="mt-2 text-[#1A1A1A] text-base md:text-lg leading-relaxed">
                Known for friendly service, good coffee, fresh produce, and everyday convenience.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-[#EDE7DC]"
                variants={staggerItem}
                whileHover={{
                  y: -6,
                  boxShadow: '0 20px 48px rgba(42,82,70,0.12)',
                  transition: { type: 'spring', stiffness: 300, damping: 22 },
                }}
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(review.rating)].map((_, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: j * 0.06 + i * 0.1, type: 'spring', stiffness: 400 }}
                      viewport={{ once: true }}
                    >
                      <Star className="w-5 h-5 fill-[#C4705A] text-[#C4705A]" />
                    </motion.span>
                  ))}
                </div>
                <p className="text-[#1A1A1A] text-lg leading-relaxed mb-6">"{review.text}"</p>
                <p className="text-[#6B655D] text-sm font-medium">— {review.author}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Section 8: Footer ── */}
      <footer className="bg-[#2A5246]">
        <div className="py-20 lg:py-24">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <motion.div
              className="rounded-3xl border border-[#F6F1E8]/20 bg-[#1F453B] px-6 py-12 md:px-12 md:py-14 text-center shadow-xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <h3 className="heading-section text-[#F6F1E8] text-3xl md:text-4xl mb-4">
                Drop by for coffee, fresh food, and everyday essentials
              </h3>
              <p className="text-[#F6F1E8]/75 text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
                Visit Greenwood Food & Wine in Dalston for fresh coffee, pastries, groceries, wine, and the daily essentials that keep the neighbourhood moving.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="https://maps.app.goo.gl/dapvJUPymtRweH519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 bg-[#F6F1E8] text-[#2A5246] font-semibold rounded-full hover:bg-white transition-colors inline-flex items-center justify-center"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  Get directions
                </motion.a>
                <motion.a
                  href="#opening-hours"
                  className="w-full sm:w-auto px-8 py-4 border border-[#F6F1E8]/40 text-[#F6F1E8] font-semibold rounded-full hover:bg-[#F6F1E8]/10 transition-colors inline-flex items-center justify-center"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  View opening hours
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="border-t border-[#F6F1E8]/10 py-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
              <div className="text-center md:text-left max-w-md">
                <p className="font-display font-bold text-2xl text-[#F6F1E8] mb-2">Greenwood</p>
                <p className="text-[#F6F1E8]/75 text-sm leading-relaxed">
                  Fresh coffee, good food, and everyday essentials in Dalston.
                </p>
                <div className="mt-4 space-y-1 text-[#F6F1E8]/60 text-sm">
                  <p>62–64 Greenwood Road, London E8 1AB</p>
                  <p>Your neighbourhood stop for coffee, groceries, wine, and daily essentials.</p>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-3">
                <p className="text-[#F6F1E8]/60 text-sm">On Greenwood Road, serving the Dalston neighbourhood.</p>
                <motion.a
                  href="https://www.instagram.com/greenwoodfoodandwine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[#F6F1E8]/10 px-4 py-3 text-[#F6F1E8] hover:bg-[#F6F1E8]/20 transition-colors"
                  aria-label="Greenwood Food & Wine on Instagram"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(246,241,232,0.2)' }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Instagram className="w-5 h-5" />
                  <span className="text-sm font-medium">Instagram</span>
                </motion.a>
              </div>
            </div>

            <div className="text-center mt-10 pt-8 border-t border-[#F6F1E8]/10">
              <p className="text-[#F6F1E8]/50 text-sm">
                © {new Date().getFullYear()} Greenwood Food & Wine. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

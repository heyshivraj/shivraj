import { motion } from 'framer-motion';
import { ArrowDown, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, HERO_IMAGE } from '@/data/site';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-royal">
      <motion.div className="absolute inset-0 flex items-center justify-center overflow-hidden" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease }}>
        <img src={HERO_IMAGE} alt="Yashoda Tent Decor stage and lighting setup" className="h-auto max-h-full w-full object-contain opacity-60" fetchPriority="high" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,37,84,0.97)_0%,rgba(23,37,84,0.82)_42%,rgba(23,37,84,0.35)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal/90 via-transparent to-royal/40" />
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-electric/25 blur-[140px]" aria-hidden="true" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-orange/20 blur-[140px]" aria-hidden="true" />
      </motion.div>
      <div className="container-editorial relative z-10 py-32 sm:py-40">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }} className="inline-flex items-center gap-3 border border-white/20 bg-white/5 px-4 py-2 backdrop-blur-sm">
          <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
          <span className="eyebrow !text-electric-soft">Aligarh, Uttar Pradesh</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.5 }} className="mt-8 max-w-5xl font-serif text-6xl font-bold uppercase leading-[0.9] tracking-[0.02em] text-white drop-shadow-lg sm:text-7xl lg:text-[8.5rem]">
          Yashoda<br /><span className="italic text-orange">Tent Decor</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.8 }} className="mt-7 max-w-xl font-serif text-2xl italic leading-relaxed text-white/90 sm:text-3xl">
          Making Your Special Celebrations Unforgettable.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1 }} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#gallery" className="btn-primary min-w-48">Explore Our Work</a>
          <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light min-w-48"><MessageCircle className="h-4 w-4" /> Book on WhatsApp</a>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 right-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/60 sm:right-10">
        <span>Scroll to discover</span><ArrowDown className="h-4 w-4 text-orange" />
      </a>
    </section>
  );
}

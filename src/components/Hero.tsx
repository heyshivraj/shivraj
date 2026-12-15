import { motion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { HERO_IMAGE, LOGO_IMAGE } from '@/data/site';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-black-luxury">
      <motion.div className="absolute inset-0 flex items-center justify-center overflow-hidden" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease }}>
        <img src={HERO_IMAGE} alt="Yashoda Tent Decor stage and lighting setup" className="h-auto max-h-full w-full object-contain opacity-70" fetchPriority="high" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.96)_0%,rgba(8,8,8,0.76)_42%,rgba(8,8,8,0.28)_100%)]" />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>
      <div className="container-editorial relative z-10 py-36 sm:py-44">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }} className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-champagne" aria-hidden="true" />
          <span className="eyebrow">Aligarh, Uttar Pradesh</span>
        </motion.div>
        <motion.img src={LOGO_IMAGE} alt="Yashoda Tent Decor" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease, delay: 0.45 }} className="mt-10 h-24 w-24 object-contain object-left mix-blend-screen sm:h-28 sm:w-28" />
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.6 }} className="mt-7 max-w-5xl font-serif text-6xl font-medium uppercase leading-[0.82] tracking-[0.04em] text-white-luxury sm:text-7xl lg:text-[8.5rem]">
          Yashoda<br /><span className="italic text-champagne">Tent Decor</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.9 }} className="mt-8 max-w-xl font-serif text-2xl italic leading-relaxed text-white-luxury sm:text-3xl">
          Making Your Special Celebrations Unforgettable.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1.1 }} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#gallery" className="btn-gold min-w-48">Explore Our Work</a>
          <a href="#contact" className="btn-outline-light min-w-48">Contact Us</a>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 right-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/45 sm:right-10">
        <span>Scroll to discover</span><ArrowDown className="h-4 w-4 text-champagne" />
      </a>
    </section>
  );
}

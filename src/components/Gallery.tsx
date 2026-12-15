import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const previous = useCallback(() => setActive((current) => current === null ? null : (current + GALLERY.length - 1) % GALLERY.length), []);
  const next = useCallback(() => setActive((current) => current === null ? null : (current + 1) % GALLERY.length), []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, next, previous]);

  return (
    <section id="gallery" className="bg-black-soft py-28 sm:py-36">
      <div className="container-editorial">
        <SectionHeading eyebrow="Selected Work" title="The details make the moment." />
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-white/50">
            Original Yashoda Tent Decor event photographs, presented at their natural proportions. No stock images, no borrowed stages.
          </p>
        </Reveal>
        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {GALLERY.map((item, index) => (
            <motion.button
              key={item.image}
              type="button"
              onClick={() => setActive(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.65, delay: index * 0.06 }}
              className="group mb-5 block w-full break-inside-avoid text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne"
              aria-label={`Expand ${item.label}`}
            >
              <figure className="border border-white/10 bg-black-card p-2 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-champagne/60">
                <div className="bg-black-luxury p-1">
                  <img src={item.image} alt={item.alt} loading="lazy" className="h-auto w-full object-contain opacity-85 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
                  <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/65">{item.label}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/20 text-champagne opacity-60 transition-opacity group-hover:opacity-100"><Expand className="h-3.5 w-3.5" /></span>
                </figcaption>
              </figure>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8" onClick={close} role="dialog" aria-modal="true" aria-label={GALLERY[active].alt}>
            <button type="button" onClick={close} aria-label="Close gallery" className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-champagne hover:text-champagne"><X className="h-5 w-5" /></button>
            <button type="button" onClick={(event) => { event.stopPropagation(); previous(); }} aria-label="Previous image" className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-champagne hover:text-champagne sm:left-8"><ChevronLeft className="h-5 w-5" /></button>
            <motion.figure key={active} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(event) => event.stopPropagation()} className="flex max-h-[88vh] max-w-[86vw] flex-col items-center">
              <img src={GALLERY[active].image} alt={GALLERY[active].alt} className="h-auto max-h-[78vh] w-auto max-w-[86vw] object-contain" />
              <figcaption className="mt-4 text-center text-[10px] uppercase tracking-[0.25em] text-white/55">{GALLERY[active].label}</figcaption>
            </motion.figure>
            <button type="button" onClick={(event) => { event.stopPropagation(); next(); }} aria-label="Next image" className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-champagne hover:text-champagne sm:right-8"><ChevronRight className="h-5 w-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

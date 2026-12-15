import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

export default function Services() {
  return (
    <section id="services" className="bg-black-luxury py-28 sm:py-36">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="What We Do" title="Decoration with a point of view." align="left" />
          <Reveal className="max-w-sm md:pb-2">
            <p className="text-sm leading-relaxed text-white/50">
              Five ways we help bring your wedding or celebration together, using original event photographs as the visual language.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 border-t border-white/10">
          {SERVICES.map((service, i) => (
            <motion.a
              key={service.title}
              href="#contact"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-45px' }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="group grid gap-6 border-b border-white/10 py-8 md:grid-cols-[60px_minmax(0,1fr)_minmax(220px,300px)_28px] md:items-center md:gap-8"
            >
              <span className="font-serif text-xl text-champagne/60">{service.number}</span>
              <div>
                <h3 className="font-serif text-3xl font-medium text-white-luxury transition-colors group-hover:text-champagne sm:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/45">{service.description}</p>
              </div>
              {service.image ? (
                <div className="border border-white/10 bg-black-card p-2 transition-colors group-hover:border-champagne/50">
                  <img src={service.image} alt={service.title} loading="lazy" className="h-auto w-full object-contain opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              ) : (
                <div className="flex min-h-28 items-center justify-center border border-dashed border-champagne/30 px-5 text-center">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-champagne/60">Photo coming soon</span>
                </div>
              )}
              <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne" aria-hidden="true" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

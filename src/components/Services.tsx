import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

export default function Services() {
  return (
    <section id="services" className="bg-[#F1F5F9] py-28 sm:py-36">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="What We Do" title="Decoration with a point of view." align="left" />
          <Reveal className="max-w-sm md:pb-2">
            <p className="text-sm leading-relaxed text-charcoal/60">
              Five ways we help bring your wedding or celebration together, using original event photographs as the visual language.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 border-t border-charcoal/10">
          {SERVICES.map((service, i) => (
            <motion.a
              key={service.title}
              href="#contact"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-45px' }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="group grid gap-6 border-b border-charcoal/10 py-8 md:grid-cols-[60px_minmax(0,1fr)_minmax(220px,300px)_28px] md:items-center md:gap-8"
            >
              <span className="font-serif text-xl text-electric/70">{service.number}</span>
              <div>
                <h3 className="font-serif text-3xl font-medium text-charcoal transition-colors group-hover:text-electric sm:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/60">{service.description}</p>
              </div>
              {service.image ? (
                <div className="border border-charcoal/10 bg-white p-2 shadow-sm transition-colors group-hover:border-electric/50">
                  <img src={service.image} alt={service.title} loading="lazy" className="h-auto w-full object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              ) : (
                <div className="flex min-h-28 items-center justify-center border border-dashed border-electric/40 bg-white/60 px-5 text-center">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-electric/70">Photo coming soon</span>
                </div>
              )}
              <ArrowUpRight className="h-5 w-5 text-charcoal/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange" aria-hidden="true" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

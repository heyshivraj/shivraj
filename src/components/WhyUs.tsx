import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, MessageCircle, Shapes } from 'lucide-react';
import { BUSINESS } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

const REASONS = [
  { icon: Shapes, title: 'Event-focused decoration', text: 'A focused service for wedding and celebration arrangements.' },
  { icon: MapPin, title: 'Local to Aligarh', text: 'A local business based at Baraula Bypass, Trimurti Nagar.' },
  { icon: MessageCircle, title: 'Direct enquiries', text: 'Discuss your date and requirements directly with Bablu Baghel.' },
];

export default function WhyUs() {
  return (
    <section className="border-y border-white/10 bg-black-luxury py-24 sm:py-32">
      <div className="container-editorial">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <SectionHeading eyebrow="The Yashoda Difference" title="A beautiful setting starts with a thoughtful plan." align="left" />
          <div className="grid gap-4 sm:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="h-full border border-white/10 bg-black-card p-6 transition-colors hover:border-champagne/50">
                  <Icon className="h-5 w-5 text-champagne" aria-hidden="true" />
                  <h3 className="mt-7 font-serif text-2xl leading-tight text-white-luxury">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/45">{text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl font-serif text-3xl text-white-luxury sm:text-4xl">Your celebration deserves something special.</p>
          <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-champagne hover:text-champagne-soft">Message us on WhatsApp <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>
      </div>
    </section>
  );
}

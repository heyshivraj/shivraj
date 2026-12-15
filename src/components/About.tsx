import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Layers3, Sparkles } from 'lucide-react';
import { ABOUT_IMAGE, BUSINESS } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

const POINTS = [
  { icon: Layers3, title: 'Decor & Details', text: 'A thoughtful approach to draping, lighting, stages and the overall look of your event.' },
  { icon: Compass, title: 'Local Understanding', text: 'A local Aligarh business serving celebrations from Baraula Bypass and beyond.' },
  { icon: Sparkles, title: 'Personal Enquiries', text: 'Speak directly with Bablu Baghel about your date, venue and event requirements.' },
];

export default function About() {
  return (
    <section id="about" className="bg-beige py-28 sm:py-36">
      <div className="container-editorial grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal className="relative">
          <div className="relative overflow-hidden border border-black-luxury/15 bg-white-luxury p-3">
            <motion.img src={ABOUT_IMAGE} alt="Yashoda Tent Decor ceiling drape and lighting arrangement" className="h-auto w-full object-contain" whileHover={{ y: -4 }} transition={{ duration: 0.8 }} loading="lazy" />
            <div className="pointer-events-none absolute inset-7 border border-champagne/60" />
          </div>
          <div className="absolute -bottom-7 -right-5 bg-champagne px-6 py-5 text-black-luxury sm:-right-8">
            <p className="font-serif text-4xl font-medium">{BUSINESS.rating}</p>
            <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em]">Google rating</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="About Yashoda" title="We make your special moments beautiful." align="left" dark={false} />
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-2xl text-base leading-[1.9] text-black-luxury/75 sm:text-lg">
              Yashoda Tent Decor is a wedding tent house and event decoration business in Aligarh. Led by {BUSINESS.owner}, we create considered arrangements for weddings, birthdays, anniversaries and other important celebrations.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-[1.9] text-white/60 sm:text-lg">
              From a decorated entrance to a complete tent house setup, every enquiry begins with understanding what your event needs and how you want it to feel.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-7 border-t border-black-luxury/15 pt-8 sm:grid-cols-3">
            {POINTS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={0.16 + i * 0.08}>
                <Icon className="h-5 w-5 text-champagne" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl text-black-luxury">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black-luxury/60">{text}</p>
              </Reveal>
            ))}
          </div>
          <a href="#contact" className="mt-10 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-black-luxury transition-colors hover:text-champagne">
            Start a conversation <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

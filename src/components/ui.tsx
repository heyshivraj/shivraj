import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

const easing = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: easing } },
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
      transition={{ delay }}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  align = 'center',
  dark = true,
}: {
  eyebrow: string;
  title: string;
  align?: 'center' | 'left';
  dark?: boolean;
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : 'text-left'}>
      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="luxury-line" aria-hidden="true" />
        <p className={`text-[10px] font-medium uppercase tracking-[0.36em] ${dark ? 'text-champagne' : 'text-black-luxury/65'}`}>{eyebrow}</p>
        {align === 'center' && <span className="luxury-line" aria-hidden="true" />}
      </div>
      <h2 className={`mt-5 max-w-4xl font-serif text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-7xl ${dark ? 'text-white-luxury' : 'text-black-luxury'}`}>
        {title}
      </h2>
    </Reveal>
  );
}

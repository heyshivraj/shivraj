import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, LOGO_IMAGE, NAV_LINKS } from '@/data/site';

function Brand() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Yashoda Tent Decor home">
      <img src={LOGO_IMAGE} alt="Yashoda Tent Decor logo" className="h-11 w-11 object-contain mix-blend-screen" />
      <span className="hidden leading-none sm:block">
        <span className="block font-serif text-lg font-semibold tracking-[0.16em] text-white-luxury">
          YASHODA
        </span>
        <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.3em] text-champagne">
          Tent Decor
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-black-luxury/95 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="container-editorial flex h-[76px] items-center justify-between" aria-label="Main">
        <Brand />
        <div className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="group relative text-[10px] font-medium uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white">
              {link.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-champagne transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-gold !px-6 !py-3">
            Contact Us
          </a>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="flex h-10 w-10 items-center justify-center text-white-luxury lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-black-soft lg:hidden">
            <div className="container-editorial flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-xs font-medium uppercase tracking-[0.22em] text-white/80">
                  {link.label}
                </a>
              ))}
              <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5">
                WhatsApp Us
              </a>
              <a href={BUSINESS.phoneHref} className="mt-3 flex items-center justify-center gap-2 py-2 text-xs tracking-[0.16em] text-champagne">
                <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

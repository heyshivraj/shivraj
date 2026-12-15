import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, LOGO_IMAGE, NAV_LINKS } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black-luxury py-16">
      <div className="container-editorial">
        <div className="grid gap-12 md:grid-cols-[1.5fr_0.8fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <img src={LOGO_IMAGE} alt="Yashoda Tent Decor logo" className="h-14 w-14 object-contain mix-blend-screen" />
              <span><span className="block font-serif text-2xl tracking-[0.15em] text-white-luxury">YASHODA</span><span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-champagne">Tent Decor</span></span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-[1.9] text-white/45">Wedding tent house and event decoration in Aligarh, Uttar Pradesh. Beautiful arrangements for important celebrations.</p>
            <div className="mt-6 flex gap-3">
              <a href={BUSINESS.phoneHref} aria-label="Call Yashoda Tent Decor" className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 hover:border-champagne hover:text-champagne"><Phone className="h-4 w-4" /></a>
              <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Yashoda Tent Decor" className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 hover:border-champagne hover:text-champagne"><MessageCircle className="h-4 w-4" /></a>
            </div>
          </div>
          <nav aria-label="Footer navigation"><p className="eyebrow">Explore</p><ul className="mt-5 space-y-3">{NAV_LINKS.map((link) => <li key={link.href}><a href={link.href} className="text-sm text-white/55 transition-colors hover:text-champagne">{link.label}</a></li>)}</ul></nav>
          <div><p className="eyebrow">Find us</p><ul className="mt-5 space-y-4 text-sm text-white/55"><li><a href={BUSINESS.phoneHref} className="hover:text-champagne">{BUSINESS.phoneDisplay}</a></li><li><a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">WhatsApp</a></li><li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" /><span>{BUSINESS.address}</span></li></ul></div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-7 text-[10px] uppercase tracking-[0.16em] text-white/30 sm:flex-row"><p>© {new Date().getFullYear()} Yashoda Tent Decor</p><p>Aligarh, Uttar Pradesh, India</p></div>
      </div>
    </footer>
  );
}

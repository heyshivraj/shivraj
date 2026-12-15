import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-[#F1F5F9] py-16 text-charcoal">
      <div className="container-editorial">
        <div className="grid gap-12 md:grid-cols-[1.5fr_0.8fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center bg-orange font-serif text-2xl font-bold text-white" aria-hidden="true">Y</span>
              <span><span className="block font-serif text-2xl tracking-[0.15em] text-charcoal">YASHODA</span><span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-electric">Tent Decor</span></span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-[1.9] text-charcoal/60">Wedding tent house and event decoration in Aligarh, Uttar Pradesh. Beautiful arrangements for important celebrations.</p>
            <div className="mt-6 flex gap-3">
              <a href={BUSINESS.phoneHref} aria-label="Call Yashoda Tent Decor" className="flex h-10 w-10 items-center justify-center border border-charcoal/15 text-charcoal/60 hover:border-orange hover:text-orange"><Phone className="h-4 w-4" /></a>
              <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Yashoda Tent Decor" className="flex h-10 w-10 items-center justify-center border border-charcoal/15 text-charcoal/60 hover:border-orange hover:text-orange"><MessageCircle className="h-4 w-4" /></a>
            </div>
          </div>
          <nav aria-label="Footer navigation"><p className="text-[10px] font-medium uppercase tracking-[0.36em] text-orange-soft">Explore</p><ul className="mt-5 space-y-3">{NAV_LINKS.map((link) => <li key={link.href}><a href={link.href} className="text-sm text-charcoal/60 transition-colors hover:text-charcoal">{link.label}</a></li>)}</ul></nav>
          <div><p className="text-[10px] font-medium uppercase tracking-[0.36em] text-electric">Find us</p><ul className="mt-5 space-y-4 text-sm text-white/60"><li><a href={BUSINESS.phoneHref} className="hover:text-white">{BUSINESS.phoneDisplay}</a></li><li><a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></li><li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" /><span>{BUSINESS.address}</span></li></ul></div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-charcoal/10 pt-7 text-[10px] uppercase tracking-[0.16em] text-charcoal/45 sm:flex-row"><p>© {new Date().getFullYear()} Yashoda Tent Decor</p><p>Aligarh, Uttar Pradesh, India</p></div>
      </div>
    </footer>
  );
}

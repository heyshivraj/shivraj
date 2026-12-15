import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, MapPin, MessageCircle, Navigation, Phone, Send, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { BUSINESS, EVENT_TYPES } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const inputClasses = 'w-full border border-charcoal/15 bg-white px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition-colors focus:border-electric';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const eventType = String(data.get('event_type') ?? '').trim();
    const eventDate = String(data.get('event_date') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!name || !phone || !eventType) {
      setStatus('error');
      setErrorMsg('Please add your name, phone number and event type.');
      return;
    }
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('booking_enquiries').insert({ name, phone, event_type: eventType, event_date: eventDate || null, message: message || null });
    if (error) {
      setStatus('error');
      setErrorMsg('We could not send the enquiry right now. Please call or WhatsApp us instead.');
      return;
    }
    setStatus('sent');
    form.reset();
  }

  return (
    <section id="contact" className="bg-white py-28 sm:py-36">
      <div className="container-editorial">
        <SectionHeading eyebrow="Contact & Booking" title="Let's plan something beautiful." />
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="border border-charcoal/10 bg-[#F1F5F9] p-7 shadow-sm sm:p-10">
              <p className="eyebrow">Talk directly</p>
              <h3 className="mt-5 font-serif text-4xl text-charcoal">Your event starts with a conversation.</h3>
              <p className="mt-5 text-sm leading-relaxed text-charcoal/60">Call or message {BUSINESS.owner} with your event date, venue and requirements.</p>
              <div className="mt-8 grid gap-3">
                <a href={BUSINESS.phoneHref} className="btn-primary w-full"><Phone className="h-4 w-4" /> Call Now</a>
                <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-blue w-full"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
                <a href={BUSINESS.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-outline-dark w-full"><Navigation className="h-4 w-4" /> Google Maps</a>
              </div>
              <div className="mt-9 space-y-5 border-t border-charcoal/10 pt-8 text-sm">
                <div className="flex gap-4"><User className="mt-0.5 h-4 w-4 shrink-0 text-electric" /><div><p className="text-[9px] uppercase tracking-[0.2em] text-charcoal/45">Owner</p><p className="mt-1 text-charcoal/80">{BUSINESS.owner}</p></div></div>
                <div className="flex gap-4"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric" /><div><p className="text-[9px] uppercase tracking-[0.2em] text-charcoal/45">Phone</p><a href={BUSINESS.phoneHref} className="mt-1 block text-charcoal/80 hover:text-electric">{BUSINESS.phoneDisplay}</a></div></div>
                <div className="flex gap-4"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" /><div><p className="text-[9px] uppercase tracking-[0.2em] text-charcoal/45">Location</p><p className="mt-1 leading-relaxed text-charcoal/80">{BUSINESS.address}</p></div></div>
              </div>
            </div>
            <div className="mt-5 overflow-hidden border border-charcoal/10 bg-[#F1F5F9]">
              <iframe title="Yashoda Tent Decor location on Google Maps" src={BUSINESS.mapsEmbed} className="h-60 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="border border-charcoal/10 bg-white p-7 shadow-sm sm:p-10">
              {status === 'sent' ? (
                <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[470px] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-electric" />
                  <h3 className="mt-7 font-serif text-4xl text-charcoal">Thank you.</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/60">Your enquiry has been received. We will get back to you shortly.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-outline-dark mt-8">Send another enquiry</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <p className="eyebrow">Booking enquiry</p>
                  <h3 className="mt-5 font-serif text-4xl text-charcoal">Tell us about your celebration.</h3>
                  <div className="mt-9 grid gap-5 sm:grid-cols-2">
                    <div><label htmlFor="name" className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-charcoal/55">Name *</label><input id="name" name="name" type="text" required minLength={2} maxLength={100} placeholder="Your name" className={inputClasses} /></div>
                    <div><label htmlFor="phone" className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-charcoal/55">Phone *</label><input id="phone" name="phone" type="tel" required pattern="[0-9+ -]{8,15}" placeholder="+91 00000 00000" className={inputClasses} /></div>
                    <div><label htmlFor="event_type" className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-charcoal/55">Event type *</label><select id="event_type" name="event_type" required defaultValue="" className={inputClasses}><option value="" disabled>Select an event</option>{EVENT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}</select></div>
                    <div><label htmlFor="event_date" className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-charcoal/55">Event date</label><input id="event_date" name="event_date" type="date" className={inputClasses} /></div>
                    <div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-charcoal/55">Message</label><textarea id="message" name="message" rows={5} maxLength={2000} placeholder="Tell us about your venue, date or requirements…" className={`${inputClasses} resize-none`} /></div>
                  </div>
                  {status === 'error' && <p role="alert" className="mt-5 border border-red-300/30 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMsg}</p>}
                  <button type="submit" disabled={status === 'sending'} className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60">{status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Send Enquiry</>}</button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

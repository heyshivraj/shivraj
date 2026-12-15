import { Star } from 'lucide-react';
import { BUSINESS } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/ui';

export default function Testimonials() {
  return (
    <section className="bg-black-soft py-28 sm:py-36">
      <div className="container-editorial">
        <SectionHeading eyebrow="Google Reviews" title="A rating built by real celebrations." />
        <Reveal className="mx-auto mt-16 max-w-4xl">
          <div className="grid gap-10 border-y border-white/10 py-10 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-14">
            <div className="text-center sm:text-left">
              <p className="font-serif text-8xl leading-none text-champagne">{BUSINESS.rating}</p>
              <div className="mt-4 flex gap-1 sm:justify-start" aria-label={`${BUSINESS.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-4 w-4 fill-champagne text-champagne" aria-hidden="true" />)}
              </div>
            </div>
            <div className="hidden h-24 w-px bg-white/10 sm:block" />
            <div className="text-center sm:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-white-luxury">{BUSINESS.reviews} Google Reviews</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">Read the verified Google profile for Yashoda Tent Decor and see what families in Aligarh are saying.</p>
              <a href={BUSINESS.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 !px-5 !py-3">View Google Reviews</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

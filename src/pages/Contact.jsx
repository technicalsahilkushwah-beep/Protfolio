import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { contactInfo } from '../data/portfolioData';

function Contact() {
  const pageRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.contact-panel', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef} className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8">
        <div className="contact-panel rounded-2xl border border-white/10 bg-slate-900/70 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Contact</p>
          <h2 className="mt-4 text-3xl font-bold text-white">Get in touch</h2>
          <p className="mt-4 text-slate-300">The fastest way to reach me is by email or phone. You can also check my GitHub.</p>

          <div className="mt-8 space-y-4 text-sm">
            <a
              href={`mailto:${contactInfo.email}`}
              className="block rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-slate-200 transition hover:border-blue-400/60 hover:text-blue-300"
            >
              {contactInfo.email}
            </a>
            <a
              href={`tel:${contactInfo.phone}`}
              className="block rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-slate-200 transition hover:border-blue-400/60 hover:text-blue-300"
            >
              {contactInfo.phone}
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-slate-200 transition hover:border-blue-400/60 hover:text-blue-300"
            >
              {contactInfo.github.replace('https://', '')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

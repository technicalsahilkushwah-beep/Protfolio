import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionTitle from '../components/SectionTitle';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.about-line', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.skill-card', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#skills-grid',
          start: 'top 75%',
          once: true,
        },
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef} className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="About"
          title="A little about me"
          description="I&apos;m a MERN Stack Developer who enjoys building practical products with clean UI and reliable performance."
        />

        <div className="about-line mx-auto mb-12 max-w-3xl rounded-2xl border border-white/10 bg-slate-900/70 p-6 text-slate-300 sm:p-8">
          <p className="leading-7">
            I mostly work with React, Tailwind, Node.js, and MongoDB. I like turning ideas into websites that are
            easy to use, mobile-friendly, and simple to maintain.
          </p>
        </div>

        <div id="skills-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.hero-line', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
      });

      gsap.from('.hero-cta', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        delay: 0.4,
        stagger: 0.1,
        ease: 'power2.out',
      });

      gsap.from('.project-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top 70%',
          once: true,
        },
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <section className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="hero-line mb-5 inline-flex rounded-full border border-blue-400/40 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              MERN Stack Developer
            </p>
            <h1 className="hero-line text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m <span className="text-blue-400">Sharad Kushwah</span>
            </h1>
            <p className="hero-line mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              I build fast, responsive websites with clean UI and smooth interactions.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="hero-cta inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                View Projects
              </a>
              <Link
                to="/contact"
                className="hero-cta inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-400 hover:text-blue-300"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-blue-400/20 bg-slate-900/80 p-8 shadow-2xl shadow-blue-900/30">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-300">Quick Intro</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">Sharad Kushwah</h2>
              <p className="mt-2 text-slate-300">MERN Stack Developer</p>
              <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <p className="text-slate-400">Main Stack</p>
                  <p className="mt-1 font-medium text-slate-100">React + Tailwind</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <p className="text-slate-400">What I Care About</p>
                  <p className="mt-1 font-medium text-slate-100">Performance + UX</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Projects"
            title="Projects I&apos;ve Built"
            description="A few projects I&apos;ve worked on recently."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

import { useRef } from 'react';
import { gsap } from 'gsap';

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const onEnter = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -8,
      scale: 1.015,
      boxShadow: '0 22px 40px rgba(29, 78, 216, 0.25)',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const onLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  return (
    <article
      ref={cardRef}
      className="project-card rounded-2xl border border-white/10 bg-slate-900/65 p-6"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <h3 className="text-xl font-semibold text-white">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-blue-300">{project.stack}</p>
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center rounded-lg border border-blue-400/50 px-4 py-2 text-sm font-medium text-blue-300 transition hover:bg-blue-500/15"
      >
        GitHub
      </a>
    </article>
  );
}

export default ProjectCard;

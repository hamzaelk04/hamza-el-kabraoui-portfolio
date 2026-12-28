import { Check, ExternalLink, Github, Layers, Star } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { projects } from '../data/portfolio.js';

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.name}`}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }

  // Designed placeholder panel until a real screenshot is added
  // (set `image` in src/data/portfolio.js).
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-accent-700 via-accent-500 to-cyan-400"
    >
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-indigo-400/40 blur-2xl" />
      <div className="relative px-6 text-center">
        <Layers className="mx-auto text-white/90" size={40} />
        <p className="mt-3 font-script text-4xl text-white">{project.name}</p>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-white/80">
          {project.category}
        </p>
      </div>
    </div>
  );
}

function ProjectCard({ project, delay }) {
  return (
    <Reveal delay={delay} className={project.featured ? 'lg:col-span-2' : ''}>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white/70 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:bg-white/5 ${
          project.featured
            ? 'border-accent-300 shadow-accent-500/10 hover:border-accent-400 dark:border-accent-500/40'
            : 'border-slate-200 hover:border-accent-300 dark:border-white/10 dark:hover:border-accent-500/40'
        }`}
      >
        <div className={`relative overflow-hidden ${project.featured ? 'h-64 sm:h-72' : 'h-52'}`}>
          <div className="h-full w-full transition duration-500 group-hover:scale-[1.04]">
            <ProjectVisual project={project} />
          </div>
          {project.featured && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950 shadow-lg">
              <Star size={13} fill="currentColor" /> Featured project
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-600 dark:text-accent-400">
            {project.category}
          </p>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {project.name}
          </h3>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                {feature}
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-[13px] font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
              >
                {tech}
              </li>
            ))}
          </ul>

          {(project.github || project.demo) && (
            <div className="mt-6 flex flex-wrap gap-3 pt-1">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.name} source code on GitHub`}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-700 dark:bg-white dark:text-slate-900 dark:hover:bg-accent-200"
                >
                  <Github size={16} /> View code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.name} live demo`}
                  className="inline-flex items-center gap-2 rounded-full border border-accent-300 px-5 py-2.5 text-sm font-semibold text-accent-700 transition hover:-translate-y-0.5 hover:bg-accent-50 dark:border-accent-500/40 dark:text-accent-300 dark:hover:bg-accent-500/10"
                >
                  <ExternalLink size={16} /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I have built"
          subtitle="A selection of applications I designed and developed, from full-stack platforms to Java systems."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} delay={(i % 2) * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

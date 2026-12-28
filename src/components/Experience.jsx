import { Briefcase } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I have worked"
          subtitle="Internships and roles across full-stack development, backend development and data analysis."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.role}`} delay={(i % 2) * 0.1}>
              <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white/70 p-7 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-accent-300 hover:shadow-xl dark:border-white/10 dark:bg-white/5 dark:hover:border-accent-500/40">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-cyan-400 text-white shadow-lg shadow-accent-500/25 transition group-hover:scale-110">
                    <Briefcase size={20} />
                  </span>
                  <span className="rounded-full bg-accent-50 px-3 py-1 font-mono text-xs font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
                    {job.period}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {job.role}
                </h3>
                <p className="font-semibold text-accent-600 dark:text-accent-400">{job.company}</p>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600 dark:text-slate-400">
                  {job.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-[13px] font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

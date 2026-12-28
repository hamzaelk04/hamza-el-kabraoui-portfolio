import { GraduationCap } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { education } from '../data/portfolio.js';

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading eyebrow="Journey" title="My education" />

        <ol className="relative space-y-8 border-l-2 border-dashed border-slate-300 pl-8 dark:border-slate-700 sm:pl-10">
          {education.map((item, i) => (
            <li key={item.school} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[45px] top-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-cyan-400 text-white shadow-lg shadow-accent-500/30 sm:-left-[53px]"
              >
                <GraduationCap size={17} />
              </span>
              <Reveal delay={i * 0.08}>
                <article className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-accent-500/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.school}
                    </h3>
                    <span className="rounded-full bg-accent-50 px-3 py-1 font-mono text-xs font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-accent-600 dark:text-accent-400">
                    {item.program}
                  </p>
                  <p className="mt-2.5 leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import {
  Cloud,
  Code2,
  Database,
  LayoutDashboard,
  Server,
  Wrench,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { skillGroups } from '../data/portfolio.js';

const groupIcons = {
  Languages: Code2,
  Backend: Server,
  Frontend: LayoutDashboard,
  Databases: Database,
  'Cloud & DevOps': Cloud,
  'Tools & Methods': Wrench,
};

function MarqueeRow({ skills, reverse = false }) {
  const doubled = [...skills, ...skills];
  return (
    <div
      className="marquee-track relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      aria-hidden="true"
    >
      <div className={`flex w-max gap-3 py-1.5 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {doubled.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="whitespace-nowrap rounded-full border border-slate-200 bg-white/80 px-5 py-2.5 font-mono text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const allSkills = skillGroups.flatMap((group) => group.skills);
  const half = Math.ceil(allSkills.length / 2);

  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          subtitle="From Java backends and Angular frontends to cloud deployment — the tools I use to build complete applications."
        />
      </div>

      <Reveal className="space-y-2">
        <MarqueeRow skills={allSkills.slice(0, half)} />
        <MarqueeRow skills={allSkills.slice(half)} reverse />
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[group.title] || Code2;
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-accent-300 hover:shadow-xl dark:border-white/10 dark:bg-white/5 dark:hover:border-accent-500/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-cyan-400 text-white shadow-lg shadow-accent-500/25 transition group-hover:scale-110">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-[13px] font-medium text-slate-700 transition hover:bg-accent-100 hover:text-accent-700 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-accent-500/20 dark:hover:text-accent-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

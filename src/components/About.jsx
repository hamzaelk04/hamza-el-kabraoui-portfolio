import { Globe, Sparkles } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { about, profile, stats } from '../data/portfolio.js';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About me" title="Who I am" />

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,380px)_1fr]">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent-500/30 via-cyan-400/20 to-indigo-500/30 blur-xl"
            />
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.title}`}
              className="relative aspect-[4/5] w-full rounded-[2rem] border border-slate-200 object-cover object-top shadow-2xl dark:border-white/10"
              loading="lazy"
            />
            <div className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-center shadow-xl dark:border-white/10 dark:bg-slate-900">
              <p className="font-bold text-slate-900 dark:text-white">{profile.title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{profile.location}</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {about.heading}
              </h3>
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <h4 className="mt-8 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <Sparkles size={18} className="text-accent-500" /> My strengths
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {about.strengths.map((strength) => (
                  <li
                    key={strength}
                    className="rounded-full border border-accent-200 bg-accent-50 px-4 py-1.5 text-sm font-medium text-accent-700 dark:border-accent-500/30 dark:bg-accent-500/10 dark:text-accent-300"
                  >
                    {strength}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.18}>
              <h4 className="mt-8 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <Globe size={18} className="text-accent-500" /> Languages
              </h4>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {about.languages.map((language) => (
                  <li key={language.name} className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {language.name}
                    </span>{' '}
                    · {language.level}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 text-center shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-accent-500/40">
                <p className="bg-gradient-to-r from-accent-600 to-cyan-500 bg-clip-text text-4xl font-extrabold text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

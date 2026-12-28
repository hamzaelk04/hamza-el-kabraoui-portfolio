import { Award, BadgeCheck, FileText } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { certifications } from '../data/portfolio.js';

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Certifications" title="Credentials" />

        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.1}>
              <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white/70 p-7 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-accent-300 hover:shadow-xl dark:border-white/10 dark:bg-white/5 dark:hover:border-accent-500/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25 transition group-hover:scale-110">
                  <Award size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {cert.name}
                </h3>
                <p className="mt-1.5 font-semibold text-accent-600 dark:text-accent-400">
                  {cert.issuer}
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{cert.date}</p>

                {(cert.certificate || cert.verify) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {cert.certificate && (
                      <a
                        href={cert.certificate}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-500/25 transition hover:-translate-y-0.5"
                      >
                        <FileText size={16} /> View certificate
                      </a>
                    )}
                    {cert.verify && (
                      <a
                        href={cert.verify}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-700 dark:border-white/15 dark:text-slate-200 dark:hover:text-accent-300"
                      >
                        <BadgeCheck size={16} /> Verify online
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

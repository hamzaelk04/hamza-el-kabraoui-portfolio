import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:px-8 md:flex-row md:text-left">
        <div>
          <p className="font-script text-3xl text-accent-600 dark:text-accent-400">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            © {year} {profile.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { href: profile.github, label: 'GitHub profile', Icon: Github },
            { href: profile.linkedin, label: 'LinkedIn profile', Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: 'Send an email', Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:-translate-y-1 hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-accent-400"
            >
              <Icon size={17} />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-cyan-400 text-white shadow-lg shadow-accent-500/25 transition hover:-translate-y-1"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

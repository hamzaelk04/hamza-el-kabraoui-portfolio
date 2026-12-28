import { Download, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolio.js';

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: 'Phone / WhatsApp',
    value: profile.phoneDisplay,
    href: profile.whatsapp,
    Icon: MessageCircle,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/hamzaelk04',
    href: profile.github,
    Icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Hamza El Kabraoui',
    href: profile.linkedin,
    Icon: Linkedin,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="I'm looking for a job and available for freelance work. The fastest way to reach me is by email or WhatsApp."
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white/70 p-8 shadow-xl backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl"
            />

            <div className="relative grid gap-4 sm:grid-cols-2">
              {channels.map(({ label, value, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={`${label}: ${value}`}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 transition hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-accent-500/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-cyan-400 text-white shadow-md shadow-accent-500/25 transition group-hover:scale-110">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {label}
                    </span>
                    <span className="block truncate font-semibold text-slate-900 dark:text-white">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-600 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-accent-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Mail size={18} /> Send me an email
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-7 py-3 font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-700 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-accent-300"
              >
                <Phone size={18} /> Call me
              </a>
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-7 py-3 font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-700 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-accent-300"
              >
                <Download size={18} /> Download CV
              </a>
            </div>

            <p className="relative mt-7 flex items-center justify-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={15} className="text-accent-500" /> {profile.location} · {profile.status}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

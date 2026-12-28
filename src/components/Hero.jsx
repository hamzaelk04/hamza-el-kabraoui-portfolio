import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const chipPositions = [
  'left-[4%] top-[22%] hidden md:block',
  'left-[9%] top-[58%] hidden lg:block',
  'right-[5%] top-[20%] hidden md:block',
  'right-[10%] top-[56%] hidden lg:block',
  'left-[16%] top-[82%] hidden xl:block',
  'right-[17%] top-[84%] hidden xl:block',
  'left-[30%] top-[13%] hidden xl:block',
  'right-[31%] top-[11%] hidden xl:block',
];

function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <span className="relative inline-flex h-[1.4em] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={{ y: reduceMotion ? 0 : 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduceMotion ? 0 : -24, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="bg-gradient-to-r from-accent-500 to-cyan-400 bg-clip-text font-bold text-transparent"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-36 sm:pt-40">
      {/* Floating tech chips */}
      {profile.heroChips.map((chip, i) => (
        <span
          key={chip}
          aria-hidden="true"
          className={`absolute z-0 rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300 ${
            i % 2 ? 'animate-float-slow' : 'animate-float'
          } ${chipPositions[i % chipPositions.length]}`}
          style={{ animationDelay: `${i * 0.55}s` }}
        >
          {chip}
        </span>
      ))}

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-8 h-36 w-36 sm:h-44 sm:w-44"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-2 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#22d3ee,#818cf8,#3b82f6)] opacity-70 blur-[2px]"
          />
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            className="relative h-full w-full rounded-full border-4 border-white object-cover object-top shadow-2xl dark:border-slate-900"
          />
          <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-lg">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            Open to work
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-script text-3xl text-accent-600 dark:text-accent-400 sm:text-4xl"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32 }}
          className="mt-4 text-xl text-slate-700 dark:text-slate-300 sm:text-2xl"
        >
          I&apos;m a <RotatingRole />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.44 }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-500 dark:text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={16} className="text-accent-500" /> {profile.location}
          </span>
          <span>{profile.status}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-accent-600 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-accent-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-500/40"
          >
            View my projects
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-7 py-3 font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-700 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-accent-300"
          >
            <Download size={18} /> Download CV
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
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
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-600 transition hover:-translate-y-1 hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-accent-400"
            >
              <Icon size={19} />
            </a>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Scroll down to About section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mx-auto mt-14 flex h-11 w-11 animate-bounce items-center justify-center rounded-full border border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400"
        >
          <ArrowDown size={18} />
        </motion.a>
      </div>
    </section>
  );
}

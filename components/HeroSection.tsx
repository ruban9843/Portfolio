'use client';

import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  Github,
  Linkedin,
  Menu,
  X,
} from 'lucide-react';
import LoopingVideoBackground from './LoopingVideoBackground';
import { PORTFOLIO_PROFILE, validateEmail } from '@/lib/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenContact: (prefilledEmail?: string) => void;
}

export default function HeroSection({
  onOpenResume,
  onOpenContact,
}: HeroSectionProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setEmailError(check.error ?? 'Please enter a valid email address.');
      return;
    }

    const cleanEmail = email.trim();
    setEmailError(null);
    setSubmittedEmail(cleanEmail);
    setEmail('');
  };

  const handleScrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-black"
    >
      <LoopingVideoBackground />

      {/* Navigation bar */}
      <header className="relative z-20 px-4 py-5 md:px-6 md:py-6">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-5xl items-center justify-between rounded-full px-2 py-2.5 md:px-6 md:py-3"
        >
          <div className="flex items-center gap-8">
            <a
              href="#top"
              className="flex shrink-0 items-center whitespace-nowrap text-lg font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
            >
              <span>{PORTFOLIO_PROFILE.shortBrand}</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              <a
                href="#experience"
                className="shrink-0 whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="shrink-0 whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
              >
                Projects
              </a>
              <a
                href="#about"
                className="shrink-0 whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
              >
                About
              </a>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 md:gap-4">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer whitespace-nowrap px-2 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 sm:inline-flex"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="liquid-glass cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 md:px-6"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="liquid-glass inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white md:hidden"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="liquid-glass-panel mx-auto mt-3 flex max-w-5xl flex-col gap-1 rounded-2xl p-4 md:hidden">
            <button
              type="button"
              onClick={() => handleScrollToSection('experience')}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => handleScrollToSection('projects')}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleScrollToSection('about')}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white sm:hidden"
            >
              Resume
            </button>
          </div>
        )}
      </header>

      {/* Hero content area */}
      <div className="relative z-10 flex flex-1 -translate-y-[10%] flex-col items-center justify-center px-6 py-12 text-center md:-translate-y-[20%]">
        <p className="mb-3 text-xs font-medium tracking-wide text-white/75 sm:text-sm">
          {PORTFOLIO_PROFILE.heroKicker}
        </p>

        <h1
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="mb-8 text-5xl tracking-tight text-white sm:whitespace-nowrap md:text-6xl lg:text-7xl"
        >
          {PORTFOLIO_PROFILE.heroHeading}
        </h1>

        <div className="w-full max-w-xl space-y-4">
          {!submittedEmail ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="liquid-glass flex items-center gap-3 rounded-full py-2 pl-6 pr-2">
                <label htmlFor="hero-connect-email" className="sr-only">
                  Enter your email
                </label>
                <input
                  id="hero-connect-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="Enter your email"
                  aria-invalid={emailError ? 'true' : 'false'}
                  aria-describedby={emailError ? 'hero-email-error' : undefined}
                  className="min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit email to connect"
                  className="shrink-0 cursor-pointer rounded-full bg-white p-3 text-black transition-transform duration-150 hover:scale-[1.03] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>

              {emailError && (
                <p
                  id="hero-email-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-amber-300"
                >
                  {emailError}
                </p>
              )}
            </form>
          ) : (
            <div
              role="status"
              className="liquid-glass flex flex-col items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-left sm:flex-row sm:rounded-full"
            >
              <div className="flex items-center gap-2.5 text-sm text-white">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-black">
                  <Check size={14} aria-hidden="true" />
                </span>
                <span className="truncate">
                  Ready to connect with <strong className="font-semibold">{submittedEmail}</strong>
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact(submittedEmail)}
                  className="cursor-pointer whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-white/90"
                >
                  Send a Note
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedEmail(null)}
                  className="cursor-pointer whitespace-nowrap text-xs font-medium text-white/70 transition-colors hover:text-white"
                >
                  Change
                </button>
              </div>
            </div>
          )}

          <p className="px-4 text-sm leading-relaxed text-white/90">
            {PORTFOLIO_PROFILE.heroSubtitle}
          </p>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => handleScrollToSection('projects')}
              className="liquid-glass cursor-pointer rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
            >
              Selected Works
            </button>
          </div>
        </div>
      </div>

      {/* Social icons footer */}
      <div className="relative z-10 flex justify-center gap-4 pb-12">
        <a
          href={PORTFOLIO_PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ruban M on GitHub"
          className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
        >
          <Github size={20} aria-hidden="true" />
        </a>
        <a
          href={PORTFOLIO_PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ruban M on LinkedIn"
          className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
        >
          <Linkedin size={20} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={onOpenResume}
          aria-label="Open Ruban M Resume"
          className="liquid-glass cursor-pointer rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
        >
          <FileText size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

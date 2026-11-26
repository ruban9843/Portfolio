'use client';

import { FormEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import resumePreviewImg from '@/public/assets/aistudio/ruban_resume_page_1.png';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Phone,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ContactFormInput,
  type ProjectItem,
  validateContactForm,
} from '@/lib/portfolioData';

interface PortfolioModalsProps {
  selectedProject: ProjectItem | null;
  resumeOpen: boolean;
  contactOpen: boolean;
  initialContactEmail: string;
  onCloseAll: () => void;
}

export default function PortfolioModals({
  selectedProject,
  resumeOpen,
  contactOpen,
  initialContactEmail,
  onCloseAll,
}: PortfolioModalsProps) {
  const [resumeView, setResumeView] = useState<'summary' | 'pdf'>('summary');
  const [pdfZoom, setPdfZoom] = useState<number>(100);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done' | 'error'>('idle');
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: initialContactEmail,
    message: '',
  });
  const [prevInitialEmail, setPrevInitialEmail] = useState(initialContactEmail);
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [contactSubmitted, setContactSubmitted] = useState<ContactFormInput | null>(
    null
  );
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  if (initialContactEmail !== prevInitialEmail) {
    setPrevInitialEmail(initialContactEmail);
    if (initialContactEmail) {
      setFormState((prev) => ({ ...prev, email: initialContactEmail }));
      setFormErrors({});
      setContactSubmitted(null);
    }
  }

  const anyOpen = Boolean(selectedProject || resumeOpen || contactOpen);

  useEffect(() => {
    if (!anyOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseAll();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [anyOpen, onCloseAll]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleDownloadPdf = async () => {
    setDownloadState('downloading');
    try {
      const response = await fetch(PORTFOLIO_PROFILE.resumeDownloadUrl);
      if (!response.ok) {
        throw new Error(`Download failed with status ${response.status}`);
      }
      const blob = await response.blob();
      const pdfBlob = new Blob([blob], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(pdfBlob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Ruban_M_Resume.pdf';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
      setDownloadState('done');
      setTimeout(() => setDownloadState('idle'), 2400);
    } catch {
      setDownloadState('error');
      setTimeout(() => setDownloadState('idle'), 2600);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setContactSubmitted({
      name: formState.name.trim(),
      email: formState.email.trim(),
      message: formState.message.trim(),
    });
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <AnimatePresence>
      {anyOpen && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onCloseAll}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          {/* Project Architecture Modal */}
          {selectedProject && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-panel max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7 text-white sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs tabular-nums text-white/55">
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                    className="mt-1.5 text-3xl text-white sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onCloseAll}
                  aria-label="Close project details"
                  className="liquid-glass flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/80">
                {selectedProject.summary}
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-xs font-medium tracking-wide text-white/55">
                  System Architecture
                </p>
                <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-white/80">
                  {selectedProject.architecture.map((step, i) => (
                    <li key={step} className="flex gap-3.5">
                      <span className="shrink-0 text-xs tabular-nums text-white/45">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs font-medium tracking-wide text-white/55">
                  Outcome
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {selectedProject.impact}
                </p>
              </div>

              <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-white/55">
                  {selectedProject.stack.join(' · ')}
                </p>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-white/90"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}

          {/* Resume Preview & Download Modal */}
          {resumeOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-panel flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl p-6 text-white sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <h3
                    id="resume-modal-title"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                    className="text-3xl text-white"
                  >
                    {PORTFOLIO_PROFILE.name} — Resume
                  </h3>
                  <p className="mt-0.5 text-xs text-white/60">
                    {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.location}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    role="group"
                    aria-label="Resume view mode"
                    className="flex items-center rounded-full border border-white/15 p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={resumeView === 'summary'}
                      onClick={() => setResumeView('summary')}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                        resumeView === 'summary'
                          ? 'bg-white text-black'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      Structured
                    </button>
                    <button
                      type="button"
                      aria-pressed={resumeView === 'pdf'}
                      onClick={() => setResumeView('pdf')}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                        resumeView === 'pdf'
                          ? 'bg-white text-black'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      Original PDF
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadState === 'downloading'}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white/90 disabled:opacity-60"
                  >
                    {downloadState === 'done' ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download size={14} aria-hidden="true" />
                        <span>
                          {downloadState === 'downloading'
                            ? 'Downloading...'
                            : downloadState === 'error'
                              ? 'Retry Download'
                              : 'Download PDF'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onCloseAll}
                    aria-label="Close resume viewer"
                    className="liquid-glass flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex-1 overflow-y-auto pr-1">
                {resumeView === 'summary' ? (
                  <div className="space-y-7 text-sm">
                    <div>
                      <p className="text-xs font-medium tracking-wide text-white/50">
                        Professional Summary
                      </p>
                      <p className="mt-2 leading-relaxed text-white/80">
                        {PORTFOLIO_PROFILE.professionalSummary}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-5">
                      <p className="text-xs font-medium tracking-wide text-white/50">
                        Experience
                      </p>
                      <div className="mt-4 space-y-5">
                        {EXPERIENCES.map((exp) => (
                          <div key={exp.id} className="space-y-2">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="font-semibold text-white">
                                {exp.role} · {exp.company}
                              </h4>
                              <span className="text-xs tabular-nums text-white/55">
                                {exp.period}
                              </span>
                            </div>
                            <ul className="space-y-1.5 text-white/70">
                              {exp.highlights.map((h) => (
                                <li key={h}>• {h}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-5">
                      <p className="text-xs font-medium tracking-wide text-white/50">
                        Selected Projects
                      </p>
                      <div className="mt-3 space-y-3">
                        {PROJECTS.map((proj) => (
                          <div key={proj.id}>
                            <p className="font-medium text-white">{proj.title}</p>
                            <p className="text-white/70">{proj.summary}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-5 md:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium tracking-wide text-white/50">
                          Technical Skills
                        </p>
                        <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-white/75">
                          {SKILL_GROUPS.map((g) => (
                            <p key={g.id}>
                              <strong className="text-white">{g.category}:</strong>{' '}
                              {g.items.join(', ')}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-medium tracking-wide text-white/50">
                            Education
                          </p>
                          <p className="mt-2 font-medium text-white">
                            {PORTFOLIO_PROFILE.education.degree}
                          </p>
                          <p className="text-xs text-white/70">
                            {PORTFOLIO_PROFILE.education.institution} (
                            {PORTFOLIO_PROFILE.education.period}) · CGPA{' '}
                            {PORTFOLIO_PROFILE.education.cgpa}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-medium tracking-wide text-white/50">
                            Certifications
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-white/75">
                            {CERTIFICATIONS.map((c) => c.title).join(' · ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
                      <span>Original Resume Document (Page 1 of 1)</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPdfZoom((z) => Math.max(75, z - 25))}
                          disabled={pdfZoom <= 75}
                          aria-label="Zoom out resume"
                          className="liquid-glass inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-40"
                        >
                          <ZoomOut size={14} aria-hidden="true" />
                        </button>
                        <span className="min-w-[3.25rem] text-center tabular-nums text-white/80">
                          {pdfZoom}%
                        </span>
                        <button
                          type="button"
                          onClick={() => setPdfZoom((z) => Math.min(175, z + 25))}
                          disabled={pdfZoom >= 175}
                          aria-label="Zoom in resume"
                          className="liquid-glass inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-40"
                        >
                          <ZoomIn size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="max-h-[64vh] overflow-auto rounded-2xl border border-white/15 bg-neutral-950 p-3 sm:p-5">
                      <div
                        style={{ width: `${pdfZoom}%` }}
                        className="mx-auto min-w-[280px] max-w-none transition-all duration-150"
                      >
                        <Image
                          src={resumePreviewImg}
                          alt="Original PDF resume of Ruban M"
                          sizes="(max-width: 1024px) 100vw, 820px"
                          priority
                          referrerPolicy="no-referrer"
                          className="h-auto w-full rounded-lg bg-white shadow-2xl"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Contact Modal */}
          {contactOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-panel max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-7 text-white sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-wide text-white/55">
                    Direct Inquiry
                  </p>
                  <h3
                    id="contact-modal-title"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                    className="mt-1 text-3xl text-white"
                  >
                    Start a conversation
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onCloseAll}
                  aria-label="Close contact dialog"
                  className="liquid-glass flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-2 border-y border-white/10 py-4 text-xs text-white/75">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2">
                    <Mail size={14} aria-hidden="true" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1 text-white/70 transition-colors hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 tabular-nums">
                    <Phone size={14} aria-hidden="true" />
                    <span>{PORTFOLIO_PROFILE.phone}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex cursor-pointer items-center gap-1 text-white/70 transition-colors hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {contactSubmitted ? (
                <div role="status" className="mt-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                      <Check size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Inquiry prepared for Ruban M
                      </p>
                      <p className="text-xs text-white/65">
                        From {contactSubmitted.name} ({contactSubmitted.email})
                      </p>
                    </div>
                  </div>

                  <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/80">
                    {contactSubmitted.message}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
                        `Portfolio inquiry from ${contactSubmitted.name}`
                      )}&body=${encodeURIComponent(
                        `From: ${contactSubmitted.name} (${contactSubmitted.email})\n\n${contactSubmitted.message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-white/90"
                    >
                      <span>Open in Mail App</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(null)}
                      className="liquid-glass cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white/5"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-white/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState((s) => ({ ...s, name: e.target.value }));
                        if (formErrors.name) {
                          setFormErrors((err) => ({ ...err, name: undefined }));
                        }
                      }}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none"
                    />
                    {formErrors.name && (
                      <p role="alert" className="mt-1 text-xs text-amber-300">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-white/75"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((s) => ({ ...s, email: e.target.value }));
                        if (formErrors.email) {
                          setFormErrors((err) => ({ ...err, email: undefined }));
                        }
                      }}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none"
                    />
                    {formErrors.email && (
                      <p role="alert" className="mt-1 text-xs text-amber-300">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-white/75"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState((s) => ({ ...s, message: e.target.value }));
                        if (formErrors.message) {
                          setFormErrors((err) => ({
                            ...err,
                            message: undefined,
                          }));
                        }
                      }}
                      placeholder="Tell me about the role, project, or collaboration..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none"
                    />
                    {formErrors.message && (
                      <p role="alert" className="mt-1 text-xs text-amber-300">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

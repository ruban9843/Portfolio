'use client';

import { useState } from 'react';
import HeroSection from './HeroSection';
import PortfolioSections from './PortfolioSections';
import PortfolioModals from './PortfolioModals';
import type { ProjectItem } from '@/lib/portfolioData';

export default function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [prefilledEmail, setPrefilledEmail] = useState('');

  const handleOpenResume = () => {
    setSelectedProject(null);
    setContactOpen(false);
    setResumeOpen(true);
  };

  const handleOpenContact = (email?: string) => {
    setSelectedProject(null);
    setResumeOpen(false);
    if (email) {
      setPrefilledEmail(email);
    }
    setContactOpen(true);
  };

  const handleSelectProject = (project: ProjectItem) => {
    setResumeOpen(false);
    setContactOpen(false);
    setSelectedProject(project);
  };

  const handleCloseAll = () => {
    setSelectedProject(null);
    setResumeOpen(false);
    setContactOpen(false);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <HeroSection
        onOpenResume={handleOpenResume}
        onOpenContact={handleOpenContact}
      />

      <PortfolioSections
        onSelectProject={handleSelectProject}
        onOpenResume={handleOpenResume}
        onOpenContact={handleOpenContact}
      />

      <PortfolioModals
        selectedProject={selectedProject}
        resumeOpen={resumeOpen}
        contactOpen={contactOpen}
        initialContactEmail={prefilledEmail}
        onCloseAll={handleCloseAll}
      />
    </main>
  );
}

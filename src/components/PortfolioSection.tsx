import { useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import type { PortfolioProjectRecord } from '../lib/types';
import { useReveal } from '../hooks/useReveal';
import { CurveDivider } from './KarachiVisuals';
import { ProjectMockup } from './ProjectMockup';

interface PortfolioSectionProps {
  projects: PortfolioProjectRecord[];
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const [showAllModal, setShowAllModal] = useState(false);

  const visibleProjects = projects.slice(0, 4);

  return (
    <section
      id="work"
      ref={ref}
      className="relative bg-[#001B15] text-white"
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18 pb-16 sm:pb-20 reveal-section ${visible ? 'is-visible' : ''}`}>
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.65rem)] tracking-tight leading-tight headline-balance">
                Our <span className="text-[#A8F000]">Work</span>
              </h2>
              <span aria-hidden="true" className="hidden sm:block h-[2px] w-10 bg-[#A8F000]/70 rounded-full" />
            </div>
            <p className="text-white/75 text-base mt-2">
              Explore some of our latest projects
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center justify-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-full border border-[#A8F000]/70 text-white hover:bg-[#A8F000] hover:text-[#001B15] font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F000]"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-column Portfolio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-[#002D22] rounded-xl border border-white/12 hover:border-[#A8F000] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 shadow-xl"
            >
              <ProjectMockup project={project} />

              <div className="p-5 flex flex-col flex-1">
                <p className="text-[12px] font-medium text-[#A8F000] mb-1">
                  {project.category}
                </p>
                <h3 className="font-display font-bold text-white text-[17px] leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-white/70 text-[13px] leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-white/8 hover:bg-[#A8F000] text-white hover:text-[#001B15] border border-white/15 hover:border-[#A8F000] font-display font-semibold text-[13px] transition-colors whitespace-nowrap"
                >
                  View Live Website
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-white/50 mt-6">
          Visual cards represent stylized website previews linked directly to live external project URLs.
        </p>
      </div>

      {/* Curved lime divider transitioning to Pricing */}
      <CurveDivider topColor="#001B15" bottomColor="#F7F8F6" flip />

      {/* All Projects Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-projects-title"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="bg-[#001B15] border border-white/15 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <h3 id="all-projects-title" className="font-display font-bold text-white text-xl">
                  All Studio Projects
                </h3>
                <p className="text-xs text-white/65 mt-0.5 tabular-nums">
                  {projects.length} {projects.length === 1 ? 'project' : 'projects'} · Opens live sites in a new tab
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Close projects directory"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-[#002D22] rounded-xl border border-white/12 hover:border-[#A8F000] overflow-hidden flex flex-col transition-colors"
                >
                  <ProjectMockup project={project} />
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs font-medium text-[#A8F000] mb-1">{project.category}</p>
                    <h4 className="font-display font-bold text-white text-base mb-1.5">{project.title}</h4>
                    <p className="text-xs text-white/70 leading-relaxed mb-4 flex-1">{project.description}</p>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#A8F000] hover:bg-[#96d800] text-[#001B15] font-display font-bold text-xs transition-colors whitespace-nowrap"
                    >
                      View Live Website
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

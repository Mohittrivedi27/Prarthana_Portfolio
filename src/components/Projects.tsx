import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-[#F8F7F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
            Selected Initiatives
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17243A]">
            Projects &amp; Entrepreneurial Experience
          </h2>
          <p className="mt-3 text-base text-[#777777]">
            Applied marketing, primary rural research, and entrepreneurial business planning projects developed alongside academic studies.
          </p>
        </motion.div>

        {/* Project Gallery Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#17243A]/8 bg-white shadow-[0_14px_40px_-16px_rgba(23,36,58,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C49A55]/45 hover:shadow-[0_24px_50px_-16px_rgba(23,36,58,0.18)]"
            >
              {/* Large Visual Container */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#17243A]/5">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#17243A]/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-85"
                />
                <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17243A] shadow-xs backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#17243A] group-hover:text-[#C49A55] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#777777]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 border-t border-[#17243A]/8 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#17243A]/70">
                      Key Contributions
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {project.contributions.slice(0, 4).map((contrib, cIdx) => (
                        <li
                          key={cIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#17243A]/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C49A55]"
                          />
                          <span>{contrib}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#17243A]/15 bg-[#F8F7F4] px-5 py-3 text-sm font-medium text-[#17243A] transition-all duration-200 hover:border-[#17243A] hover:bg-[#17243A] hover:text-[#F8F7F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
                  >
                    <span>View Project Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17243A]/70 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#17243A]/10"
            >
              {/* Modal Image Header */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-[#17243A]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#17243A]/85 via-[#17243A]/25 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#17243A] shadow-md transition-colors hover:bg-[#C49A55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="inline-flex items-center rounded-full bg-[#C49A55] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17243A]">
                    {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F7F4]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49A55]">
                    Project Overview
                  </h4>
                  <p className="mt-2.5 text-base leading-relaxed text-[#17243A]/85">
                    {selectedProject.fullOverview}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#17243A]/8 bg-[#F8F7F4] p-5 sm:p-6">
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#17243A]">
                    <Layers className="h-4 w-4 text-[#C49A55]" aria-hidden="true" />
                    Key Contributions &amp; Scope
                  </h4>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#17243A]/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A6B5A0]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
                    Core Focus Areas
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-[#17243A]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#17243A]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end border-t border-[#17243A]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full bg-[#17243A] px-6 py-2.5 text-sm font-medium text-[#F8F7F4] transition-colors hover:bg-[#C49A55] hover:text-[#17243A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Briefcase,
  Sparkles,
  GraduationCap,
} from 'lucide-react';
import { HERO_BADGES, PORTFOLIO_PROFILE } from '../data/portfolio';

export function Hero() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleExploreClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F7F4] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#A6B5A0]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#C49A55]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C49A55]/35 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#17243A] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#C49A55]" aria-hidden="true" />
              {PORTFOLIO_PROFILE.greeting}
            </div>

            <h1 className="mt-5 font-serif text-5xl font-bold tracking-tight text-[#17243A] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-4 text-sm sm:text-base font-semibold tracking-wide text-[#C49A55]">
              {PORTFOLIO_PROFILE.headlineTitle}
            </p>

            <p className="mt-6 font-serif text-xl sm:text-2xl lg:text-[1.68rem] font-medium leading-snug text-[#17243A]">
              {PORTFOLIO_PROFILE.introStatement}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#777777]">
              {PORTFOLIO_PROFILE.supportingDescription}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleExploreClick}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#17243A] px-7 py-3.5 text-sm font-medium text-[#F8F7F4] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C49A55] hover:text-[#17243A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PORTFOLIO_PROFILE.resumePdfPath}
                download="Prarthana_Singh_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#17243A]/20 bg-white px-7 py-3.5 text-sm font-medium text-[#17243A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C49A55] hover:bg-[#F8F7F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
              >
                <Download className="h-4 w-4 text-[#C49A55]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social / Contact Icons */}
            <div className="mt-8 flex items-center gap-4 pt-2 border-t border-[#17243A]/10 max-w-md">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#777777]">
                Connect
              </span>

              <a
                href={PORTFOLIO_PROFILE.emailHref}
                aria-label={`Email ${PORTFOLIO_PROFILE.name}`}
                title={PORTFOLIO_PROFILE.email}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#17243A]/15 bg-white text-[#17243A] transition-all duration-200 hover:border-[#C49A55] hover:text-[#C49A55] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              {PORTFOLIO_PROFILE.linkedinUrl && (
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${PORTFOLIO_PROFILE.name} on LinkedIn`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#17243A]/15 bg-white text-[#17243A] transition-all duration-200 hover:border-[#C49A55] hover:text-[#C49A55] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              )}

              <span className="text-xs text-[#777777] truncate">
                {PORTFOLIO_PROFILE.email}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Portrait Frame + Floating Editorial Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[390px] sm:max-w-[420px]">
              {/* Decorative offset frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.25rem] border border-[#C49A55]/35 translate-x-2 translate-y-2"
              />

              {/* Main Portrait Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-[#17243A]/10 bg-white shadow-[0_24px_60px_-15px_rgba(23,36,58,0.16)]">
                {!portraitFailed ? (
                  <img
                    src={PORTFOLIO_PROFILE.portraitImage}
                    alt="Portrait of Prarthana Singh"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  /* Sophisticated Corporate Editorial Placeholder — easily replaced by adding public/images/portrait.jpg */
                  <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#17243A] via-[#1C2C46] to-[#131E31] p-8 text-[#F8F7F4]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-5 rounded-[1.4rem] border border-[#C49A55]/25"
                    />
                    <div className="relative z-10 flex w-full items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#C49A55]">
                      <span>Portfolio</span>
                      <span>MBA · LPU</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center my-auto">
                      <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#C49A55]/55 bg-[#F8F7F4]/5 shadow-inner">
                        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#F8F7F4]/20 bg-[#17243A]">
                          <span className="font-serif text-4xl font-semibold tracking-wider text-[#F8F7F4]">
                            PS
                          </span>
                        </div>
                      </div>
                      <p className="mt-6 font-serif text-2xl font-semibold tracking-wide text-[#F8F7F4]">
                        {PORTFOLIO_PROFILE.name}
                      </p>
                      <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-[#A6B5A0]">
                        Marketing · Sales · HR · BD
                      </p>
                    </div>

                    <div className="relative z-10 w-full border-t border-[#F8F7F4]/12 pt-4 text-center">
                      <p className="text-[11px] tracking-wide text-[#F8F7F4]/65">
                        {PORTFOLIO_PROFILE.location}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Info Card 1 */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.35 }}
                className="absolute -left-3 sm:-left-6 top-8 z-20 flex items-center gap-2.5 rounded-2xl border border-[#17243A]/10 bg-white/95 px-4 py-2.5 shadow-[0_12px_30px_-8px_rgba(23,36,58,0.18)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#17243A]/8 text-[#17243A]">
                  <GraduationCap className="h-4 w-4 text-[#C49A55]" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#17243A]">
                  {HERO_BADGES[0]}
                </span>
              </motion.div>

              {/* Floating Info Card 2 */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.45 }}
                className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-20 flex items-center gap-2.5 rounded-2xl border border-[#17243A]/10 bg-white/95 px-4 py-2.5 shadow-[0_12px_30px_-8px_rgba(23,36,58,0.18)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A6B5A0]/20 text-[#17243A]">
                  <Briefcase className="h-4 w-4 text-[#17243A]" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#17243A]">
                  {HERO_BADGES[1]}
                </span>
              </motion.div>

              {/* Floating Info Card 3 */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.55 }}
                className="absolute -bottom-4 left-6 sm:left-10 z-20 flex items-center gap-2.5 rounded-2xl border border-[#C49A55]/30 bg-white/95 px-4 py-2.5 shadow-[0_12px_30px_-8px_rgba(23,36,58,0.18)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C49A55]/15 text-[#C49A55]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#17243A]">
                  {HERO_BADGES[2]}
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

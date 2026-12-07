import { motion } from 'framer-motion';
import { Briefcase, Handshake, Users, Laptop, Sparkles } from 'lucide-react';
import { CORE_COMPETENCIES, SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

const CATEGORY_ICONS: Record<SkillCategory['icon'], typeof Briefcase> = {
  briefcase: Briefcase,
  handshake: Handshake,
  users: Users,
  laptop: Laptop,
};

export function Skills() {
  return (
    <section id="skills" className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#17243A]/6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Skills & Expertise Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
            Capabilities
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17243A]">
            My Skills &amp; Expertise
          </h2>
          <p className="mt-3 text-base text-[#777777]">
            A cross-functional toolkit combining marketing strategy, consultative sales, people operations, and business productivity.
          </p>
        </motion.div>

        {/* Four Skill Category Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl border border-[#17243A]/8 bg-[#F8F7F4] p-7 sm:p-8 shadow-[0_10px_30px_-16px_rgba(23,36,58,0.08)] transition-all duration-300 hover:border-[#C49A55]/45 hover:bg-white hover:shadow-[0_18px_40px_-16px_rgba(23,36,58,0.14)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#17243A] text-[#F8F7F4] shadow-xs">
                    <Icon className="h-5 w-5 text-[#C49A55]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C49A55]">
                      Domain Area
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#17243A]">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#17243A]/10 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#17243A] shadow-[0_2px_8px_-4px_rgba(23,36,58,0.08)] transition-colors hover:border-[#C49A55] hover:bg-[#C49A55]/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Core Competencies Sub-section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-16 rounded-3xl border border-[#17243A]/8 bg-[#17243A] p-8 sm:p-11 text-[#F8F7F4] shadow-[0_24px_54px_-20px_rgba(23,36,58,0.35)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Professional Attributes</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F7F4]">
                Core Competencies
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#F8F7F4]/75">
                Interpersonal strengths and analytical habits that guide how I collaborate, solve problems, and serve customers.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:max-w-2xl lg:justify-end">
              {CORE_COMPETENCIES.map((competency) => (
                <span
                  key={competency}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F8F7F4]/15 bg-[#F8F7F4]/8 px-4 py-2 text-xs sm:text-sm font-medium text-[#F8F7F4] transition-colors hover:border-[#C49A55] hover:bg-[#C49A55]/15"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C49A55]" aria-hidden="true" />
                  {competency}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

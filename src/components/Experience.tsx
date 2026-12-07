import { motion } from 'framer-motion';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import { PROFESSIONAL_EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="bg-[#F8F7F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
            Career Journey
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17243A]">
            Professional Experience
          </h2>
          <p className="mt-3 text-base text-[#777777]">
            Hands-on corporate experience in consultative client engagement, healthcare counselling, and structured lead management.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-14 pl-7 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#C49A55] via-[#A6B5A0] to-[#17243A]/15"
          />

          <div className="space-y-10">
            {PROFESSIONAL_EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative rounded-3xl border border-[#17243A]/8 bg-white p-6 sm:p-9 shadow-[0_14px_40px_-16px_rgba(23,36,58,0.12)]"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[35px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#F8F7F4] bg-[#C49A55] shadow-sm"
                />

                {/* Role Header */}
                <div className="flex flex-col gap-4 border-b border-[#17243A]/8 pb-6 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F7F4] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#17243A]">
                      <Briefcase className="h-3.5 w-3.5 text-[#C49A55]" aria-hidden="true" />
                      Corporate Role
                    </div>
                    <h3 className="mt-3 font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#17243A]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#C49A55]">
                      {item.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#17243A]/12 bg-[#F8F7F4] px-4 py-1.5 text-xs font-medium text-[#17243A]">
                    <MapPin className="h-3.5 w-3.5 text-[#C49A55]" aria-hidden="true" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="mt-6 space-y-3.5">
                  {item.responsibilities.map((point, pointIdx) => (
                    <li
                      key={pointIdx}
                      className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#17243A]/85"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#A6B5A0]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Skill Tags */}
                <div className="mt-7 flex flex-wrap gap-2 pt-5 border-t border-[#17243A]/8">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#17243A]/10 bg-[#F8F7F4] px-3.5 py-1.5 text-xs font-medium text-[#17243A] transition-colors hover:border-[#C49A55] hover:bg-[#C49A55]/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

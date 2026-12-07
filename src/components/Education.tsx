import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="bg-[#F8F7F4] py-20 sm:py-24">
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
            Academic Foundation
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17243A]">
            Education
          </h2>
          <p className="mt-3 text-base text-[#777777]">
            Combining agricultural sciences with postgraduate business management education.
          </p>
        </motion.div>

        {/* Clean Educational Timeline */}
        <div className="relative mt-14 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#C49A55] via-[#A6B5A0] to-[#17243A]/15"
          />

          <div className="space-y-8">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-3xl border border-[#17243A]/8 bg-white p-6 sm:p-8 shadow-[0_12px_34px_-16px_rgba(23,36,58,0.1)] transition-all duration-300 hover:border-[#C49A55]/45"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[35px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#F8F7F4] bg-[#17243A]"
                />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8F7F4] border border-[#17243A]/8 text-[#17243A]">
                      <GraduationCap className="h-5 w-5 text-[#C49A55]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#17243A]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#777777]">
                        {edu.institution}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#17243A]/80">
                        {edu.meta.map((line, mIdx) => (
                          <span key={mIdx} className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#A6B5A0]" aria-hidden="true" />
                            <span>{line}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex self-start shrink-0 items-center rounded-full border border-[#C49A55]/40 bg-[#C49A55]/10 px-4 py-1.5 text-xs font-semibold text-[#17243A]">
                    {edu.badge}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

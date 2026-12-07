import { motion } from 'framer-motion';
import { Sprout, Check } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolio';

export function Internships() {
  return (
    <section
      id="internships"
      aria-labelledby="internships-heading"
      className="bg-white py-20 sm:py-24 border-y border-[#17243A]/6"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
              <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
              Industry Exposure
            </div>
            <h2
              id="internships-heading"
              className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#17243A]"
            >
              Internship Experience
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#777777]">
            Practical agribusiness immersion connecting academic foundations in agriculture with commercial market dynamics.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {INTERNSHIPS.map((internship, idx) => (
            <motion.article
              key={internship.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-[#17243A]/10 bg-[#F8F7F4] shadow-[0_12px_32px_-14px_rgba(23,36,58,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A55]/45 hover:shadow-[0_20px_44px_-16px_rgba(23,36,58,0.16)]"
            >
              {/* Domain-themed visual placeholder (no fabricated logos) */}
              <div className="relative h-56 w-full overflow-hidden bg-[#17243A]">
                <img
                  src={internship.image}
                  alt={internship.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#17243A]/85 via-[#17243A]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17243A]">
                      <Sprout className="h-3.5 w-3.5 text-[#A6B5A0]" aria-hidden="true" />
                      {internship.industry}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#F8F7F4]">
                      {internship.company}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 bg-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#777777]">
                  Key Learnings &amp; Exposure
                </p>
                <ul className="mt-4 space-y-3">
                  {internship.highlights.map((point, pointIdx) => (
                    <li
                      key={pointIdx}
                      className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#17243A]/85"
                    >
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A6B5A0]/20 text-[#17243A]">
                        <Check className="h-3 w-3 text-[#17243A]" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

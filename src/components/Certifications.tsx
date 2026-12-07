import { motion } from 'framer-motion';
import { FileSpreadsheet, FileText, Megaphone, Award } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolio';

const CERT_ICONS: Record<CertificationItem['icon'], typeof FileSpreadsheet> = {
  spreadsheet: FileSpreadsheet,
  document: FileText,
  megaphone: Megaphone,
};

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="bg-white py-20 sm:py-24 border-y border-[#17243A]/6"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
            Credentials
            <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
          </div>
          <h2
            id="certifications-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#17243A]"
          >
            Certifications
          </h2>
          <p className="mt-3 text-base text-[#777777]">
            Verified foundational competencies supporting analytical reporting, documentation, and digital outreach.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.icon];
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col items-center rounded-3xl border border-[#17243A]/8 bg-[#F8F7F4] p-8 text-center shadow-[0_10px_28px_-14px_rgba(23,36,58,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A55]/50 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(23,36,58,0.14)]"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#17243A]/8 transition-colors duration-300 group-hover:bg-[#17243A]">
                  <Icon
                    className="h-7 w-7 text-[#C49A55] transition-colors"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#A6B5A0] text-[#17243A] shadow-xs"
                  >
                    <Award className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-xl font-semibold text-[#17243A]">
                  {cert.title}
                </h3>

                <div
                  aria-hidden="true"
                  className="mt-4 h-[2px] w-10 rounded-full bg-[#C49A55]/50 transition-all duration-300 group-hover:w-16 group-hover:bg-[#C49A55]"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

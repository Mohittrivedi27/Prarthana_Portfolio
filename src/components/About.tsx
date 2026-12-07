import { motion } from 'framer-motion';
import { Users, Megaphone, TrendingUp, MessageSquare } from 'lucide-react';
import { ABOUT_CONTENT, ABOUT_HIGHLIGHTS, type HighlightCard } from '../data/portfolio';

const ICON_MAP: Record<HighlightCard['icon'], typeof Users> = {
  users: Users,
  megaphone: Megaphone,
  trending: TrendingUp,
  message: MessageSquare,
};

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#17243A]/6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
              <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
              Background &amp; Vision
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17243A]">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="mt-2 font-serif text-lg italic text-[#777777]">
              {ABOUT_CONTENT.subtitle}
            </p>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#17243A]/85">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right 4 Highlight Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_HIGHLIGHTS.map((card, index) => {
              const Icon = ICON_MAP[card.icon];
              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#17243A]/8 bg-[#F8F7F4] p-6 shadow-[0_8px_24px_-12px_rgba(23,36,58,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A55]/45 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(23,36,58,0.14)]"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#17243A] shadow-xs ring-1 ring-[#17243A]/8 transition-colors duration-300 group-hover:bg-[#17243A] group-hover:text-[#F8F7F4]">
                      <Icon className="h-5 w-5 text-[#C49A55]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-[#17243A]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#777777]">
                      {card.description}
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-5 h-[2px] w-8 rounded-full bg-[#A6B5A0]/70 transition-all duration-300 group-hover:w-14 group-hover:bg-[#C49A55]"
                  />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

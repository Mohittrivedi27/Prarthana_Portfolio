import { Mail, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#17243A] text-[#F8F7F4]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-start border-b border-[#F8F7F4]/12 pb-10">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C49A55] font-serif text-base font-bold text-[#17243A]">
                PS
              </span>
              <div>
                <p className="font-serif text-lg font-semibold tracking-[0.12em] text-[#F8F7F4]">
                  {PORTFOLIO_PROFILE.brandMark}
                </p>
                <p className="text-xs text-[#A6B5A0]">
                  {PORTFOLIO_PROFILE.footerTagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F7F4]/70">
              {PORTFOLIO_PROFILE.footerNote}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49A55]">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="text-[#F8F7F4]/75 transition-colors hover:text-[#C49A55]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Details */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49A55]">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F7F4]/80">
              <li>
                <a
                  href={PORTFOLIO_PROFILE.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C49A55]"
                >
                  <Mail className="h-4 w-4 text-[#C49A55]" aria-hidden="true" />
                  <span className="break-all">{PORTFOLIO_PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_PROFILE.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C49A55]"
                >
                  <Phone className="h-4 w-4 text-[#C49A55]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-[#F8F7F4]/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A6B5A0]" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F7F4]/60">
          <p>
            &copy; {CURRENT_YEAR} {PORTFOLIO_PROFILE.name}. All rights reserved.
          </p>
          <p>{PORTFOLIO_PROFILE.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}

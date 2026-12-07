import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? '';
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? '';
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '';
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus({
        type: 'error',
        text: `Direct form delivery is not configured yet (missing EmailJS environment keys). Your message was not sent—please reach out directly at ${PORTFOLIO_PROFILE.email}.`,
      });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_name: PORTFOLIO_PROFILE.name,
          to_email: PORTFOLIO_PROFILE.email,
        },
        { publicKey }
      );

      setStatus({
        type: 'success',
        text: 'Thank you for reaching out! Your message has been sent successfully.',
      });
      setForm({ fullName: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      const errorDetail =
        err instanceof Error && err.message ? ` (${err.message})` : '';
      setStatus({
        type: 'error',
        text: `Unable to send your message right now${errorDetail}. Please try again or email ${PORTFOLIO_PROFILE.email} directly.`,
      });
    }
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="bg-[#F8F7F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A55]">
              <span className="h-[1.5px] w-6 bg-[#C49A55]" aria-hidden="true" />
              Get In Touch
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17243A]">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#777777]">
              I&apos;m always interested in connecting with professionals, exploring new opportunities, and discussing ideas related to marketing, sales, and business development.
            </p>

            <div className="mt-9 space-y-4">
              {/* Location */}
              <div className="flex items-start gap-4 rounded-2xl border border-[#17243A]/8 bg-white p-5 shadow-xs">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#C49A55]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777777]">
                    Location
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#17243A]">
                    {PORTFOLIO_PROFILE.location}
                  </p>
                </div>
              </div>

              {/* Clickable Phone */}
              <a
                href={PORTFOLIO_PROFILE.phoneHref}
                className="group flex items-start gap-4 rounded-2xl border border-[#17243A]/8 bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#C49A55]/50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#C49A55] transition-colors group-hover:bg-[#17243A]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777777]">
                    Phone
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#17243A] group-hover:text-[#C49A55] transition-colors">
                    {PORTFOLIO_PROFILE.phone}
                  </p>
                </div>
              </a>

              {/* Clickable Email */}
              <a
                href={PORTFOLIO_PROFILE.emailHref}
                className="group flex items-start gap-4 rounded-2xl border border-[#17243A]/8 bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#C49A55]/50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#C49A55] transition-colors group-hover:bg-[#17243A]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777777]">
                    Email
                  </p>
                  <p className="mt-1 truncate text-sm sm:text-base font-medium text-[#17243A] group-hover:text-[#C49A55] transition-colors">
                    {PORTFOLIO_PROFILE.email}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Validated EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 rounded-3xl border border-[#17243A]/8 bg-white p-6 sm:p-10 shadow-[0_18px_48px_-18px_rgba(23,36,58,0.12)]"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#17243A]">
              Send a Direct Message
            </h3>
            <p className="mt-1.5 text-sm text-[#777777]">
              Fill out the form below and I will respond at the earliest opportunity.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#17243A]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[#F8F7F4]/70 px-4 py-3 text-sm text-[#17243A] placeholder:text-[#777777]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49A55]/45 ${
                      errors.fullName
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#17243A]/12 focus:border-[#C49A55]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 text-xs text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#17243A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[#F8F7F4]/70 px-4 py-3 text-sm text-[#17243A] placeholder:text-[#777777]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49A55]/45 ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#17243A]/12 focus:border-[#C49A55]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#17243A]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder="Opportunity, collaboration, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`mt-2 w-full rounded-xl border bg-[#F8F7F4]/70 px-4 py-3 text-sm text-[#17243A] placeholder:text-[#777777]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49A55]/45 ${
                    errors.subject
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#17243A]/12 focus:border-[#C49A55]'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-red-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#17243A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Share details regarding the role, project, or conversation..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#F8F7F4]/70 px-4 py-3 text-sm text-[#17243A] placeholder:text-[#777777]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49A55]/45 ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#17243A]/12 focus:border-[#C49A55]'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Delivery Status Feedback */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#A6B5A0] bg-[#A6B5A0]/15 p-4 text-sm text-[#17243A]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#17243A]" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p>{status.text}</p>
                    <a
                      href={`${PORTFOLIO_PROFILE.emailHref}?subject=${encodeURIComponent(
                        form.subject.trim() || 'Portfolio Inquiry'
                      )}&body=${encodeURIComponent(form.message.trim())}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#17243A] underline decoration-[#C49A55] underline-offset-4 hover:text-[#C49A55]"
                    >
                      Open in default email client
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#17243A] px-8 py-3.5 text-sm font-medium text-[#F8F7F4] shadow-md transition-all duration-200 hover:bg-[#C49A55] hover:text-[#17243A] disabled:cursor-not-allowed disabled:opacity-65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
                >
                  {status.type === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

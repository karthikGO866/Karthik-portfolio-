import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import type { PublicProfile } from '../types/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactSectionProps {
  profile: PublicProfile;
  onDownloadResume: () => void;
}

export default function ContactSection({
  profile,
  onDownloadResume,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'success' | 'unconfigured' | 'error';
    text: string;
  }>({ status: 'idle', text: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setSubmitState({ status: 'idle', text: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        sent?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.sent) {
        setSubmitState({
          status: 'success',
          text: data.message || 'Your message was delivered successfully.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      if (response.status === 503 || data.configured === false) {
        setSubmitState({
          status: 'unconfigured',
          text:
            data.error ||
            'Automated email delivery is not configured on this server. Use the email button below to send directly from your mail app.',
        });
        return;
      }

      setSubmitState({
        status: 'error',
        text:
          data.error ||
          'Unable to send message right now. Please use the direct email link below.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        text: 'Could not reach the contact relay. Please use the direct email button below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject.trim() || 'Opportunity / Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
            Contact
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] [text-wrap:balance]">
            Recruiter &amp; collaboration contact details
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Recruiter Contact Panel */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-5">
              <div className="space-y-1">
                <h3 className="font-heading text-lg font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                  Direct Contact
                </h3>
                <p className="text-sm text-[#475A77] dark:text-[#96A6BD]">
                  {profile.availabilityLabel}. Reach out directly via email, phone, or GitHub.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE] mt-1 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium text-[#0B1426] dark:text-[#EAF0FB] hover:text-[#3478E5] dark:hover:text-[#22D3EE] break-all transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1E3150] hover:border-[#3478E5] text-xs font-medium text-[#0B1426] dark:text-[#EAF0FB] shrink-0 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#3478E5] dark:text-[#22D3EE]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {profile.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                        Phone
                      </p>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                        className="font-medium text-[#0B1426] dark:text-[#EAF0FB] hover:text-[#3478E5] dark:hover:text-[#22D3EE] transition-colors"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                )}

                {profile.location && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                        Location
                      </p>
                      <p className="font-medium text-[#0B1426] dark:text-[#EAF0FB]">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                )}

                {profile.githubUrl && (
                  <div className="flex items-start gap-3">
                    <Github className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                        GitHub
                      </p>
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#3478E5] dark:text-[#22D3EE] hover:underline break-all"
                      >
                        {profile.githubUrl}
                      </a>
                    </div>
                  </div>
                )}

                {profile.linkedinUrl && (
                  <div className="flex items-start gap-3">
                    <Linkedin className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                        LinkedIn
                      </p>
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#3478E5] dark:text-[#22D3EE] hover:underline break-all"
                      >
                        {profile.linkedinUrl}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-[#1E3150]">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#3478E5] hover:bg-[#2766CC] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B1426] dark:text-[#EAF0FB]"
                  >
                    Name <span className="text-[#3478E5]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-[#F8FAFD] dark:bg-[#080F1E] text-sm text-[#0B1426] dark:text-[#EAF0FB] placeholder:text-[#96A6BD]/70 focus:outline-none focus:border-[#3478E5]"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0B1426] dark:text-[#EAF0FB]"
                  >
                    Email <span className="text-[#3478E5]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-[#F8FAFD] dark:bg-[#080F1E] text-sm text-[#0B1426] dark:text-[#EAF0FB] placeholder:text-[#96A6BD]/70 focus:outline-none focus:border-[#3478E5]"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#0B1426] dark:text-[#EAF0FB]"
                >
                  Subject <span className="text-[#3478E5]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject)
                      setErrors((p) => ({ ...p, subject: undefined }));
                  }}
                  placeholder="Role inquiry, interview, or collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-[#F8FAFD] dark:bg-[#080F1E] text-sm text-[#0B1426] dark:text-[#EAF0FB] placeholder:text-[#96A6BD]/70 focus:outline-none focus:border-[#3478E5]"
                />
                {errors.subject && (
                  <p role="alert" className="text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0B1426] dark:text-[#EAF0FB]"
                >
                  Message <span className="text-[#3478E5]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Write your message..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-[#F8FAFD] dark:bg-[#080F1E] text-sm text-[#0B1426] dark:text-[#EAF0FB] placeholder:text-[#96A6BD]/70 focus:outline-none focus:border-[#3478E5] resize-y"
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 flex items-start gap-3 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{submitState.text}</span>
                </div>
              )}

              {(submitState.status === 'unconfigured' ||
                submitState.status === 'error') && (
                <div
                  role="alert"
                  className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 space-y-3 text-sm text-amber-800 dark:text-amber-200"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-500" />
                    <span>{submitState.text}</span>
                  </div>
                  <div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3478E5] hover:bg-[#2766CC] text-white text-xs font-medium transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open Draft in Email App</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                  Validated before submission.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3478E5] hover:bg-[#2766CC] disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

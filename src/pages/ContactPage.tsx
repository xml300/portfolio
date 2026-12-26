import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const EMAIL = 'timiowoeye@gmail.com';

export function ContactPage() {
  useDocumentTitle('Contact — Timi Owoeye');

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMessage(`Email address: ${EMAIL}`);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatusMessage('Opening your email client with your message pre-filled.');
  }

  return (
    <div className="mx-auto max-w-5xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
          Contact
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.06] tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-6xl">
          Let&apos;s build something worthwhile.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-[#A39F96]">
          Whether you&apos;re hiring for a full-stack engineering role, collaborating on a
          web platform, or want to talk shop about any of my projects, feel free to reach
          out directly.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-ink/12 bg-canvas-elevated p-6 dark:border-white/12 dark:bg-night-elevated">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
              Direct Email
            </h2>
            <p className="mt-2 font-mono text-sm text-ink dark:text-[#F3F1EB]">{EMAIL}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent dark:bg-[#F3F1EB] dark:text-night dark:hover:bg-accent-dark dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                id="copy-email-button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-ink/15 bg-canvas px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-canvas-subtle dark:border-white/15 dark:bg-night dark:text-[#F3F1EB] dark:hover:bg-night-subtle"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-live dark:text-live-dark" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
            <p className="visually-hidden" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </p>
          </div>

          <div className="rounded-2xl border border-ink/12 bg-canvas-elevated p-6 dark:border-white/12 dark:bg-night-elevated">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
              Online
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/xml300"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent dark:text-[#F3F1EB] dark:decoration-white/25 dark:hover:text-accent-dark"
                >
                  <span>GitHub — @xml300</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://careeros.timiowoeye.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent dark:text-[#F3F1EB] dark:decoration-white/25 dark:hover:text-accent-dark"
                >
                  <span>CareerOS — careeros.timiowoeye.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-ink/12 bg-canvas-elevated p-6 dark:border-white/12 dark:bg-night-elevated sm:p-8"
          >
            <h2 className="font-serif text-3xl tracking-editorial text-ink dark:text-[#F3F1EB]">
              Compose a note
            </h2>
            <p className="mt-1 text-xs text-ink-muted dark:text-[#A39F96]">
              Submits via your default email client addressed to {EMAIL}.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-[#B5B0A6]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  className="mt-2 w-full min-h-[44px] rounded-lg border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint dark:border-white/15 dark:bg-night dark:text-[#F3F1EB] dark:placeholder:text-[#7A766E]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-[#B5B0A6]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full min-h-[44px] rounded-lg border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint dark:border-white/15 dark:bg-night dark:text-[#F3F1EB] dark:placeholder:text-[#7A766E]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-[#B5B0A6]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project, timeline, or role..."
                  className="mt-2 w-full rounded-lg border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint dark:border-white/15 dark:bg-night dark:text-[#F3F1EB] dark:placeholder:text-[#7A766E]"
                />
              </div>

              <button
                type="submit"
                id="contact-submit-button"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-ink px-6 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent dark:bg-[#F3F1EB] dark:text-night dark:hover:bg-accent-dark dark:hover:text-white"
              >
                <span>Open Email Draft</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {statusMessage && (
                <p className="text-xs text-live dark:text-live-dark" aria-live="polite">
                  {statusMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
